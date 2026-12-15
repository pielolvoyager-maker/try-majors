/* Tryversity v6 learning missions: environment faculty (10 majors, 4 missions each). */
window.TRY_LEARN = window.TRY_LEARN || {};

window.TRY_LEARN["agriculture"] = { v: 1, missions: [
{
  id: "m1",
  course: "Introduction to Plant Science",
  title: "What a plant really eats",
  hook: "A plant sits in a dark cupboard with soil and plenty of water. A week later it droops. What went missing?",
  predict: {"q":"Where does most of the carbon that builds a plant come from?","options":["The soil","The air","The fertiliser"],"answer":1,"reveal":"From carbon dioxide in the air. Leaves use light to turn it into sugar. Soil gives water and minerals, not the main building material."},
  ideas: [{"t":"Leaves make food from light","d":"Photosynthesis makes sugar and releases oxygen.","viz":{"kind":"steps","items":["Light","Water","Carbon dioxide","Sugar","Oxygen"]}},{"t":"Roots drink and collect minerals","d":"Roots take up water and minerals such as nitrogen, phosphorus and potassium. Plants use them to build new growth."},{"t":"No light, no sugar","d":"A plant without light cannot make sugar.","viz":{"kind":"steps","items":["No light","No sugar","Stores used up","Pale and droops"]}}],
  play: {"type":"pick","q":"A plant has soil and water but sits in a dark cupboard. Why does it droop and turn pale?","options":[{"t":"It cannot make sugar without light","ok":true,"fb":"Yes. Light powers photosynthesis. No light means no new sugar."},{"t":"The soil has run out of oxygen to give it","ok":false,"fb":"Plants make oxygen in their leaves. Soil does not feed them oxygen as food."},{"t":"It has too much water, so it cannot breathe","ok":false,"fb":"That can happen, but here the missing ingredient is light."}],"why":"Sugar is the plant's food. Light is the energy that builds it, so a plant kept dark slowly runs out of food."},
  stretch: {"type":"order","q":"Real twist: put the journey of sugar in a tomato plant in order.","items":["Sunlight hits the leaf","The leaf takes in carbon dioxide while roots bring water","Sugar is made and oxygen is released","Sugar travels to roots, flowers and fruit","The fruit swells and sweetens"],"why":"Light starts it, the raw materials arrive, sugar is built, then it is moved to where the plant is growing."},
  rescue: {"hint":"Plants breathe in a gas that animals breathe out.","play":{"type":"fill","q":"Complete the sentence.","text":"A leaf uses light, water and ___ to make sugar.","blanks":[{"answer":"carbon dioxide","options":["carbon dioxide","nitrogen gas","soil"]}],"why":"Carbon dioxide from the air is the carbon source. Leaves take it in through tiny pores."}},
  recall: {"q":"Which gas does a leaf take in to make sugar?","options":["Helium","Methane","Carbon dioxide"],"answer":2,"why":"Leaves take in carbon dioxide and build it into sugar using light."},
  skill: "noticing",
  pro: "Agronomists read leaf colour and growth to tell what a crop is missing."
},
{
  id: "m2",
  course: "Soil Science",
  title: "Sand, silt and clay",
  hook: "Pour water on two pots of soil. One drains in seconds. The other stays soggy for days. Why?",
  predict: {"q":"Which soil lets water drain fastest?","options":["Sand","Clay"],"answer":0,"reveal":"Sand. Its grains are big with large gaps, so water runs through. Clay grains are tiny and pack tight, so water stays."},
  ideas: [{"t":"Soil has three grain sizes","d":"Three grain sizes, from biggest to tiniest.","viz":{"kind":"steps","items":["Sand, biggest","Silt, middle","Clay, tiniest"]}},{"t":"Gaps hold water and air","d":"Roots need both. Big gaps drain fast. Tiny gaps hold water long and can leave roots short of air."},{"t":"Loam is a balanced mix","d":"Loam mixes sand, silt and clay. It holds enough water and still drains, so many crops like it."}],
  play: {"type":"match","q":"Match each soil to how it behaves.","pairs":[["Sand","Big grains, drains fast"],["Clay","Tiny grains, holds water long"],["Silt","Middle size, feels smooth like flour"],["Loam","A balanced mix for many crops"]],"why":"Grain size decides the gaps. Gaps decide how water and air move, and that decides which crops will grow well."},
  stretch: {"type":"scene","q":"Real twist: rain fell three days ago, but a puddle is still on this field. Tap the likely cause.","spots":[{"label":"Sticky, shiny clay patch","ok":true,"fb":"Yes. Clay has tiny gaps, so water sits on top for days."},{"label":"Loose pale sand","ok":false,"fb":"Sand drains quickly, so puddles do not last on it."},{"label":"Crumbly dark loam","ok":false,"fb":"Loam drains well enough that a puddle would soon sink in."},{"label":"Gravel track","ok":false,"fb":"Gravel has big gaps, so water would drain away."}],"why":"A puddle that stays points to tiny gaps. Clay is the soil that holds water the longest."},
  rescue: {"hint":"Tiny grains pack tightly. Which soil leaves the smallest gaps?","play":{"type":"pick","q":"Which soil has the smallest gaps between grains?","options":[{"t":"Clay","ok":true,"fb":"Yes. Tiny grains pack close, so the gaps are tiny."},{"t":"Sand","ok":false,"fb":"Sand grains are big, so its gaps are the biggest."},{"t":"Gravel","ok":false,"fb":"Gravel is much coarser, with large gaps."}],"why":"The smaller the grains, the smaller the gaps, and the slower water moves."}},
  recall: {"q":"Which soil grains are the smallest?","options":["Clay","Sand","Gravel"],"answer":0,"why":"Clay grains are tiny, so clay holds water the longest."},
  skill: "noticing",
  pro: "Soil scientists test samples so farmers pick the right crop and avoid wasting water."
},
{
  id: "m3",
  course: "Crop Production",
  title: "How big is a harvest?",
  hook: "A farmer says her wheat field will give 24 tonnes. How can she know before harvest?",
  predict: {"q":"How many square metres are in one hectare?","options":["1,000","10,000","100,000"],"answer":1,"reveal":"10,000. A hectare is a square 100 m by 100 m, and 100 times 100 is 10,000 square metres."},
  ideas: [{"t":"Farmers measure land in hectares","d":"One hectare is 10,000 square metres, roughly the size of a football pitch."},{"t":"Yield is harvest per hectare","d":"Yield is the tonnes one hectare gives.","viz":{"kind":"steps","items":["Yield","Hectares","Total harvest"]}},{"t":"Losses come before the shop","d":"Pests, weather and bad storage can take part of a harvest. Good plans allow for this."}],
  play: {"type":"calc","q":"A wheat field is 200 m by 150 m. The yield is 8 tonnes per hectare. How many tonnes will it give?","given":[{"k":"Field length","v":"200 m"},{"k":"Field width","v":"150 m"},{"k":"Yield","v":"8 tonnes per hectare"}],"answer":24,"tol":0.1,"unit":"tonnes","steps":["Area is 200 times 150, which is 30,000 square metres.","30,000 divided by 10,000 is 3 hectares.","3 hectares times 8 tonnes is 24 tonnes."],"why":"Turn the area into hectares first, then multiply by the yield."},
  stretch: {"type":"estimate","q":"Real twist: pests destroy a quarter of that 24 tonne harvest. Slide to the tonnes left.","min":0,"max":30,"step":1,"unit":"tonnes","start":24,"answer":[18,18],"why":"A quarter of 24 is 6. Taking 6 from 24 leaves 18 tonnes."},
  rescue: {"hint":"One hectare is 10,000 square metres. Divide the area by that.","play":{"type":"pick","q":"A square field is 100 m by 100 m. How big is it?","options":[{"t":"1 hectare","ok":true,"fb":"Yes. 100 times 100 is 10,000 square metres, which is 1 hectare."},{"t":"10 hectares","ok":false,"fb":"10 hectares would be 100,000 square metres."},{"t":"0.1 hectare","ok":false,"fb":"That would be only 1,000 square metres."}],"why":"A 100 m by 100 m square is exactly one hectare."}},
  recall: {"q":"How many square metres are in one hectare?","options":["1,000","10,000","100,000"],"answer":1,"why":"A hectare is 100 m by 100 m, which is 10,000 square metres."},
  skill: "numbers",
  pro: "Agronomists estimate yield before harvest to plan storage, trucks and sales."
},
{
  id: "m4",
  course: "Integrated Pest Management",
  title: "Spray or not?",
  hook: "Aphids are on your crop. A neighbour keeps bees next door. What do you do first?",
  predict: {"q":"What should a farmer do before choosing any spray?","options":["Check how many pests there are","Spray the whole field at once"],"answer":0,"reveal":"Check first. Counting shows if the damage is big enough to need action. Many pests are eaten by helpful insects."},
  ideas: [{"t":"Look first, then decide","d":"Scouting means checking plants on a schedule.","viz":{"kind":"steps","items":["Sample plants","Count pests","Then decide"]}},{"t":"Use the gentlest tool that works","d":"A targeted spray is the last step.","viz":{"kind":"steps","items":["Helpful insects","Traps, timing","Targeted spray"]}},{"t":"The label is the rule","d":"It states the dose and safety rules. More product is not better. It can harm people, bees and crops."}],
  play: {"type":"decide","q":"Handle the aphids step by step.","steps":[{"q":"You see aphids on a few plants in one corner. What now?","options":[{"t":"Spray the whole farm today","score":0,"fb":"Too much too soon. It harms helpful insects and costs money for a small problem."},{"t":"Count aphids on sample plants and look for ladybirds","score":2,"fb":"Good. Counting shows how big the problem is, and ladybirds eat aphids."},{"t":"Spray only the corner without checking","score":1,"fb":"Smaller, but you still acted before knowing if it was needed."}]},{"q":"Numbers are high and helpers are few. The label says do not spray when bees are active. What do you do?","options":[{"t":"Spray now, the plants are suffering","score":0,"fb":"Bees would be exposed. The label rule is there to protect them."},{"t":"Wait for a calm time when bees are not active, and use the label dose","score":2,"fb":"Yes. Right time and right dose protect bees and your crop."},{"t":"Use a double dose so it works faster","score":0,"fb":"A double dose breaks the label rule and harms more than pests."}]},{"q":"Your neighbour asks what you used. What is the best reply?","options":[{"t":"Tell them the product and the time so they can protect their bees","score":2,"fb":"Honest and neighbourly. They can act to keep their bees safe."},{"t":"Say it is none of their business","score":0,"fb":"Hiding it puts their bees at risk and hurts trust."}]}],"why":"Good pest control is count, choose the gentlest tool, follow the label, and be open with neighbours."},
  stretch: {"type":"spot","q":"Real twist: a worker is getting ready to spray. Tap what is unsafe.","lines":[{"t":"Read the label before mixing","bad":false,"fb":"Good habit."},{"t":"Wear the protective gear the label lists","bad":false,"fb":"Good habit."},{"t":"Add extra product to be safe","bad":true,"fb":"More than the label dose can harm people, crops and wildlife."},{"t":"Keep product in its original container","bad":false,"fb":"Good, so nobody mistakes it."},{"t":"Wash hands after the job","bad":false,"fb":"Good habit."}],"why":"The label dose is tested. Going over it adds risk with no extra benefit."},
  rescue: {"hint":"Think about what information the label carries.","play":{"type":"pick","q":"Why read the label before using a spray?","options":[{"t":"It gives the right dose and the safety rules","ok":true,"fb":"Yes. That is exactly what the label is for."},{"t":"It is only advertising","ok":false,"fb":"Labels are legal safety instructions, not adverts."},{"t":"It tells you the shop price","ok":false,"fb":"Price is not the point of the label."}],"why":"The label holds the dose, timing and safety rules for the product."}},
  recall: {"q":"Which step of pest control comes first?","options":["Spray the whole farm","Double the label dose","Scout and count the pests"],"answer":2,"why":"Look first. Counting shows if action is needed, and the gentlest tool comes before any spray."},
  skill: "people",
  pro: "Farm advisers help growers use fewer sprays while keeping crops healthy."
}
] };

window.TRY_LEARN["food-science"] = { v: 1, missions: [
{
  id: "m1",
  course: "Food Chemistry",
  title: "Sour, sweet and pH",
  hook: "Lemon juice lightens your tea. Baking soda makes cakes rise. Both are about one number.",
  predict: {"q":"Which has the lower pH, lemon juice or pure water?","options":["Pure water","Lemon juice"],"answer":1,"reveal":"Lemon juice. It is an acid, so its pH is far below 7. Pure water sits at 7, which is neutral."},
  ideas: [{"t":"pH is a scale from 0 to 14","d":"Seven is neutral. Above 7 is a base and can taste bitter.","viz":{"kind":"range","min":0,"max":14,"lo":0,"hi":7,"mark":7,"label":"Acid below 7"}},{"t":"Acid changes how food behaves","d":"It slows many germs, changes colour and sharpens taste. This is why pickles keep for so long."},{"t":"Acid plus a base makes bubbles","d":"Baking soda is a base. In batter it makes gas.","viz":{"kind":"steps","items":["Acid","Base","Carbon dioxide","Cake lifts"]}}],
  play: {"type":"sort","q":"Sort each item by pH.","bins":["Acid","Neutral","Base"],"cards":[{"t":"Lemon juice","bin":0},{"t":"Vinegar","bin":0},{"t":"Pure water","bin":1},{"t":"Salt dissolved in water","bin":1},{"t":"Baking soda in water","bin":2},{"t":"Limewater","bin":2}],"why":"Lemon juice and vinegar are acids. Pure water and a plain salt solution are neutral. Baking soda and limewater are bases."},
  stretch: {"type":"pick","q":"Real twist: a cake recipe uses baking soda but no acid ingredient. Which addition would make it rise?","options":[{"t":"Buttermilk, which is slightly acidic","ok":true,"fb":"Yes. Its acid reacts with the baking soda and makes gas bubbles."},{"t":"Extra flour","ok":false,"fb":"Flour is not acidic, so it does not react with baking soda."},{"t":"Cooking oil","ok":false,"fb":"Oil is not acidic, so nothing reacts and no extra bubbles form."}],"why":"Baking soda needs an acid partner. Buttermilk, yoghurt, lemon juice and vinegar all work."},
  rescue: {"hint":"Below 7 is acid, 7 is neutral, above 7 is a base.","play":{"type":"pick","q":"A drink has a pH of 3. What is it?","options":[{"t":"An acid","ok":true,"fb":"Yes. 3 is well below 7."},{"t":"Neutral","ok":false,"fb":"Neutral is exactly 7."},{"t":"A base","ok":false,"fb":"Bases are above 7."}],"why":"Any pH below 7 is acid, and the lower it goes, the stronger the acid."}},
  recall: {"q":"Mixing an acid with baking soda mostly makes what?","options":["Gas bubbles","Salt crystals only","A bright light"],"answer":0,"why":"The reaction gives off carbon dioxide gas."},
  skill: "systems",
  pro: "Food chemists adjust acidity to keep sauces safe, bright in colour and tasty."
},
{
  id: "m2",
  course: "Food Microbiology",
  title: "Germs that double",
  hook: "A pot of soup is left on the counter after dinner. By morning, it is not the same soup.",
  predict: {"q":"Left on a warm counter, which grows more germs by morning?","options":["A pot of soup","A dry cracker"],"answer":0,"reveal":"The soup. Germs need moisture, food and warmth. A dry cracker has very little moisture."},
  ideas: [{"t":"Germs need food, water and warmth","d":"Take one away and growth slows. Cold, dry and acid foods are harder places for germs to grow."},{"t":"Growth is doubling","d":"One bacterium becomes two, then four, then eight. Numbers climb fast in the right conditions."},{"t":"Fridge cold slows, it does not stop","d":"Fridges are often advised to stay at about 5 degrees C or lower. That slows growth. Cooking heat kills most germs."}],
  play: {"type":"calc","q":"A food has 100 bacteria. They double every 20 minutes. How many are there after 2 hours?","given":[{"k":"Start","v":"100 bacteria"},{"k":"Doubling time","v":"20 minutes"},{"k":"Time","v":"2 hours"}],"answer":6400,"tol":0,"unit":"bacteria","steps":["2 hours is 120 minutes.","120 divided by 20 gives 6 doublings.","Doubling 6 times multiplies by 64, so 100 times 64 is 6,400."],"why":"Count the number of doublings, then multiply by 2 for each one. That is why time on the counter matters."},
  stretch: {"type":"estimate","q":"Real twist: slide to a commonly advised top temperature for a food fridge, in degrees C.","min":0,"max":20,"step":1,"unit":"degrees C","start":12,"answer":[4,5],"why":"Food safety advice is often about 5 degrees C or colder. Many fridges are set to 4."},
  rescue: {"hint":"One hour is 60 minutes. Count how many doublings fit.","play":{"type":"pick","q":"50 bacteria double every hour. How many after 2 hours?","options":[{"t":"200","ok":true,"fb":"Yes. 50 becomes 100, then 200."},{"t":"100","ok":false,"fb":"That is only one doubling."},{"t":"150","ok":false,"fb":"Doubling multiplies by 2. It does not add 50 each time."}],"why":"Two doublings multiply by 4, and 50 times 4 is 200."}},
  recall: {"q":"If 100 bacteria double once, how many are there?","options":["110","200","1,000"],"answer":1,"why":"Doubling means times 2, so 100 becomes 200."},
  skill: "numbers",
  pro: "Food microbiologists test products to find out how long they stay safe."
},
{
  id: "m3",
  course: "Principles of Food Processing",
  title: "Ways to keep food",
  hook: "Dates dry in the sun. Pickles sit in vinegar. Milk gets heated. They all fight the same enemy.",
  predict: {"q":"Why do dried foods keep so long?","options":["Dry food is too hard to eat","Germs need water to grow"],"answer":1,"reveal":"Germs need water. Take most of it away and growth stops or slows a lot."},
  ideas: [{"t":"Every method attacks one need","d":"Heat kills germs. Cold slows them. Drying removes water. Acid makes a place they dislike."},{"t":"Pasteurising is a gentle heat","d":"Harmful germs die and most of the taste stays.","viz":{"kind":"steps","items":["Set temperature","Set time","Germs killed"]}},{"t":"Combine methods","d":"Many foods use two or more at once, like a jar of pickles that is acid, sealed and stored cool."}],
  play: {"type":"match","q":"Match each method to how it protects food.","pairs":[["Pasteurising","Heat kills harmful germs"],["Freezing","Cold slows growth to a crawl"],["Drying","Removes the water germs need"],["Pickling","Acid makes it hard for germs"]],"why":"Each method removes one of the things germs need or kills the germs outright."},
  stretch: {"type":"order","q":"Real twist: put the steps of making safe milk in order.","items":["Milk arrives and is tested","It is heated to a set temperature for a set time","It is cooled quickly","It is filled into clean containers","It is stored cold"],"why":"Heat kills the harmful germs, fast cooling stops any survivors from growing, and clean containers keep new germs out."},
  rescue: {"hint":"After heating, what could still grow if the milk stayed warm?","play":{"type":"pick","q":"Why is milk cooled quickly after heating?","options":[{"t":"To stop any surviving germs from growing","ok":true,"fb":"Yes. Warm milk is a perfect place for growth."},{"t":"To make it thicker","ok":false,"fb":"Cooling does not thicken milk."},{"t":"To remove its taste","ok":false,"fb":"Cooling keeps the taste. It is not meant to change it."}],"why":"Fast cooling keeps milk out of the warm range where germs multiply."}},
  recall: {"q":"Which method works by removing water?","options":["Freezing","Pasteurising","Drying"],"answer":2,"why":"Drying takes away the water that germs need."},
  skill: "systems",
  pro: "Process engineers in food factories design the heat and cooling steps."
},
{
  id: "m4",
  course: "Food Safety and Quality",
  title: "The hidden ingredient",
  hook: "A cake labelled nut free goes out. The kitchen changed the oil that morning. Nobody updated the label.",
  predict: {"q":"What should happen when a recipe changes?","options":["Check and update the label first","Sell it and fix the label later"],"answer":0,"reveal":"Check and update the label first. Some people can get seriously ill from an ingredient that is missing from the label."},
  ideas: [{"t":"Allergies can be serious","d":"For some people a tiny amount of an allergen can cause a dangerous reaction. Labels must be right."},{"t":"Cross contact is a risk","d":"Shared boards, tools and hands pass allergens on.","viz":{"kind":"steps","items":["Allergen food","Shared board","Other food"]}},{"t":"Speak up and stop the line","d":"Stopping a batch is better than hurting a customer.","viz":{"kind":"steps","items":["Spot a mistake","Tell supervisor","Stop the batch"]}}],
  play: {"type":"decide","q":"You work in a bakery lab and spot the problem. Choose your steps.","steps":[{"q":"You notice the new oil may contain nuts, but cakes marked nut free are packed. What first?","options":[{"t":"Stop the packing and tell your supervisor","score":2,"fb":"Yes. Stopping early limits the harm and gets the right people involved."},{"t":"Keep packing and check later","score":0,"fb":"Every extra pack is a risk to a customer."},{"t":"Remove the nut free sticker yourself","score":1,"fb":"Better than nothing, but the supervisor must decide and track what already went out."}]},{"q":"Some boxes already left. What is the best next step?","options":[{"t":"Record which batches went where so they can be recalled","score":2,"fb":"Good. Records let the team contact buyers fast."},{"t":"Hope nobody with allergies bought one","score":0,"fb":"Hope is not a safety plan."}]},{"q":"Later, a manager says to keep quiet to avoid bad press. What do you do?","options":[{"t":"Insist customers are warned openly","score":2,"fb":"Yes. Honest warnings protect people. Hiding it harms trust and health."},{"t":"Stay quiet, it is above your role","score":0,"fb":"Staying quiet leaves buyers at risk."}]}],"why":"Safety comes before sales. Stop, tell, track and warn."},
  stretch: {"type":"scene","q":"Real twist: tap the hygiene mistake in this practice kitchen.","spots":[{"label":"Raw chicken beside salad","ok":true,"fb":"Yes. Raw meat can spread germs onto food that is eaten raw."},{"label":"Hairnet on the cook","ok":false,"fb":"This is good practice."},{"label":"Clean hand-wash sink","ok":false,"fb":"Good, hand washing is vital."},{"label":"Fridge at 4 degrees C","ok":false,"fb":"That is in the safe range."}],"why":"Keep raw meat and ready-to-eat food apart, with separate boards and tools."},
  rescue: {"hint":"What would you want a supervisor to know straight away?","play":{"type":"pick","q":"You suspect a labelling mistake. What do you do?","options":[{"t":"Tell your supervisor at once","ok":true,"fb":"Yes. Quick reporting gets the problem fixed before harm."},{"t":"Wait to see if anyone complains","ok":false,"fb":"By then someone may already be hurt."},{"t":"Fix it quietly yourself","ok":false,"fb":"Others need to know what already went out."}],"why":"Report quickly and let the team check what has gone out."}},
  recall: {"q":"How can an allergen pass from one food to another?","options":["Shared boards, tools and hands","Only through the air","It cannot pass between foods"],"answer":0,"why":"This is cross contact. Keep boards and tools separate and clean."},
  skill: "people",
  pro: "Quality officers check labels and kitchens to protect people with allergies."
}
] };

window.TRY_LEARN["environmental-science"] = { v: 1, missions: [
{
  id: "m1",
  course: "Principles of Ecology",
  title: "Where the energy goes",
  hook: "A snake eats a frog that ate a grasshopper that ate grass. Why are there so few snakes?",
  viz: {"kind":"steps","items":["Grass","Grasshopper","Frog","Snake"]},
  predict: {"q":"Why are there far fewer snakes than grass plants?","options":["Snakes are shy","Energy is lost at each step up"],"answer":1,"reveal":"Energy is lost at each step. Each animal uses most of its food energy to live, move and keep warm."},
  ideas: [{"t":"Energy enters through plants","d":"Plants capture sunlight. All the animals in a food chain depend on that starting energy."},{"t":"About 10 percent moves up","d":"The rest is used up or lost as heat.","viz":{"kind":"bars","items":[{"t":"At one level","v":100},{"t":"Next level","v":10}],"unit":"%","hi":1}},{"t":"Pyramids get narrow","d":"That is why top predators are few and need large areas of land to find enough food."}],
  play: {"type":"calc","q":"Grass holds 10,000 units of energy. About 10 percent passes up each level: grass, grasshopper, frog, snake. How many units reach the snake?","given":[{"k":"Grass","v":"10,000 units"},{"k":"Passed on at each step","v":"10 percent"},{"k":"Steps","v":"3"}],"answer":10,"tol":0,"unit":"units","steps":["Grasshopper gets 10 percent of 10,000, which is 1,000.","The frog gets 10 percent of 1,000, which is 100.","The snake gets 10 percent of 100, which is 10."],"why":"Three steps up, each keeps a tenth. 10,000 shrinks to 10, so predators need a lot of prey."},
  stretch: {"type":"order","q":"Real twist: put the energy path in order, from the start.","items":["The sun","Grass","Grasshopper","Frog","Snake"],"why":"Energy flows from the sun to plants, then to each animal that eats the one before it."},
  rescue: {"hint":"Animals use energy to move, grow and stay warm. What happens to that energy?","play":{"type":"pick","q":"Why does less energy reach each step up a food chain?","options":[{"t":"Most is used for living or lost as heat","ok":true,"fb":"Yes. Only a small part is stored in the body that gets eaten."},{"t":"Animals refuse to eat","ok":false,"fb":"Animals eat. The loss is in how the energy is used."},{"t":"The sun gives less each day","ok":false,"fb":"Sunlight is steady enough. The loss happens along the chain."}],"why":"Living uses energy, and some leaves as heat, so less and less is stored for the next eater."}},
  recall: {"q":"Roughly what share of energy passes up one level?","options":["1 percent","10 percent","50 percent"],"answer":1,"why":"About 10 percent. The rest is used or lost as heat."},
  skill: "systems",
  pro: "Ecologists use these ideas to work out how many predators a nature reserve can support."
},
{
  id: "m2",
  course: "Environmental Chemistry",
  title: "Reading a river",
  hook: "You cannot smell what is wrong with a river. But the animals living in it can tell you.",
  predict: {"q":"Does warm water hold more or less dissolved oxygen than cold water?","options":["Less","More"],"answer":0,"reveal":"Less. Warm water holds less dissolved oxygen, which is why fish can struggle in hot, still water."},
  ideas: [{"t":"Dissolved oxygen is life support","d":"Fish and insects breathe oxygen from the water. Higher readings usually mean healthier water."},{"t":"pH shows chemistry","d":"Many healthy streams are near neutral, roughly pH 6.5 to 8.5. Big shifts can harm life."},{"t":"Animals are indicators","d":"Some insect larvae need clean water. Few kinds can be a warning.","viz":{"kind":"steps","items":["Clean water","Many kinds","Good quality"]}}],
  play: {"type":"multi","q":"Pick the signs that suggest a healthy stream.","options":[{"t":"Many kinds of insect larvae","ok":true},{"t":"High dissolved oxygen readings","ok":true},{"t":"Foam and a bad smell","ok":false},{"t":"Thick green slime over every rock","ok":false},{"t":"Fish of several sizes","ok":true},{"t":"A pH of 2","ok":false}],"why":"Variety of life, oxygen and young fish together point to healthy water. Foam, slime and extreme pH are warnings."},
  stretch: {"type":"estimate","q":"Real twist: slide to a pH that fits a typical healthy stream.","min":0,"max":14,"step":0.5,"unit":"pH","start":3,"answer":[6.5,8.5],"why":"Healthy streams are often between about 6.5 and 8.5, close to neutral."},
  rescue: {"hint":"Compare pH 7 with 2. Which is closer to neutral?","play":{"type":"pick","q":"Which pH is most typical for a healthy stream?","options":[{"t":"7","ok":true,"fb":"Yes. It is neutral, right in the usual range."},{"t":"2","ok":false,"fb":"That is strongly acid. Most stream life would struggle."},{"t":"13","ok":false,"fb":"That is strongly basic and would harm stream life."}],"why":"Healthy streams stay close to neutral, so extreme values are red flags."}},
  recall: {"q":"Which stream sign suggests good water quality?","options":["Foam on the surface","A bad smell","Many kinds of insect larvae"],"answer":2,"why":"A rich variety of larvae suggests clean, well-oxygenated water."},
  skill: "noticing",
  pro: "Water scientists use insect surveys and chemical tests together to rate stream health."
},
{
  id: "m3",
  course: "Geographic Information and Mapping",
  title: "Reading the scale",
  hook: "A map shows a factory 4 cm from your village. Is that a short walk or a long drive?",
  predict: {"q":"A map scale of 1:50,000 means 1 cm on the map is how far on the ground?","options":["50 metres","500 metres","5 kilometres"],"answer":1,"reveal":"500 metres. 50,000 cm is 500 m, because 100 cm make 1 m.","viz":{"kind":"steps","items":["1 cm map","50,000 cm","500 m"]}},
  ideas: [{"t":"Scale links map and ground","d":"A scale of 1:50,000 means every 1 unit on the map is 50,000 of the same unit in real life."},{"t":"Layers tell a story","d":"Maps can stack layers like rivers, farms and towns. Patterns show up when layers overlap."},{"t":"Check the data first","d":"Where and when a sample was taken matters. One reading is a dot, many readings make a pattern."}],
  play: {"type":"calc","q":"On a 1:50,000 map the factory is 4 cm from the village. How far is that on the ground, in km?","given":[{"k":"Map scale","v":"1:50,000"},{"k":"Map distance","v":"4 cm"}],"answer":2,"tol":0.01,"unit":"km","steps":["1 cm on the map is 50,000 cm on the ground, which is 500 m.","4 cm is 4 times 500 m, which is 2,000 m.","2,000 m is 2 km."],"why":"Multiply the map distance by the scale, then convert to metres or kilometres."},
  stretch: {"type":"spot","q":"Real twist: a student studies a river map. Tap the weak part of the method.","lines":[{"t":"Collect samples at the same points each month","bad":false,"fb":"Good, this makes results comparable."},{"t":"Record the date and place of every sample","bad":false,"fb":"Good record keeping."},{"t":"Treat one high reading as proof of a trend","bad":true,"fb":"A single reading could be a fluke. A trend needs many readings."},{"t":"Label the scale on the map","bad":false,"fb":"Good, so others can measure."}],"why":"One point is not a pattern. Repeat readings over time before claiming a trend."},
  rescue: {"hint":"On a 1:100,000 map, 1 cm is 100,000 cm. Convert to metres.","play":{"type":"pick","q":"On a 1:100,000 map, how far on the ground is 1 cm?","options":[{"t":"1 km","ok":true,"fb":"Yes. 100,000 cm is 1,000 m, which is 1 km."},{"t":"100 m","ok":false,"fb":"That would be a 1:10,000 map."},{"t":"10 km","ok":false,"fb":"That would be a 1:1,000,000 map."}],"why":"100,000 cm equals 1,000 m, which is 1 km."}},
  recall: {"q":"A map scale of 1:50,000 means 1 cm is how far?","options":["50 m","500 m","5 km"],"answer":1,"why":"50,000 cm is 500 m."},
  skill: "numbers",
  pro: "GIS analysts map pollution and habitats so planners can see where to act."
},
{
  id: "m4",
  course: "Introduction to Environmental Policy",
  title: "Jobs or river?",
  hook: "A new factory would bring 200 jobs to a town. Its warm water would flow into the river. Who decides?",
  predict: {"q":"What should a good decision start with?","options":["Evidence and people affected","The loudest opinion"],"answer":0,"reveal":"Evidence and the people affected. Good decisions weigh facts and listen to all sides, not just the loudest."},
  ideas: [{"t":"Evidence beats opinion","d":"Measurements like fish counts and temperature are evidence. Feelings matter too, but they are not data."},{"t":"Everyone has a stake","d":"Workers, farmers, families and wildlife are all affected. A fair process hears them all."},{"t":"Trade-offs can be reduced","d":"Cooling ponds, limits and monitoring may keep both jobs and a healthy river."}],
  play: {"type":"decide","q":"You advise the town council. Choose your steps.","steps":[{"q":"First, what do you ask for?","options":[{"t":"A study of the river before and after, with fish and temperature data","score":2,"fb":"Yes. Facts first show what the factory would really change."},{"t":"A vote straight away","score":0,"fb":"Without facts, a vote is just a guess."},{"t":"The factory's own promise only","score":1,"fb":"Their view matters, but you also need independent data."}]},{"q":"The study shows warm water cuts oxygen for fish downstream. What next?","options":[{"t":"Ask for a cooling pond and monitoring, then review","score":2,"fb":"A middle path can protect both jobs and the river."},{"t":"Reject everything and ignore the jobs","score":1,"fb":"The river matters, but 200 families also need to be heard."},{"t":"Ignore the study to protect the jobs","score":0,"fb":"Ignoring the data harms the river and the town's future."}]},{"q":"How do you share the result?","options":[{"t":"A public meeting with plain numbers and open questions","score":2,"fb":"Open and fair. People trust what they can see."},{"t":"A short note only to the factory","score":0,"fb":"The town is affected and deserves to be informed."}]}],"why":"Good policy mixes evidence, fairness and practical fixes, then explains clearly."},
  stretch: {"type":"sort","q":"Real twist: sort each statement.","bins":["Evidence","Opinion"],"cards":[{"t":"Fish counts fell from 40 to 12 over three years","bin":0},{"t":"The river looks ugly","bin":1},{"t":"Water was 3 degrees C warmer below the outlet","bin":0},{"t":"Everyone hates the factory","bin":1},{"t":"Oxygen readings dropped on 9 of 10 days","bin":0},{"t":"Jobs are always more important than rivers","bin":1}],"why":"Evidence can be measured and checked. Opinions are views that need evidence to back them up."},
  rescue: {"hint":"Evidence can be counted or measured.","play":{"type":"pick","q":"Which is evidence?","options":[{"t":"Oxygen readings taken every day for a month","ok":true,"fb":"Yes. It is measured and can be checked."},{"t":"I think the water smells odd","ok":false,"fb":"That is an impression. It may be a clue, but it is not a measurement."},{"t":"Everyone says it is bad","ok":false,"fb":"That is hearsay, not a measurement."}],"why":"Measured and recorded data counts as evidence."}},
  recall: {"q":"Which of these is evidence?","options":["Everyone says it is bad","Fish counts taken over three years","The river looks ugly"],"answer":1,"why":"Evidence is measured and can be checked. Opinions need evidence behind them."},
  skill: "arguing",
  pro: "Policy advisers turn scientists' data into options that councils can choose from."
}
] };

window.TRY_LEARN["veterinary-medicine"] = { v: 1, missions: [
{
  id: "m1",
  course: "Veterinary Anatomy",
  title: "A stomach with four rooms",
  hook: "A cow eats grass, brings it back up and chews it again. That is not bad manners. It is a clue.",
  predict: {"q":"How many stomach chambers does a cow have?","options":["One","Four","Eight"],"answer":1,"reveal":"Four. Cows, sheep and goats are ruminants. Their four chambers help them digest tough grass."},
  ideas: [{"t":"Ruminants have four chambers","d":"Each chamber does a different job.","viz":{"kind":"steps","items":["Rumen","Reticulum","Omasum","Abomasum"]}},{"t":"The rumen is a fermenting vat","d":"Tiny microbes in the rumen break down grass fibre that animals cannot digest alone."},{"t":"Chewing the cud helps","d":"Chewing again breaks food into smaller pieces.","viz":{"kind":"steps","items":["Eat grass","Bring it back","Chew again","Smaller pieces"]}}],
  play: {"type":"order","q":"Food swallowed by a cow passes through the chambers in order. Put them in the right order.","items":["Mouth (first chew)","Rumen","Reticulum","Omasum","Abomasum"],"why":"Food goes to the rumen and reticulum, comes back as cud, then moves on to the omasum and finally the abomasum, which works like our stomach."},
  stretch: {"type":"sort","q":"Real twist: sort each animal by its stomach type.","bins":["Four chambers","Single stomach"],"cards":[{"t":"Cow","bin":0},{"t":"Sheep","bin":0},{"t":"Goat","bin":0},{"t":"Dog","bin":1},{"t":"Cat","bin":1},{"t":"Horse","bin":1}],"why":"Cows, sheep and goats are ruminants. Dogs, cats and horses have a single stomach, though a horse also ferments food in its gut."},
  rescue: {"hint":"It is the biggest chamber and holds billions of helpful microbes.","play":{"type":"pick","q":"Which chamber is the big fermenting vat?","options":[{"t":"The rumen","ok":true,"fb":"Yes. It is the largest and full of helpful microbes."},{"t":"The omasum","ok":false,"fb":"The omasum squeezes water out of food. It is much smaller."},{"t":"The abomasum","ok":false,"fb":"The abomasum is the true stomach where acid does the work."}],"why":"The rumen is the fermenting vat where microbes break down fibre."}},
  recall: {"q":"Which animal has four stomach chambers?","options":["Dog","Cat","Cow"],"answer":2,"why":"Cows are ruminants with four chambers."},
  skill: "systems",
  pro: "Farm vets use their knowledge of the rumen to treat bloat and feeding problems."
},
{
  id: "m2",
  course: "Animal Physiology",
  title: "What is normal for this animal?",
  hook: "A puppy feels hot to your hand. Is he ill? Your hand cannot tell you. A thermometer can.",
  predict: {"q":"Compared with humans, is a dog's normal body temperature lower, about the same, or higher?","options":["Lower","About the same","Higher"],"answer":2,"reveal":"Higher. A healthy dog is about 38 to 39 degrees C. A human is about 37.","viz":{"kind":"range","min":37,"max":40,"lo":38,"hi":39,"unit":"degrees C","mark":37,"label":"Dog 38-39"}},
  ideas: [{"t":"Normal depends on the animal","d":"Each species has its own range for temperature, heart rate and breathing. Humans are not the rule."},{"t":"Vital signs tell a story","d":"Temperature, heart rate and breathing show how the body is coping. A change from normal is a clue."},{"t":"Count, then scale up","d":"Breaths are counted for 15 or 30 seconds, then multiplied to get a full minute.","viz":{"kind":"steps","items":["Count breaths","Multiply","Full minute"]}}],
  play: {"type":"estimate","q":"Slide to the normal body temperature of a healthy dog, in degrees C.","min":30,"max":45,"step":0.5,"unit":"degrees C","start":36,"answer":[38,39],"why":"Dogs run a little warmer than people. About 38 to 39 degrees C is normal for most healthy dogs."},
  stretch: {"type":"calc","q":"Real twist: in a training exercise you count 15 breaths in 30 seconds. How many breaths per minute?","given":[{"k":"Breaths counted","v":"15"},{"k":"Time counted","v":"30 seconds"}],"answer":30,"tol":0,"unit":"breaths a minute","steps":["30 seconds is half a minute.","Double the count: 15 times 2 is 30 breaths a minute."],"why":"Counting for a short time and scaling up keeps the animal calm and gives a usable rate."},
  rescue: {"hint":"15 seconds is a quarter of a minute. How many quarters in a minute?","play":{"type":"pick","q":"You count 10 breaths in 15 seconds. How many per minute?","options":[{"t":"40","ok":true,"fb":"Yes. 15 seconds fits 4 times into a minute, and 10 times 4 is 40."},{"t":"20","ok":false,"fb":"20 would be for counting 30 seconds."},{"t":"25","ok":false,"fb":"Multiplying by 2.5 is not right for 15 seconds."}],"why":"Multiply a 15 second count by 4."}},
  recall: {"q":"About what is a healthy dog's temperature?","options":["34 degrees C","38 to 39 degrees C","45 degrees C"],"answer":1,"why":"Healthy dogs are about 38 to 39 degrees C."},
  skill: "numbers",
  pro: "Vets and vet nurses check temperature, heart and breathing on every visit."
},
{
  id: "m3",
  course: "Introduction to Clinical Skills",
  title: "Dose by weight",
  hook: "A tablet that is safe for a big dog could be dangerous for a small one. The vet does a sum first.",
  predict: {"q":"Why must the animal be weighed before a dose is worked out?","options":["The scale is part of the rules","Dose depends on body weight"],"answer":1,"reveal":"Dose depends on body weight. A small animal needs far less of a medicine than a large one."},
  ideas: [{"t":"Doses are per kilogram","d":"A label might say 5 mg per kg. You multiply by the animal's weight in kg.","viz":{"kind":"steps","items":["5 mg/kg","Times weight","Total dose"]}},{"t":"Units matter","d":"Milligrams and grams are different. A slip of units can be a 1,000 times mistake."},{"t":"Double check every time","d":"Vets and nurses check each other's sums. This is practice only. Real doses are set by a vet."}],
  play: {"type":"calc","q":"Training scenario: Medicine A is dosed at 5 mg per kg. A dog weighs 12 kg. How many mg is the dose?","given":[{"k":"Dose rate","v":"5 mg per kg"},{"k":"Dog weight","v":"12 kg"}],"answer":60,"tol":0,"unit":"mg","steps":["Dose is rate times weight.","5 mg per kg times 12 kg is 60 mg."],"why":"Multiply the rate by the weight. Always keep the units next to the numbers."},
  stretch: {"type":"spot","q":"Real twist: tap the unsafe habit in this dose routine.","lines":[{"t":"Weigh the animal before working out a dose","bad":false,"fb":"Correct first step."},{"t":"Guess the weight by eye to save time","bad":true,"fb":"A wrong weight means a wrong dose. Always weigh."},{"t":"Write the dose with its units","bad":false,"fb":"Units prevent big mistakes."},{"t":"Ask a colleague to double check","bad":false,"fb":"A second pair of eyes catches errors."}],"why":"Weighing and checking make doses safe. Guessing is never acceptable."},
  rescue: {"hint":"Dose equals rate times weight.","play":{"type":"pick","q":"Medicine A is 2 mg per kg. A cat weighs 6 kg. What is the dose?","options":[{"t":"12 mg","ok":true,"fb":"Yes. 2 times 6 is 12."},{"t":"8 mg","ok":false,"fb":"That adds 2 and 6. A dose multiplies."},{"t":"3 mg","ok":false,"fb":"That divides 6 by 2. A dose multiplies."}],"why":"Multiply the rate by the weight."}},
  recall: {"q":"A dose is 5 mg per kg and the dog is 10 kg. How many mg?","options":["15","50","2"],"answer":1,"why":"5 times 10 is 50 mg. Doses multiply rate by weight."},
  skill: "numbers",
  pro: "Vet nurses work out and double check doses many times a day."
},
{
  id: "m4",
  course: "Veterinary Professional Practice",
  title: "When the owner cannot pay",
  hook: "A family brings in their old cat. The best treatment costs more than they have. What does a good vet do?",
  predict: {"q":"What should the vet do first?","options":["Explain every option honestly","Offer only the cheapest"],"answer":0,"reveal":"Explain every option honestly. Owners can only choose well when they know the choices, costs and likely results."},
  ideas: [{"t":"Tell the truth kindly","d":"Say what is wrong, what could help and what might happen without treatment."},{"t":"Offer a range of options","d":"There may be a full treatment, a simpler one and comfort care. Costs and results differ."},{"t":"The animal's welfare comes first","d":"Every option should reduce suffering. Nobody should be shamed for what they can afford."}],
  play: {"type":"decide","q":"Training scenario, not medical advice. Guide the visit.","steps":[{"q":"The owner asks, 'What are our choices?' What do you do?","options":[{"t":"Lay out two or three options with costs and likely results","score":2,"fb":"Yes. Clear choices let the family decide with confidence."},{"t":"Recommend the most expensive only","score":0,"fb":"That ignores what the family can manage and may push them away."},{"t":"Say nothing can be done","score":0,"fb":"That is not honest. There are options, even if limited."}]},{"q":"They choose the simpler option. How do you respond?","options":[{"t":"Respect it and explain what to watch for at home","score":2,"fb":"Respect plus a clear plan keeps the animal safe."},{"t":"Make them feel guilty","score":0,"fb":"Shaming helps nobody and can stop people seeking help."}]},{"q":"The cat is clearly in pain. Which comes first?","options":[{"t":"Relieve pain now, then talk about the rest","score":2,"fb":"Easing suffering comes first."},{"t":"Wait until the paperwork is done","score":0,"fb":"Paperwork can wait. Pain should not."}]}],"why":"Honesty, respect and relieving pain make a good vet."},
  stretch: {"type":"multi","q":"Real twist: pick what belongs in a good explanation to an owner.","options":[{"t":"Plain words, not jargon","ok":true},{"t":"Honest costs and likely results","ok":true},{"t":"Pressure to decide in one minute","ok":false},{"t":"Hiding the risks so they do not worry","ok":false},{"t":"Time for their questions","ok":true}],"why":"Good communication is clear, honest and patient."},
  rescue: {"hint":"Would you want to be rushed or kept in the dark?","play":{"type":"pick","q":"Which approach is fair to the owner and the animal?","options":[{"t":"Explain options honestly and let them choose","ok":true,"fb":"Yes. It respects the owner and protects the animal."},{"t":"Choose for them and say nothing","ok":false,"fb":"It takes away their say."},{"t":"Only mention the costly option","ok":false,"fb":"That hides other real options."}],"why":"Informed choice is fair to both."}},
  recall: {"q":"An owner cannot afford the best treatment. What should the vet do?","options":["Offer only the costliest option","Make the owner feel guilty","Explain every option honestly"],"answer":2,"why":"Honest options let the family decide. Shaming helps nobody."},
  skill: "people",
  pro: "Vets balance medicine with money, feelings and honesty every day."
}
] };

window.TRY_LEARN["animal-science"] = { v: 1, missions: [
{
  id: "m1",
  course: "Animal Nutrition",
  title: "How much feed per kilo?",
  hook: "Two farms feed the same chickens. One farm uses far less feed to grow the same weight. How?",
  predict: {"q":"A lower feed conversion ratio is...","options":["Worse, more feed per kg gained","Better, less feed per kg gained"],"answer":1,"reveal":"Better. The ratio is feed eaten divided by weight gained, so a lower number means less feed is needed."},
  ideas: [{"t":"Animals need a balanced diet","d":"Energy, protein, minerals, vitamins and clean water. A shortage of any one slows growth."},{"t":"Feed conversion ratio, or FCR","d":"FCR is feed eaten divided by weight gained.","viz":{"kind":"steps","items":["Kg feed eaten","Kg gained","FCR"]}},{"t":"Lower is better","d":"A lower FCR saves money and uses fewer crops to produce the same animal."}],
  play: {"type":"calc","q":"A flock eats 90 kg of feed and gains 50 kg in weight. What is the FCR?","given":[{"k":"Feed eaten","v":"90 kg"},{"k":"Weight gained","v":"50 kg"}],"answer":1.8,"tol":0.01,"unit":"kg feed per kg gained","steps":["FCR is feed divided by gain.","90 divided by 50 is 1.8."],"why":"Divide feed by gain. An FCR of 1.8 means 1.8 kg of feed for each 1 kg of weight."},
  stretch: {"type":"estimate","q":"Real twist: Farm B has an FCR of 1.6. Slide to the feed it needs for 100 kg of weight gain.","min":100,"max":250,"step":5,"unit":"kg of feed","start":200,"answer":[160,160],"why":"Feed equals FCR times gain: 1.6 times 100 is 160 kg."},
  rescue: {"hint":"FCR 2 means 2 kg of feed for each kg of gain.","play":{"type":"pick","q":"An FCR is 2. How much feed gives 10 kg of weight gain?","options":[{"t":"20 kg","ok":true,"fb":"Yes. 2 times 10 is 20."},{"t":"5 kg","ok":false,"fb":"That divides. You multiply the FCR by the gain."},{"t":"12 kg","ok":false,"fb":"That adds. You multiply the FCR by the gain."}],"why":"Feed needed equals FCR times the weight gained."}},
  recall: {"q":"FCR is feed eaten divided by what?","options":["Weight gained","Days","Number of animals"],"answer":0,"why":"FCR equals feed eaten divided by weight gained."},
  skill: "numbers",
  pro: "Nutritionists tune feed recipes so farms spend less and animals grow well."
},
{
  id: "m2",
  course: "Introduction to Animal Genetics",
  title: "Two copies of every gene",
  hook: "Two black cows have a brown calf. Did something go wrong? No. It is how genes work.",
  predict: {"q":"Can two black parents have a brown calf?","options":["Yes, if both carry a hidden brown gene","No, never"],"answer":0,"reveal":"Yes. If both parents carry a hidden brown gene, a calf can inherit one from each and show brown."},
  ideas: [{"t":"Genes come in pairs","d":"A calf gets one copy from each parent.","viz":{"kind":"steps","items":["Copy from mother","Copy from father","Gene pair"]}},{"t":"Dominant hides recessive","d":"Say B is black and dominant, and b is brown and recessive. Bb shows black but carries brown."},{"t":"Chances, not certainties","d":"A Punnett square lists all the combinations. For Bb with Bb, one in four calves is bb, brown."}],
  play: {"type":"pick","q":"Both parents are Bb (black, carrying brown). What chance does a calf have of being brown (bb)?","options":[{"t":"1 in 4, or 25 percent","ok":true,"fb":"Yes. The four combinations are BB, Bb, bB and bb. Only bb is brown."},{"t":"1 in 2, or 50 percent","ok":false,"fb":"Half the calves are Bb and look black. Only bb is brown."},{"t":"Zero, because both parents are black","ok":false,"fb":"Both carry b, so each calf can get b from both."}],"why":"Each parent passes one copy at random. Both must pass b for a brown calf, one in four."},
  stretch: {"type":"calc","q":"Real twist: 80 calves are born from many Bb by Bb pairs. About how many are brown?","given":[{"k":"Calves","v":"80"},{"k":"Chance of brown","v":"1 in 4"}],"answer":20,"tol":0,"unit":"calves","steps":["One in four is 25 percent.","80 divided by 4 is 20."],"why":"Chances show up as averages over many births. Any single pair may differ."},
  rescue: {"hint":"Dominant means it shows even when only one copy is present.","play":{"type":"fill","q":"Complete the sentence.","text":"A calf with genes Bb looks ___ because B is ___.","blanks":[{"answer":"black","options":["black","brown","spotted"]},{"answer":"dominant","options":["dominant","recessive","missing"]}],"why":"The dominant copy shows. The recessive copy hides but can be passed on."}},
  recall: {"q":"What chance has a calf of being bb if both parents are Bb?","options":["1 in 2","1 in 4","All of them"],"answer":1,"why":"Only one of the four combinations is bb."},
  skill: "systems",
  pro: "Breeders use genetics to pick parents that give healthier, more productive animals."
},
{
  id: "m3",
  course: "Farm Management",
  title: "Reading the numbers",
  hook: "A farm has 200 hens. The owner says she gets about 160 eggs a day. How does she know if that is good?",
  predict: {"q":"If 80 of every 100 hens lay on a day, what is the laying rate?","options":["8 percent","80 percent"],"answer":1,"reveal":"80 percent. A laying rate is the share of hens that lay on a given day.","viz":{"kind":"bars","items":[{"t":"All hens","v":100},{"t":"Laying","v":80}],"unit":"hens","hi":1}},
  ideas: [{"t":"Keep daily records","d":"Eggs, feed, deaths and sickness. A drop in numbers can be an early warning."},{"t":"Rates make farms comparable","d":"A rate such as 80 percent lets a small and a large flock be compared fairly."},{"t":"Act on trends","d":"A one day dip may be noise. A slow fall over several days is a signal to check feed, water, heat and health."}],
  play: {"type":"estimate","q":"A flock of 200 hens has an 80 percent laying rate. Slide to the number of eggs in one day.","min":0,"max":250,"step":5,"unit":"eggs","start":100,"answer":[160,160],"why":"80 percent of 200 is 0.8 times 200, which is 160 eggs."},
  stretch: {"type":"calc","q":"Real twist: eggs are packed in boxes of 12. How many full boxes can be filled from 160 eggs?","given":[{"k":"Eggs","v":"160"},{"k":"Box size","v":"12 eggs"}],"answer":13,"tol":0,"unit":"full boxes","steps":["160 divided by 12 is 13 with a remainder.","13 boxes use 156 eggs, leaving 4 eggs over."],"why":"Only whole boxes count. 4 eggs are left, so a 14th full box is not possible."},
  rescue: {"hint":"Rate is out of 100. 70 percent of 100 hens is 70.","play":{"type":"pick","q":"A flock of 100 hens has a 70 percent laying rate. How many eggs?","options":[{"t":"70","ok":true,"fb":"Yes. 70 percent of 100 is 70."},{"t":"30","ok":false,"fb":"30 would be the hens not laying."},{"t":"7","ok":false,"fb":"That is 7 percent."}],"why":"Rate times flock size gives the eggs."}},
  recall: {"q":"From 160 eggs, how many full boxes of 12 can you fill?","options":["12","13","14"],"answer":1,"why":"160 divided by 12 is 13 with 4 left."},
  skill: "planning",
  pro: "Farm managers watch daily numbers to catch problems before they get big."
},
{
  id: "m4",
  course: "Animal Welfare",
  title: "Hot day on the farm",
  hook: "It is a heat wave. The hens are panting. The farm is short of money. What comes first?",
  predict: {"q":"In a heat wave, what do hens need most urgently?","options":["Shade and cool, fresh water","A new sign for the gate"],"answer":0,"reveal":"Shade and cool water. Heat stress can make hens sick very fast. Everything else can wait."},
  ideas: [{"t":"Five freedoms guide welfare","d":"From hunger and thirst, discomfort, pain and disease, fear, and the freedom to behave normally."},{"t":"Signs of stress are clues","d":"Panting, hiding, limping or going off food tell you something is wrong."},{"t":"Cost is real, but welfare comes first","d":"Basics are not optional. Smart choices can cut cost without cutting care."}],
  play: {"type":"decide","q":"Handle the heat wave for the flock.","steps":[{"q":"The hens are panting. What first?","options":[{"t":"Add shade, ventilation and cool, fresh water","score":2,"fb":"Yes. It tackles heat stress directly."},{"t":"Wait until evening, when it is cooler","score":0,"fb":"Heat stress can harm or kill hens within hours."},{"t":"Cut the feed to save money","score":1,"fb":"Hens eat less in heat anyway, but water and cooling matter far more."}]},{"q":"Money is short. Where do you save?","options":[{"t":"Postpone the new sign and repaint","score":2,"fb":"Appearances can wait. Care cannot."},{"t":"Cut vet checks","score":0,"fb":"Skipping checks lets small illnesses grow."}]},{"q":"A few hens look very weak. What do you do?","options":[{"t":"Separate them and call the vet","score":2,"fb":"Early help gives the best chance and protects the rest."},{"t":"Wait and see how they are tomorrow","score":0,"fb":"Hours matter in a heat wave."}]}],"why":"Welfare basics come first. Savings should come from extras, never from care."},
  stretch: {"type":"scene","q":"Real twist: tap the thing in this barn that most breaks the five freedoms.","spots":[{"label":"Empty water trough","ok":true,"fb":"Yes. No water breaks the freedom from thirst and risks quick harm."},{"label":"Shaded roost","ok":false,"fb":"This helps comfort and normal behaviour."},{"label":"Fresh straw bedding","ok":false,"fb":"This supports comfort."},{"label":"Vet record board","ok":false,"fb":"Good record keeping."}],"why":"Water is the most urgent need. A few hours without it in heat can be very dangerous."},
  rescue: {"hint":"Think of what hens must have every few hours.","play":{"type":"pick","q":"Which is a basic need that cannot be skipped?","options":[{"t":"Fresh water","ok":true,"fb":"Yes. Water is vital every day."},{"t":"A bigger sign","ok":false,"fb":"Signs do nothing for the animals."},{"t":"A new paint colour","ok":false,"fb":"Paint is cosmetic."}],"why":"Basic needs like water come before any extras."}},
  recall: {"q":"Money is short on a farm. Where should savings come from?","options":["Extras like a new sign","Water for the animals","Vet checks"],"answer":0,"why":"Extras can wait. Basic care and water cannot."},
  skill: "people",
  pro: "Welfare officers inspect farms and advise on keeping animals healthy and calm."
}
] };

window.TRY_LEARN["horticulture"] = { v: 1, missions: [
{
  id: "m1",
  course: "Plant Biology",
  title: "Why plants wilt at noon",
  hook: "A pot plant in a hot window droops by noon. By morning it is perfectly fine. What happened?",
  predict: {"q":"Where does most of the water a plant takes up leave it?","options":["Through the leaves","Through the roots","Through the stem"],"answer":0,"reveal":"Through the leaves. Tiny pores called stomata let water vapour out, which is called transpiration."},
  ideas: [{"t":"Water travels up through the plant","d":"Roots take it in. Tubes carry it up.","viz":{"kind":"steps","items":["Roots take water","Up stem tubes","Leaf pores","Vapour out"]}},{"t":"Heat and wind speed it up","d":"On a hot, windy day leaves lose water faster than roots can supply it, so the plant wilts."},{"t":"Pores open and close","d":"Plants close their pores to save water. That also slows the intake of carbon dioxide they need."}],
  play: {"type":"pick","q":"A pot plant wilts at noon in a sunny window but looks fine in the evening. What is the best explanation?","options":[{"t":"It lost water from its leaves faster than the roots supplied it","ok":true,"fb":"Yes. Heat speeds loss, and it recovers when it cools."},{"t":"Its roots died and grew back by evening","ok":false,"fb":"Roots do not die and regrow in hours."},{"t":"Sunlight poisoned it for a few hours","ok":false,"fb":"Sunlight helps plants. The problem is water balance, not poison."}],"why":"Wilting from heat is often temporary. It points to water loss outpacing supply."},
  stretch: {"type":"scene","q":"Real twist: tap the best spot to cut a plant's water loss on a hot day.","spots":[{"label":"Shaded, cooler corner","ok":true,"fb":"Yes. Less heat means less water lost."},{"label":"Hot sunny window","ok":false,"fb":"This is the heat that caused the wilting."},{"label":"Next to a heater","ok":false,"fb":"More heat makes it worse."},{"label":"Windy balcony","ok":false,"fb":"Wind pulls water vapour away and speeds up loss."}],"why":"Cool, still and shaded air slows transpiration, so the plant keeps more water."},
  rescue: {"hint":"Leaves lose water faster when it is hot, dry or windy. Which choice is the opposite?","play":{"type":"pick","q":"Which condition slows water loss from leaves?","options":[{"t":"Cool, still, shady air","ok":true,"fb":"Yes. It slows evaporation."},{"t":"Hot, dry wind","ok":false,"fb":"That speeds up evaporation."},{"t":"Bright sun and a heater","ok":false,"fb":"Both add heat and increase water loss."}],"why":"Cool, calm, shaded air keeps water in the plant."}},
  recall: {"q":"What do stomata let out of a leaf?","options":["Soil","Water vapour","Roots"],"answer":1,"why":"Water vapour leaves through the stomata."},
  skill: "systems",
  pro: "Growers check leaves and soil moisture to tell if plants need water or shade."
},
{
  id: "m2",
  course: "Soil and Plant Nutrition",
  title: "Reading a fertiliser bag",
  hook: "A bag says 10-5-5. It looks like a code. It is actually a recipe.",
  viz: {"kind":"bars","items":[{"t":"Nitrogen N","v":10},{"t":"Phosphorus P","v":5},{"t":"Potassium K","v":5}],"unit":"%"},
  predict: {"q":"Which nutrient mostly feeds green, leafy growth?","options":["Nitrogen","Phosphorus"],"answer":0,"reveal":"Nitrogen. It is part of chlorophyll and proteins, so plants short of it turn pale and grow slowly."},
  ideas: [{"t":"Three big nutrients","d":"Nitrogen (N) for leaves, phosphorus (P) for roots and flowers, potassium (K) for strong stems and fruit."},{"t":"The label is a percent","d":"Each number is a percent by weight."},{"t":"Too much harms","d":"Extra fertiliser can burn roots and wash into streams. Use only what the plant needs."}],
  play: {"type":"match","q":"Match each clue to what it points to.","pairs":[["Nitrogen","Green, leafy growth"],["Phosphorus","Roots and flowers"],["Potassium","Strong stems and fruit quality"],["Pale lower leaves","A sign of low nitrogen"]],"why":"N, P and K each have a main job. Symptoms such as pale old leaves can hint at what is missing."},
  stretch: {"type":"calc","q":"Real twist: a 5 kg bag is labelled 10-5-5. How many kg of nitrogen does it hold?","given":[{"k":"Bag weight","v":"5 kg"},{"k":"Nitrogen share","v":"10 percent"}],"answer":0.5,"tol":0.01,"unit":"kg","steps":["10 percent is 0.10.","5 kg times 0.10 is 0.5 kg."],"why":"Multiply the bag weight by the share. The rest of the bag is other nutrients and filler."},
  rescue: {"hint":"Percent means out of 100. 10 percent of 10 kg is 1 kg.","play":{"type":"pick","q":"A 10 kg bag is 5 percent phosphorus. How much phosphorus is in it?","options":[{"t":"0.5 kg","ok":true,"fb":"Yes. 10 times 0.05 is 0.5."},{"t":"5 kg","ok":false,"fb":"That would be 50 percent."},{"t":"2 kg","ok":false,"fb":"That would be 20 percent."}],"why":"Weight times share gives the amount."}},
  recall: {"q":"In 10-5-5, what does the first number show?","options":["Percent water","Number of plants","Percent nitrogen"],"answer":2,"why":"N-P-K: nitrogen comes first."},
  skill: "numbers",
  pro: "Garden centres and growers choose fertilisers by their N, P and K numbers."
},
{
  id: "m3",
  course: "Greenhouse Crop Production",
  title: "Seedlings by the tray",
  hook: "A greenhouse is a small world you control. Warmth, light and water are all in your hands.",
  predict: {"q":"Why does a greenhouse feel warmer than outside?","options":["It uses a hidden heater","Glass and plastic trap heat"],"answer":1,"reveal":"Glass and plastic let sunlight in but slow the heat leaving.","viz":{"kind":"steps","items":["Sunlight in","Heat slowed","Air warms"]}},
  ideas: [{"t":"You control the climate","d":"Vents, shade cloth and heaters adjust temperature. Misting or water trays change humidity."},{"t":"Seedlings like mild conditions","d":"Many vegetable seedlings grow well at mild temperatures, roughly 18 to 25 degrees C. Some crops like it cooler or warmer."},{"t":"Not every seed grows","d":"Germination rate is the share that sprout. Growers plant extra to reach the numbers they need."}],
  play: {"type":"calc","q":"A grower sows 10 trays with 24 cells each. 90 percent of seeds sprout. How many seedlings does she get?","given":[{"k":"Trays","v":"10"},{"k":"Cells per tray","v":"24"},{"k":"Germination","v":"90 percent"}],"answer":216,"tol":0,"unit":"seedlings","steps":["10 trays times 24 cells is 240 seeds.","90 percent of 240 is 0.9 times 240.","0.9 times 240 is 216 seedlings."],"why":"Count the seeds, then apply the sprouting rate."},
  stretch: {"type":"estimate","q":"Real twist: slide to a good daytime air temperature for many vegetable seedlings, in degrees C.","min":0,"max":45,"step":1,"unit":"degrees C","start":38,"answer":[18,25],"why":"Many vegetable seedlings do well at about 18 to 25 degrees C. Much hotter can stress them."},
  rescue: {"hint":"On hot days a greenhouse can get far too warm. What lets heat out?","play":{"type":"pick","q":"Why do growers open the vents on hot days?","options":[{"t":"To let heat out so plants do not overheat","ok":true,"fb":"Yes. Vents cool the air."},{"t":"To let pests in","ok":false,"fb":"Growers use screens to keep pests out."},{"t":"To stop sunlight entering","ok":false,"fb":"Vents do not block light. Shade cloth does."}],"why":"Venting is a simple way to cool a greenhouse."}},
  recall: {"q":"Roughly what air temperature suits many vegetable seedlings?","options":["5 to 10 degrees C","18 to 25 degrees C","35 to 45 degrees C"],"answer":1,"why":"About 18 to 25 degrees C is a comfortable range."},
  skill: "planning",
  pro: "Nursery growers plan trays and timings so plants are ready exactly when customers need them."
},
{
  id: "m4",
  course: "Sustainable Landscape Design",
  title: "A garden for a dry place",
  hook: "A customer wants a big green lawn in a hot, dry area. It looks lovely, but it drinks a lot of water.",
  predict: {"q":"Which garden uses the least water?","options":["Plants chosen for dry conditions","A big lawn"],"answer":0,"reveal":"Plants chosen for dry conditions. They are adapted to cope on little water."},
  ideas: [{"t":"Right plant, right place","d":"Pick plants that suit the local sun, soil and rainfall, and they need less water and fewer rescues."},{"t":"Water smartly","d":"Drip lines, mulch and watering at cooler times of day cut loss to the sun and wind."},{"t":"Be honest with customers","d":"A good designer explains water costs and alternatives, then respects the customer's choice."}],
  play: {"type":"decide","q":"Advise the customer who wants a big lawn.","steps":[{"q":"What do you tell her first?","options":[{"t":"Show the water needs of a lawn and a few alternatives","score":2,"fb":"Yes. Facts let her choose well."},{"t":"Build the lawn without comment","score":1,"fb":"She gets what she asked, but without the information to decide."},{"t":"Refuse the job","score":0,"fb":"Refusing helps nobody. Advice does."}]},{"q":"She wants a small lawn plus dry-climate plants. What is the best plan?","options":[{"t":"Group plants by water need and use drip lines and mulch","score":2,"fb":"Efficient watering fits each plant's needs."},{"t":"Mix thirsty and dry plants and sprinkle everything","score":0,"fb":"The thirsty plants would drown the dry ones, or the dry ones would starve the thirsty."}]}],"why":"A good designer informs, respects choices and designs water-wise."},
  stretch: {"type":"sort","q":"Real twist: sort each habit.","bins":["Saves water","Wastes water"],"cards":[{"t":"Mulch around plants","bin":0},{"t":"Drip irrigation at the roots","bin":0},{"t":"Watering in midday sun","bin":1},{"t":"Sprinklers spraying the pavement","bin":1},{"t":"Grouping plants by water need","bin":0},{"t":"Soaking daily whether needed or not","bin":1}],"why":"Water goes where the roots are, at the right time, in the right amount."},
  rescue: {"hint":"Roots, not pavements, need the water.","play":{"type":"pick","q":"Which waters plants most efficiently?","options":[{"t":"Drip lines at the roots","ok":true,"fb":"Yes. They put water where roots can use it."},{"t":"A sprinkler spraying the pavement","ok":false,"fb":"Much of that water is wasted."},{"t":"A hose left running at midday","ok":false,"fb":"Midday heat evaporates much of it."}],"why":"Drip irrigation delivers water to the roots with little waste."}},
  recall: {"q":"What does right plant, right place mean?","options":["Plant the same flower everywhere","Pick plants that suit local sun, soil and rain","Always pick the tallest plants"],"answer":1,"why":"Plants that suit the place need less water and fewer rescues."},
  skill: "arguing",
  pro: "Landscape designers help customers choose water-wise gardens that still look great."
}
] };

window.TRY_LEARN["water-resources"] = { v: 1, missions: [
{
  id: "m1",
  course: "Introduction to Hydrology",
  title: "Rain on a roof",
  hook: "A storm drops 20 mm of rain on a village. How much water is that, really? More than you think.",
  predict: {"q":"1 mm of rain falling on 1 square metre equals about how much water?","options":["1 litre","10 litres","100 millilitres"],"answer":0,"reveal":"1 litre. That layer is 0.001 cubic metres.","viz":{"kind":"steps","items":["1 mm deep","1 square metre","1 litre"]}},
  ideas: [{"t":"Water goes round in a cycle","d":"Water goes round and round.","viz":{"kind":"steps","items":["Sun evaporates","Clouds form","Rain falls","Flows back"]}},{"t":"1 mm over 1 square metre is 1 litre","d":"This quick rule turns rain depth and area into volume. Multiply the area by the millimetres of rain."},{"t":"Rain splits three ways","d":"Some soaks into the ground, some runs off, and some evaporates. Hard surfaces send more downhill as runoff."}],
  play: {"type":"calc","q":"20 mm of rain falls on a flat roof of 100 square metres. How many litres land on the roof?","given":[{"k":"Rain depth","v":"20 mm"},{"k":"Roof area","v":"100 square metres"},{"k":"Rule","v":"1 mm on 1 square metre is 1 litre"}],"answer":2000,"tol":0,"unit":"litres","steps":["Each square metre gets 20 litres, because 1 mm is 1 litre.","100 square metres times 20 litres is 2,000 litres."],"why":"Area times millimetres gives litres. Roofs, yards and fields can all be sized this way."},
  stretch: {"type":"order","q":"Real twist: put the water cycle in order.","items":["The sun heats water and it evaporates","Water vapour rises and cools into clouds","Rain falls on land and sea","Water soaks in or runs into rivers","Rivers carry water back to the sea"],"why":"Heat lifts the water, cooling makes clouds, rain brings it back, and rivers and groundwater return it to the sea."},
  rescue: {"hint":"1 mm on 1 square metre is 1 litre. Multiply by the area.","play":{"type":"pick","q":"10 mm of rain falls on 50 square metres. How many litres is that?","options":[{"t":"500 litres","ok":true,"fb":"Yes. 10 litres per square metre times 50 is 500."},{"t":"60 litres","ok":false,"fb":"That adds. You multiply depth by area."},{"t":"5 litres","ok":false,"fb":"That divides. You multiply depth by area."}],"why":"Millimetres times square metres equals litres."}},
  recall: {"q":"1 mm of rain on 1 square metre is how many litres?","options":["1","10","1,000"],"answer":0,"why":"1 mm on 1 square metre is 1 litre."},
  skill: "numbers",
  pro: "Hydrologists use rain gauges and maps to forecast floods and plan water supply."
},
{
  id: "m2",
  course: "Groundwater Hydrology",
  title: "The hidden tank",
  hook: "Under many villages sits a store of water that took thousands of years to fill. It can empty in a few decades.",
  predict: {"q":"Where is groundwater stored?","options":["In gaps in soil and rock","In underground rivers"],"answer":0,"reveal":"In gaps in soil and rock. Most groundwater is not a river. It fills tiny spaces, like water in a wet sponge."},
  ideas: [{"t":"An aquifer is rock that holds water","d":"Sand, gravel and some rocks hold water in their gaps. Wells reach down into them."},{"t":"Recharge is the refill","d":"Rain and rivers soak down and refill the aquifer. In dry places the refill is slow."},{"t":"Pump more than recharge and it falls","d":"Pumping more than recharge lowers the stored water.","viz":{"kind":"steps","items":["Pump too much","Level falls","Wells may dry"]}}],
  play: {"type":"calc","q":"A village aquifer is recharged by 500 cubic metres a day. Wells pump 650 cubic metres a day. How much does the store fall in 30 days?","given":[{"k":"Recharge","v":"500 cubic metres a day"},{"k":"Pumping","v":"650 cubic metres a day"},{"k":"Time","v":"30 days"}],"answer":4500,"tol":0,"unit":"cubic metres","steps":["Daily gap is 650 minus 500, which is 150.","150 times 30 days is 4,500 cubic metres."],"why":"Take refill from pumping to find the daily loss, then multiply by the days."},
  stretch: {"type":"scene","q":"Real twist: tap the sign that an aquifer is being over-pumped.","spots":[{"label":"Wells falling every year","ok":true,"fb":"Yes. A steady fall means more is taken out than comes back."},{"label":"A spring flowing after rain","ok":false,"fb":"Springs flow after rain in healthy systems too."},{"label":"Reeds beside a stream","ok":false,"fb":"Reeds show nearby water, not over-pumping."},{"label":"Wet soil after a storm","ok":false,"fb":"That is normal after rain."}],"why":"Hydrologists track well levels over many years. A steady drop is the warning."},
  rescue: {"hint":"Subtract the smaller from the larger.","play":{"type":"pick","q":"Recharge is 40 and pumping is 50, both in cubic metres a day. What is the daily loss?","options":[{"t":"10 cubic metres","ok":true,"fb":"Yes. 50 minus 40 is 10."},{"t":"90 cubic metres","ok":false,"fb":"That adds them. You need the difference."},{"t":"0, because they are close","ok":false,"fb":"Even a small gap adds up over many days."}],"why":"The store falls by the difference between pumping and recharge each day."}},
  recall: {"q":"A store falls when pumping is...","options":["More than recharge","Less than recharge","Exactly zero"],"answer":0,"why":"Pumping more than recharge drains the store."},
  skill: "systems",
  pro: "Groundwater specialists monitor wells to keep towns from running dry."
},
{
  id: "m3",
  course: "Water and Wastewater Treatment",
  title: "From muddy to drinkable",
  hook: "River water looks brown and cloudy. A few hours later, it is clear and safe. What happens in between?",
  predict: {"q":"Which step comes first in a treatment plant?","options":["Adding the final disinfectant","Screening out big objects"],"answer":1,"reveal":"Screening. Big objects like sticks and rubbish are removed first so they do not damage later equipment.","viz":{"kind":"steps","items":["Screening","Clump","Settle","Filter","Disinfect"]}},
  ideas: [{"t":"Clumping and settling","d":"Chemicals make tiny particles stick into clumps that sink."},{"t":"Filters catch what is left","d":"Water passes through layers of sand and gravel. Fine particles get trapped."},{"t":"Disinfection comes last","d":"A final step such as chlorine kills germs, and some stays in the pipes to keep the water safe."}],
  play: {"type":"order","q":"Put the main steps of drinking water treatment in order.","items":["Screens remove sticks and rubbish","Chemicals make tiny particles clump together","Clumps settle to the bottom","Sand filters catch what is left","Disinfection kills remaining germs"],"why":"Big things first, then clumping and settling, then fine filtering, then a final germ kill."},
  stretch: {"type":"match","q":"Real twist: match each stage to its job.","pairs":[["Screening","Removes big objects"],["Settling","Heavy clumps sink"],["Filtering","Traps fine particles"],["Disinfecting","Kills germs"]],"why":"Each stage removes a different kind of problem, so together they make water safe."},
  rescue: {"hint":"Clear water can still hold germs you cannot see.","play":{"type":"pick","q":"Why is disinfection needed after filtering?","options":[{"t":"Some germs are too small to be filtered out","ok":true,"fb":"Yes. Many germs slip through filters, so they need a final kill."},{"t":"To make the water cloudy again","ok":false,"fb":"The goal is clear and safe water."},{"t":"To add flavour","ok":false,"fb":"Disinfection is for safety, not flavour."}],"why":"Filtering removes particles. Disinfection deals with germs that remain."}},
  recall: {"q":"Which step of treatment comes first?","options":["Disinfection","Screening","Sand filtering"],"answer":1,"why":"Screens remove big objects before anything else."},
  skill: "systems",
  pro: "Treatment plant operators test the water all day to keep it safe."
},
{
  id: "m4",
  course: "Water Resources Management",
  title: "When the reservoir runs low",
  hook: "A drought is in its second year. The reservoir is half empty. Homes, farms and a factory all want water.",
  predict: {"q":"In a drought, which use should be protected first?","options":["Drinking and basic home use","Watering lawns"],"answer":0,"reveal":"Drinking and basic home use. Safe water for drinking, cooking and washing is a basic need that others come after."},
  ideas: [{"t":"Basic needs come first","d":"These are essential. Lawns and car washing go first.","viz":{"kind":"steps","items":["Drinking","Cooking","Hygiene","Lawns cut first"]}},{"t":"Share the burden fairly","d":"Large users cut more, and the cuts should be explained. People accept limits they can see are fair."},{"t":"Plan before the drought","d":"Reserves, leak repair and clear rules written in advance make hard choices easier."}],
  play: {"type":"decide","q":"You run the water authority of a town in a drought.","steps":[{"q":"The reservoir is half full and falling. What do you do first?","options":[{"t":"Ask everyone to cut use now and publish clear targets","score":2,"fb":"Early, open action saves water for longer."},{"t":"Wait until it is almost empty","score":0,"fb":"By then there are no good choices left."},{"t":"Cut off the farms only","score":1,"fb":"Farms matter, but fairness means sharing cuts."}]},{"q":"The factory says cuts will cost jobs. What do you do?","options":[{"t":"Listen, check the numbers and look for a smaller cut that still saves water","score":2,"fb":"Respectful and fair. Look for options that work for both."},{"t":"Exempt the factory without checking","score":0,"fb":"Unchecked exceptions are unfair to others."}]},{"q":"A leaking pipe wastes a lot of water. What is the best step?","options":[{"t":"Fix leaks fast, because the water is already treated and paid for","score":2,"fb":"Yes. Fixing leaks is one of the cheapest ways to save water."},{"t":"Ignore it, it is only a small leak","score":0,"fb":"Small leaks add up to many tonnes."}]}],"why":"Act early, protect basic needs, share fairly and fix waste first."},
  stretch: {"type":"spot","q":"Real twist: tap the unfair rule in this drought plan.","lines":[{"t":"Basic home water is protected first","bad":false,"fb":"Fair and sensible."},{"t":"The plan is published for everyone to read","bad":false,"fb":"Openness builds trust."},{"t":"The biggest user may use as much as it likes","bad":true,"fb":"Big users should share the cuts too, or the plan is unfair."},{"t":"Reservoir levels are checked every week","bad":false,"fb":"Regular checks let the plan adapt."}],"why":"A fair plan protects basic needs, shares cuts and is open about the numbers."},
  rescue: {"hint":"Think about fairness. Would you accept cuts if others were exempt?","play":{"type":"pick","q":"Which is the fairest approach to cuts?","options":[{"t":"Basic needs protected, other uses cut in proportion","ok":true,"fb":"Yes. It protects people and shares the load."},{"t":"Only the poorest areas are cut","ok":false,"fb":"That is unfair. Everyone should share."},{"t":"No cuts, just hope for rain","ok":false,"fb":"Hope is not a plan."}],"why":"Fair plans are open, protect basics and share cuts."}},
  recall: {"q":"In a drought, which use is protected first?","options":["Watering lawns","Washing cars","Drinking and basic home use"],"answer":2,"why":"Drinking, cooking and hygiene are essential. Other uses are cut first."},
  skill: "arguing",
  pro: "Water managers set drought rules, explain them to the public and adjust as levels change."
}
] };

window.TRY_LEARN["renewable-energy"] = { v: 1, missions: [
{
  id: "m1",
  course: "Physics of Energy",
  title: "Power versus energy",
  hook: "A kettle is powerful but runs for two minutes. A lamp is weak but runs all night. Which uses more energy?",
  predict: {"q":"A 1 kilowatt heater runs for 1 hour. How much energy does it use?","options":["1 kilowatt hour","1 kilowatt","60 kilowatt hours"],"answer":0,"reveal":"1 kilowatt hour, written 1 kWh. Energy is power multiplied by time."},
  ideas: [{"t":"Power is a rate","d":"Watts tell you how fast energy is used. 1 kilowatt (kW) is 1,000 watts."},{"t":"Energy is power times time","d":"Energy is power times time.","viz":{"kind":"steps","items":["2 kW","Times 3 hours","6 kWh"]}},{"t":"Your bill counts kWh","d":"Electricity is sold by the kilowatt hour. Solar and wind farms are rated in kilowatts or megawatts."}],
  play: {"type":"calc","q":"A 2 kW heater runs for 3 hours. How many kilowatt hours does it use?","given":[{"k":"Power","v":"2 kW"},{"k":"Time","v":"3 hours"}],"answer":6,"tol":0,"unit":"kWh","steps":["Energy equals power times time.","2 kW times 3 hours is 6 kWh."],"why":"Multiply the power by the hours it runs. Keep the units tidy: kW times hours gives kWh."},
  stretch: {"type":"estimate","q":"Real twist: a 100 watt lamp is on for 10 hours. Slide to the energy it uses, in kWh.","min":0,"max":5,"step":0.5,"unit":"kWh","start":3,"answer":[1,1],"why":"100 W is 0.1 kW. 0.1 kW times 10 hours is 1 kWh."},
  rescue: {"hint":"Energy equals power times time. Use kilowatts and hours.","play":{"type":"pick","q":"A 500 watt appliance runs for 2 hours. How much energy is that?","options":[{"t":"1 kWh","ok":true,"fb":"Yes. 500 W is 0.5 kW, and 0.5 times 2 is 1."},{"t":"1,000 kWh","ok":false,"fb":"That mixes up watts and kilowatts."},{"t":"250 kWh","ok":false,"fb":"That divides 500 by 2 and ignores units."}],"why":"Convert watts to kilowatts first, then multiply by the hours."}},
  recall: {"q":"A 3 kW heater runs for 2 hours. How much energy?","options":["5 kWh","6 kWh","1.5 kWh"],"answer":1,"why":"3 times 2 is 6 kWh."},
  skill: "numbers",
  pro: "Energy engineers size batteries and panels by working out how many kilowatt hours a home really uses."
},
{
  id: "m2",
  course: "Solar Energy Systems",
  title: "How much does a roof make?",
  hook: "A rooftop has ten panels. Will they run a family's fridge, lights and phones all day?",
  predict: {"q":"Does a solar panel make the same power all day?","options":["No, it follows the sun and shade","Yes, always the same"],"answer":0,"reveal":"No. Output changes with sunlight, shade, dirt and temperature. Engineers talk about peak sun hours."},
  ideas: [{"t":"Panels turn light into electricity","d":"A panel rated 400 W gives 400 W only in full, strong sunlight."},{"t":"Peak sun hours","d":"This is the day's sunshine squeezed into full-strength hours. 5 peak sun hours means about 5 hours at full rating."},{"t":"Losses add up","d":"Shade, dust and very hot panels cut output. Cleaning and good placement help."}],
  play: {"type":"calc","q":"10 panels of 400 W each get 5 peak sun hours. Ignoring losses, how many kWh do they make in a day?","given":[{"k":"Panels","v":"10"},{"k":"Rating","v":"400 W each"},{"k":"Peak sun hours","v":"5"}],"answer":20,"tol":0,"unit":"kWh","steps":["10 panels times 400 W is 4,000 W, which is 4 kW.","4 kW times 5 hours is 20 kWh."],"why":"Add up the power, then multiply by the peak sun hours. Real systems lose a little, so a bit less."},
  stretch: {"type":"multi","q":"Real twist: pick what lowers a panel's output.","options":[{"t":"Shade from a tree","ok":true},{"t":"Dust and dirt on the glass","ok":true},{"t":"Cool, clean air and clear sky","ok":false},{"t":"Very high panel temperature","ok":true},{"t":"A clean surface at noon","ok":false}],"why":"Shade and dirt block light. Very hot panels also lose some efficiency."},
  rescue: {"hint":"Convert to kilowatts, then multiply by the sun hours.","play":{"type":"pick","q":"A 300 W panel gets 4 peak sun hours. How many kWh does it make?","options":[{"t":"1.2 kWh","ok":true,"fb":"Yes. 0.3 kW times 4 hours is 1.2."},{"t":"12 kWh","ok":false,"fb":"That slips a decimal. 300 W is 0.3 kW."},{"t":"0.12 kWh","ok":false,"fb":"That slips a decimal in the other direction."}],"why":"Panel kilowatts times peak sun hours gives kWh."}},
  recall: {"q":"How many peak sun hours does 5 mean?","options":["5 hours of darkness","About 5 hours at full strength","5 panels"],"answer":1,"why":"It squeezes the day's sunshine into full-strength hours."},
  skill: "numbers",
  pro: "Solar designers use sun hours and shade maps to size a system before building it."
},
{
  id: "m3",
  course: "Wind Energy",
  title: "The cube rule",
  hook: "Doubling the wind speed does not double the power in it. It does something far bigger.",
  predict: {"q":"If the wind speed doubles, the power in the wind rises by...","options":["2 times","4 times","8 times"],"answer":2,"reveal":"8 times. The power in the wind grows with the cube of its speed, and 2 cubed is 8."},
  ideas: [{"t":"Wind power grows with the cube","d":"Double the speed and the power is 2 times 2 times 2, which is 8 times bigger.","viz":{"kind":"steps","items":["Speed doubles","Cube of 2","8 times bigger"]}},{"t":"A turbine catches only part","d":"No turbine can take all the energy. Real ones capture a share of what the wind carries."},{"t":"Wind speed matters most","d":"A windy hilltop can be worth far more than a calm field, even with the same turbine."}],
  play: {"type":"estimate","q":"The wind rises from 5 m/s to 10 m/s. Slide to how many times more power it carries.","min":1,"max":20,"step":1,"unit":"times","start":2,"answer":[8,8],"why":"Speed doubled, so power is multiplied by 2 cubed, which is 8."},
  stretch: {"type":"calc","q":"Real twist: the wind carries 50 kW through a rotor at 4 m/s. How much does it carry at 8 m/s?","given":[{"k":"Power at 4 m/s","v":"50 kW"},{"k":"New speed","v":"8 m/s, which is double"}],"answer":400,"tol":0,"unit":"kW","steps":["Speed doubled, so power is 2 cubed times bigger.","2 cubed is 8.","50 kW times 8 is 400 kW."],"why":"The cube rule makes small gains in wind speed very valuable."},
  rescue: {"hint":"Cube means multiply the number by itself three times.","play":{"type":"pick","q":"The wind speed triples. By how much does the power in it rise?","options":[{"t":"27 times","ok":true,"fb":"Yes. 3 times 3 times 3 is 27."},{"t":"9 times","ok":false,"fb":"That squares it. The rule is a cube."},{"t":"3 times","ok":false,"fb":"That would be a straight line, not a cube."}],"why":"Cube the factor. 3 cubed is 27."}},
  recall: {"q":"If wind speed doubles, power in the wind rises by how much?","options":["2 times","4 times","8 times"],"answer":2,"why":"Power follows the cube of speed, and 2 cubed is 8."},
  skill: "systems",
  pro: "Wind farm planners measure wind speed for a year before choosing where turbines go."
},
{
  id: "m4",
  course: "Energy and Society",
  title: "Where should the solar farm go?",
  hook: "A town wants cheap clean power. A big solar farm needs lots of land. Everyone has an opinion on where.",
  predict: {"q":"Which site harms the fewest people and habitats?","options":["A warehouse roof or an already built-up area","A rare wetland"],"answer":0,"reveal":"A warehouse roof or built-up area. Using land that is already used avoids harming habitats or food growing."},
  ideas: [{"t":"Every site has a trade-off","d":"Land, wildlife, views, cost and noise all matter. There is rarely a perfect place."},{"t":"Listen before you build","d":"Neighbours, farmers and nature experts know things a map does not show."},{"t":"Plan for the whole life","d":"Think about how panels will be recycled or removed at the end, and share the benefits fairly."}],
  play: {"type":"decide","q":"You advise the town on a new solar farm.","steps":[{"q":"Where do you suggest looking first?","options":[{"t":"Roofs, car parks and unused land","score":2,"fb":"Good. It makes power without taking food land or habitats."},{"t":"Wherever land is cheapest","score":1,"fb":"Cost matters, but cheap land may hold farms or wildlife."},{"t":"Clear a wetland, it is flat","score":0,"fb":"Wetlands are rare habitats and hard to replace."}]},{"q":"A farmer says his field is the only flat land nearby. What do you do?","options":[{"t":"Listen, compare other sites and share the numbers openly","score":2,"fb":"Fair and open. People can see how the choice was made."},{"t":"Ignore him, the decision is made","score":0,"fb":"Not listening breaks trust and misses useful facts."}]},{"q":"How should the benefits be shared?","options":[{"t":"Lower bills or a community fund for the local area","score":2,"fb":"People living nearby share in the gain."},{"t":"Only the company profits","score":0,"fb":"That leaves neighbours with the cost and none of the gain."}]}],"why":"Pick the least harmful site, listen to neighbours and share the benefits."},
  stretch: {"type":"scene","q":"Real twist: tap the best site for a new solar array.","spots":[{"label":"Warehouse rooftop","ok":true,"fb":"Yes. It is already built, flat and sunny."},{"label":"Rare wetland","ok":false,"fb":"A rare habitat should be protected."},{"label":"Active vegetable farm","ok":false,"fb":"It grows food that people need."},{"label":"Shaded school yard","ok":false,"fb":"Shade would cut output a lot."}],"why":"Reusing built surfaces gives power without new harm."},
  rescue: {"hint":"Which site needs the least new land?","play":{"type":"pick","q":"Which is usually the least harmful place for panels?","options":[{"t":"Existing roofs","ok":true,"fb":"Yes. The land is already used."},{"t":"A protected forest","ok":false,"fb":"Forests are habitats and carbon stores."},{"t":"A rare wetland","ok":false,"fb":"Wetlands are valuable and hard to replace."}],"why":"Roofs avoid taking new land."}},
  recall: {"q":"Which site usually causes the least new harm for solar panels?","options":["An existing warehouse roof","A rare wetland","A protected forest"],"answer":0,"why":"Roofs reuse land that is already used, so habitats and farms stay safe."},
  skill: "arguing",
  pro: "Energy planners talk with neighbours and compare sites before any panel goes up."
}
] };

window.TRY_LEARN["aquaculture"] = { v: 1, missions: [
{
  id: "m1",
  course: "Fish Biology",
  title: "Breathing underwater",
  hook: "A crowded fish tank looks fine at breakfast. On a hot afternoon, the fish are gasping at the top. Why?",
  predict: {"q":"How do fish take in oxygen?","options":["Through lungs from the air","Through gills from the water"],"answer":1,"reveal":"Through gills. Water flows over thin, blood-rich gill surfaces and oxygen passes into the blood.","viz":{"kind":"steps","items":["Water over gills","Oxygen crosses","Oxygen in blood"]}},
  ideas: [{"t":"Gills pull oxygen from water","d":"Only a small amount of oxygen is dissolved in water, far less than in air."},{"t":"Warm water holds less oxygen","d":"Fish need more oxygen just as the water holds less.","viz":{"kind":"steps","items":["Water warms","Oxygen escapes","Fish need more"]}},{"t":"Crowding makes it worse","d":"More fish use up oxygen faster. Rotting feed also uses oxygen."}],
  play: {"type":"sort","q":"Sort each factor by what it does to the oxygen fish can use.","bins":["Lowers oxygen","Raises oxygen"],"cards":[{"t":"Water gets warmer","bin":0},{"t":"Too many fish in the tank","bin":0},{"t":"Rotting leftover feed","bin":0},{"t":"An air stone bubbling","bin":1},{"t":"Fresh cool water flowing in","bin":1},{"t":"Fewer fish per tank","bin":1}],"why":"Heat, crowding and rot take oxygen away. Bubbling, fresh cool water and fewer fish help."},
  stretch: {"type":"pick","q":"Real twist: on a hot afternoon, fish gather at the surface and gulp. What should the farmer do first?","options":[{"t":"Increase aeration and cut feeding for now","ok":true,"fb":"Yes. More oxygen in, and less feed means less waste using it up."},{"t":"Add more fish to share the load","ok":false,"fb":"More fish use even more oxygen."},{"t":"Feed extra to calm them down","ok":false,"fb":"Extra feed uses oxygen and makes more waste."}],"why":"Gulping at the surface is a sign of low oxygen. Add air and lower the demand."},
  rescue: {"hint":"Gills need oxygen from the water. What puts more of it in?","play":{"type":"pick","q":"Which action adds oxygen to a tank?","options":[{"t":"An air stone","ok":true,"fb":"Yes. Bubbles mix air into the water."},{"t":"Warming the water","ok":false,"fb":"Warm water holds less oxygen."},{"t":"Adding more fish","ok":false,"fb":"More fish use more oxygen."}],"why":"Air stones and moving water raise oxygen."}},
  recall: {"q":"What makes oxygen levels drop in a tank?","options":["Cool, moving water","Warm water and crowding","An air stone"],"answer":1,"why":"Warm water holds less oxygen, and crowding uses it faster."},
  skill: "systems",
  pro: "Fish farm managers watch oxygen sensors all day, because a bad hour can lose a whole tank."
},
{
  id: "m2",
  course: "Aquatic Water Chemistry",
  title: "The invisible clean-up crew",
  hook: "Fish make waste, and the waste poisons the water. Yet healthy tanks stay clean. Tiny helpers do the work.",
  predict: {"q":"Which is more harmful to fish?","options":["Ammonia","Nitrate"],"answer":0,"reveal":"Ammonia. It is toxic even at low levels. Nitrate is far less harmful, though it can build up."},
  ideas: [{"t":"Fish waste makes ammonia","d":"Waste and leftover feed break down into ammonia, which is poisonous to fish."},{"t":"Bacteria change it in steps","d":"Bacteria change it in steps, one group at a time.","viz":{"kind":"steps","items":["Fish waste","Ammonia","Nitrite","Nitrate"]}},{"t":"Nitrate is removed last","d":"Plants can use nitrate, or water changes dilute it. Without these it builds up over time."}],
  play: {"type":"order","q":"Put the nitrogen cycle in a fish tank in order.","items":["Fish waste and leftover feed make ammonia","Bacteria turn ammonia into nitrite","Other bacteria turn nitrite into nitrate","Plants take up nitrate or water changes remove it"],"why":"Ammonia is the most harmful and is changed first, then nitrite, then nitrate, which is the least harmful."},
  stretch: {"type":"fill","q":"Real twist: complete the idea.","text":"Fish waste makes ___, and bacteria later turn it into ___, which is far less harmful.","blanks":[{"answer":"ammonia","options":["ammonia","oxygen","salt"]},{"answer":"nitrate","options":["nitrate","ammonia","chlorine"]}],"why":"The cycle makes the water safer. A new tank needs time for these bacteria to grow."},
  rescue: {"hint":"The first product of fish waste is the most poisonous one.","play":{"type":"pick","q":"Which chemical comes first, straight from fish waste?","options":[{"t":"Ammonia","ok":true,"fb":"Yes. It is the first product and the most harmful."},{"t":"Nitrate","ok":false,"fb":"Nitrate comes at the end of the cycle."},{"t":"Oxygen","ok":false,"fb":"Oxygen is what fish need. It is not a waste product here."}],"why":"The cycle starts with ammonia."}},
  recall: {"q":"Which chemical comes first in the tank nitrogen cycle?","options":["Nitrate","Oxygen","Ammonia"],"answer":2,"why":"Fish waste makes ammonia first."},
  skill: "systems",
  pro: "Aquaculture technicians test ammonia and nitrite every day in new systems."
},
{
  id: "m3",
  course: "Fish Nutrition",
  title: "What does a kilo of fish cost?",
  hook: "Feed is often the biggest bill on a fish farm. A small improvement saves a lot.",
  predict: {"q":"A farm gets the same growth with less feed. What happens to its costs?","options":["They rise","They fall"],"answer":1,"reveal":"They fall. Feed is often the biggest cost.","viz":{"kind":"steps","items":["Less feed","Same growth","Lower cost"]}},
  ideas: [{"t":"FCR works for fish too","d":"Feed conversion ratio is feed given divided by weight gained. Many farmed fish have an FCR near 1 to 2."},{"t":"Feed by body weight","d":"Fish are often fed a small percentage of their total weight each day. Younger fish get a larger share."},{"t":"Waste costs twice","d":"Uneaten feed wastes money and also harms water quality."}],
  play: {"type":"calc","q":"A farm has an FCR of 1.5 and feed costs 2 dollars per kg. How much feed cost does 1 kg of fish gain need?","given":[{"k":"FCR","v":"1.5 kg of feed per kg gained"},{"k":"Feed price","v":"2 dollars per kg"}],"answer":3,"tol":0.01,"unit":"dollars","steps":["1.5 kg of feed is needed for 1 kg of gain.","1.5 times 2 dollars is 3 dollars."],"why":"Feed needed times its price gives the feed cost per kilogram of fish."},
  stretch: {"type":"estimate","q":"Real twist: a tank holds 100 kg of fish and they are fed 2 percent of their weight a day. Slide to the daily feed, in kg.","min":0,"max":10,"step":0.5,"unit":"kg","start":5,"answer":[2,2],"why":"2 percent of 100 kg is 0.02 times 100, which is 2 kg."},
  rescue: {"hint":"Percent means out of 100. 3 percent of 50 is 1.5.","play":{"type":"pick","q":"A tank holds 50 kg of fish fed 3 percent a day. How much feed is that?","options":[{"t":"1.5 kg","ok":true,"fb":"Yes. 0.03 times 50 is 1.5."},{"t":"15 kg","ok":false,"fb":"That slips a decimal."},{"t":"0.15 kg","ok":false,"fb":"That slips a decimal in the other direction."}],"why":"Convert the percent to a decimal, then multiply by the weight."}},
  recall: {"q":"Fish farm FCR is feed divided by what?","options":["Weight gained","Number of tanks","Water volume"],"answer":0,"why":"FCR equals feed divided by weight gained."},
  skill: "numbers",
  pro: "Farm accountants track feed use per kilogram of fish, since a small gain adds up."
},
{
  id: "m4",
  course: "Sustainable Aquaculture and Fisheries",
  title: "Catch limits and cages",
  hook: "A wild fish stock is shrinking. Fishers want to catch more to make up for lower catches. Is that wise?",
  predict: {"q":"If a fish stock is shrinking, what usually helps it recover?","options":["Lower catch limits","Higher catch limits"],"answer":0,"reveal":"Lower catch limits.","viz":{"kind":"steps","items":["Fewer fish taken","More fish breed","Stock rebuilds"]}},
  ideas: [{"t":"Take less than grows back","d":"A stock can handle a catch up to a point. Beyond it, the stock shrinks year after year."},{"t":"Farms can ease the pressure","d":"Well run farms supply fish without taking wild stock, but they must manage waste, disease and escapes."},{"t":"Rules work when they are fair","d":"Catch limits that everyone follows protect both fish and fishers' future income."}],
  play: {"type":"decide","q":"You advise a small fishing port on a shrinking stock.","steps":[{"q":"The scientists say the stock is falling. What do you recommend?","options":[{"t":"Lower the catch limit for a few years and review it","score":2,"fb":"Yes. It lets fish recover and gives the stock a future."},{"t":"Raise the limit to protect fishers' income now","score":0,"fb":"It helps now but risks the stock, and income later."},{"t":"Do nothing until next year","score":1,"fb":"Waiting costs fish that are hard to replace."}]},{"q":"Fishers fear losing income. What helps?","options":[{"t":"Support them with training, farm jobs or short-term help","score":2,"fb":"Fair, because the cost of recovery is shared."},{"t":"Tell them it is their problem","score":0,"fb":"That is unfair and may lead to rule breaking."}]},{"q":"Someone is seen breaking the limit. What now?","options":[{"t":"Apply the rule fairly to everyone, with a clear process","score":2,"fb":"Fair, steady rules keep trust high."},{"t":"Ignore it to keep the peace","score":0,"fb":"It tells others the rule does not matter."}]}],"why":"Protect the stock, support fishers and apply rules fairly."},
  stretch: {"type":"multi","q":"Real twist: pick the habits of a responsible fish farm.","options":[{"t":"Keep nets in good repair so fish do not escape","ok":true},{"t":"Use only the treatments a vet recommends, at the stated dose","ok":true},{"t":"Pile in extra fish to earn more","ok":false},{"t":"Dump waste straight into the sea","ok":false},{"t":"Check for disease and report outbreaks","ok":true}],"why":"Good farms protect their fish and their neighbours: secure nets, careful treatments and open reporting."},
  rescue: {"hint":"Think of what a stock needs to rebuild.","play":{"type":"pick","q":"Why do catch limits help fishers in the long run?","options":[{"t":"They keep enough fish breeding for future catches","ok":true,"fb":"Yes. A healthy stock keeps producing."},{"t":"They make fish bigger overnight","ok":false,"fb":"Fish do not grow faster because of limits."},{"t":"They are only there to punish fishers","ok":false,"fb":"The point is protecting the stock for everyone."}],"why":"Limits protect the breeding fish that future catches depend on."}},
  recall: {"q":"What happens if fish are caught faster than they grow back?","options":["The stock grows bigger","The stock shrinks year after year","Nothing changes"],"answer":1,"why":"Beyond what grows back, the stock falls. Catch limits protect future catches."},
  skill: "arguing",
  pro: "Fisheries scientists count fish, set catch limits and explain them to ports."
}
] };

window.TRY_LEARN["climate-science"] = { v: 1, missions: [
{
  id: "m1",
  course: "Introduction to Atmospheric Science",
  title: "The blanket around Earth",
  hook: "Venus is farther from the sun than Mercury, yet it is hotter. The reason is the air around it.",
  predict: {"q":"Which planet has the hottest surface in our solar system?","options":["Mercury","Venus"],"answer":1,"reveal":"Venus. Its thick carbon dioxide air traps heat. It shows how strong a greenhouse effect can be."},
  ideas: [{"t":"Some gases trap heat","d":"Carbon dioxide, methane and water vapour let sunlight in but slow heat on its way out."},{"t":"A natural blanket keeps us warm","d":"Without any greenhouse effect Earth's average would be about minus 18 degrees C, not the roughly 15 it is.","viz":{"kind":"range","min":-18,"max":15,"lo":-18,"hi":15,"unit":"degrees C","mark":15,"label":"-18 to 15"}},{"t":"More gas, thicker blanket","d":"More of these gases thickens the blanket.","viz":{"kind":"steps","items":["More gas","Thicker blanket","Planet warms"]}}],
  play: {"type":"order","q":"Put the layers of the atmosphere in order from the ground up.","items":["Troposphere (weather happens here)","Stratosphere (ozone layer)","Mesosphere (meteors burn up)","Thermosphere (auroras glow)"],"why":"The troposphere is the lowest layer and holds most of the air and weather. Each layer above is thinner."},
  stretch: {"type":"pick","q":"Real twist: without any greenhouse effect, Earth's average temperature would be closest to...","options":[{"t":"Minus 18 degrees C","ok":true,"fb":"Yes. It would be a frozen world. The natural effect lifts the average to about 15."},{"t":"15 degrees C","ok":false,"fb":"That is today's average, with the natural greenhouse effect."},{"t":"50 degrees C","ok":false,"fb":"That would be far hotter than Earth ever is on average."}],"why":"The greenhouse effect is not bad in itself. Adding more gas to it is what changes the climate."},
  rescue: {"hint":"The layer closest to the ground is where weather happens.","play":{"type":"pick","q":"Which layer is closest to the ground?","options":[{"t":"Troposphere","ok":true,"fb":"Yes. It holds most of the air and all our weather."},{"t":"Mesosphere","ok":false,"fb":"That is much higher up."},{"t":"Thermosphere","ok":false,"fb":"That is the highest of the four."}],"why":"Layers are named from the ground up, starting with the troposphere."}},
  recall: {"q":"Which layer of air is closest to the ground?","options":["Stratosphere","Thermosphere","Troposphere"],"answer":2,"why":"The troposphere holds the weather and is lowest."},
  skill: "systems",
  pro: "Atmospheric scientists use balloons, satellites and stations to measure how heat moves through the air."
},
{
  id: "m2",
  course: "Mathematics for Climate Science",
  title: "Weather versus climate",
  hook: "A cold week does not prove the planet is cooling. A hot week does not prove it is warming. Why not?",
  predict: {"q":"Climate is the average weather over about how long?","options":["One week","One year","About 30 years"],"answer":2,"reveal":"About 30 years. Long averages smooth out ups and downs so real trends show up."},
  ideas: [{"t":"Weather is the day, climate is the pattern","d":"Weather is what happens now. Climate is the long run average, usually over about 30 years."},{"t":"Averages hide the noise","d":"Add up the values and divide by how many. One odd year matters less in a long average.","viz":{"kind":"steps","items":["Add up values","Divide by count","Odd year fades"]}},{"t":"Trends are rates","d":"Say it warmed 0.2 degrees C each decade. Multiply by the number of decades to find the change.","viz":{"kind":"steps","items":["0.2 C/decade","Times decades","Total change"]}}],
  play: {"type":"calc","q":"Five yearly average temperatures are 20, 21, 19, 22 and 23 degrees C. What is the mean?","given":[{"k":"Values","v":"20, 21, 19, 22, 23"},{"k":"Count","v":"5 years"}],"answer":21,"tol":0,"unit":"degrees C","steps":["Add: 20 plus 21 plus 19 plus 22 plus 23 is 105.","Divide by 5 values: 105 divided by 5 is 21."],"why":"The mean is the total divided by how many values there are."},
  stretch: {"type":"estimate","q":"Real twist: a town warms 0.2 degrees C per decade. Slide to the total warming over 60 years.","min":0,"max":3,"step":0.1,"unit":"degrees C","start":0.3,"answer":[1.2,1.2],"why":"60 years is 6 decades. 6 times 0.2 is 1.2 degrees C."},
  rescue: {"hint":"Add the numbers, then divide by how many there are.","play":{"type":"pick","q":"What is the mean of 10, 20 and 30?","options":[{"t":"20","ok":true,"fb":"Yes. 60 divided by 3 is 20."},{"t":"60","ok":false,"fb":"That is the total, not the mean."},{"t":"30","ok":false,"fb":"That is the biggest value, not the mean."}],"why":"Mean equals total divided by count."}},
  recall: {"q":"Climate is the average weather over about...","options":["30 years","3 days","1 hour"],"answer":0,"why":"Climate is a long average, typically about 30 years."},
  skill: "numbers",
  pro: "Climate analysts average decades of records so one odd year does not mislead."
},
{
  id: "m3",
  course: "Introduction to Climate Modelling",
  title: "A planet in a computer",
  hook: "Nobody can test the planet twice. So scientists build a virtual Earth and try things on it.",
  predict: {"q":"How does a climate model handle the whole planet?","options":["It treats Earth as one point","It splits it into many small boxes"],"answer":1,"reveal":"It splits it into many small boxes, each updated step by step.","viz":{"kind":"steps","items":["Many small boxes","Heat, air, water","Update each step"]}},
  ideas: [{"t":"Models use physics rules","d":"They calculate heat, air and water flow in each box using the laws of physics."},{"t":"Test on the past","d":"A good model can recreate past climate it was not tuned on.","viz":{"kind":"steps","items":["Recreate past","Not tuned","Trust grows"]}},{"t":"Many runs, many models","d":"Different models and slightly different starts give a range, not a single answer."}],
  play: {"type":"fill","q":"Complete the idea.","text":"A model cuts the atmosphere into ___ and uses ___ to step forward in time.","blanks":[{"answer":"grid boxes","options":["grid boxes","countries","clouds only"]},{"answer":"physics equations","options":["physics equations","past averages only","a single weather report"]}],"why":"Boxes make the planet computable. Physics rules push each box forward."},
  stretch: {"type":"spot","q":"Real twist: a student judges a climate model. Tap the weak reasoning.","lines":[{"t":"Test it on past years it has not seen","bad":false,"fb":"Good test of skill."},{"t":"Run it many times with slightly different starts","bad":false,"fb":"This shows the spread of results."},{"t":"Trust it because it matches what I expected","bad":true,"fb":"Agreeing with expectations is not evidence. Test it against data."},{"t":"Compare it with several other models","bad":false,"fb":"Agreement across models adds confidence."},{"t":"Show the range of results, not one line","bad":false,"fb":"Honest about uncertainty."}],"why":"Models earn trust through tests against real data, not through matching expectations."},
  rescue: {"hint":"A good test uses something the model did not see.","play":{"type":"pick","q":"Why test a model on past climate?","options":[{"t":"To see if it matches what really happened","ok":true,"fb":"Yes. A model that fits the real past is more believable."},{"t":"To make the results look better","ok":false,"fb":"Tests should reveal flaws, not hide them."},{"t":"Because the future is certain","ok":false,"fb":"The future is uncertain. That is why we test."}],"why":"Checking against known history shows whether the model has skill."}},
  recall: {"q":"What does a climate model split the planet into?","options":["Countries","Grid boxes","Oceans only"],"answer":1,"why":"Models use grid boxes and update each by physics rules."},
  skill: "systems",
  pro: "Modellers run thousands of simulations on supercomputers to see how the climate may change."
},
{
  id: "m4",
  course: "Communicating Climate Science",
  title: "What can we really say?",
  hook: "A mayor asks, 'Will our coast flood in 2050?' The honest answer is not yes or no.",
  predict: {"q":"What is the best way to describe an uncertain result?","options":["Give a likely range and say what is unsure","Pick one exact number to sound sure"],"answer":0,"reveal":"Give a likely range and say what is unsure. Honest ranges build trust and help people plan."},
  ideas: [{"t":"Say what is known","d":"Some facts are well measured, like rising global average temperatures over the last century."},{"t":"Say what is uncertain","d":"Exact local effects depend on choices still to come and on limits of the models."},{"t":"Do not exaggerate or hide","d":"Overstating loses trust. Hiding risks leaves people unprepared."}],
  play: {"type":"decide","q":"You brief a town council. Pick your words.","steps":[{"q":"The mayor asks whether the coast will flood in 2050. What do you say?","options":[{"t":"Flooding will likely get more frequent. Here is the range and what is unsure","score":2,"fb":"Clear, honest and useful for planning."},{"t":"Definitely a metre of flooding by March 2050","score":0,"fb":"False precision. Nobody can date it that exactly."},{"t":"Nobody can know anything, so do nothing","score":0,"fb":"Uncertain does not mean unknown. Likely ranges are useful."}]},{"q":"A councillor says one cold winter proves it is not warming. How do you reply?","options":[{"t":"Explain that weather varies, and show the 30 year trend","score":2,"fb":"Calm and evidence based."},{"t":"Laugh at the comment","score":0,"fb":"Mocking shuts people down."}]},{"q":"A slide shows the worst case only. What do you do?","options":[{"t":"Add the central estimate and the best case so the range is fair","score":2,"fb":"A fair picture shows the whole range."},{"t":"Leave it, it will get attention","score":0,"fb":"A one-sided slide misleads, even if it gets attention."}]}],"why":"Honest, plain and fair: facts, ranges and the reasons for doubt."},
  stretch: {"type":"sort","q":"Real twist: sort each claim.","bins":["Supported by evidence","Not supported"],"cards":[{"t":"Global temperatures rose over the last century","bin":0},{"t":"One cold week proves the climate is not changing","bin":1},{"t":"Long records from many places point the same way","bin":0},{"t":"A model gives exact rainfall for one day in 2050","bin":1},{"t":"Several models agree this area will warm","bin":0},{"t":"Scientists know nothing about the future","bin":1}],"why":"Strong claims rest on many records and agreement between methods. Single events and exact long-range dates are weak."},
  rescue: {"hint":"A good claim rests on many measurements, not one.","play":{"type":"pick","q":"Which is the best evidence of a trend?","options":[{"t":"Many years of records from many places","ok":true,"fb":"Yes. More data and places make a strong case."},{"t":"One hot afternoon","ok":false,"fb":"A single day shows weather, not climate."},{"t":"A friend's feeling","ok":false,"fb":"Feelings are not measurements."}],"why":"Trends need long records from many places."}},
  recall: {"q":"How should you describe an uncertain result?","options":["Give one exact number","Say it will definitely not happen","Give a likely range and say what is unsure"],"answer":2,"why":"Honest ranges build trust and help people plan."},
  skill: "words",
  pro: "Climate communicators turn complicated data into honest, plain advice for councils and schools."
}
] };
