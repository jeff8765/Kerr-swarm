// Yarrow's overheard talk (shape as in ARCHITECTURE.md "Content data"), from content/drums/yarrow.md sections 3 and 10.

// Tags (src/sim/people.js chatterFor): a place id, an area, a region id or tag, a time of day, day1..day3, kids, elders,
// any. A region's lines carry its id (and time and age), so they are heard only in its quarters. A line is a string, or
// a pair [said, answered] for two people. Section 10's longer exchanges are cut to two voices. Capitals are slates.
export const CHATTER = [
  // ---- the Yards (section 3.1, and section 10's 7 to 11, 53, 59)
  { tags: ['yards'], lines: [
    ['Is that the second?', "It's the fourth. The second was worse than the first."],
    ['Your mother rang. She says eat.', 'I ate. She will say eat more.'],
    ['Through Peg against Holdfast on Saturday. We\'ll lose.', "We'll lose well."],
    ['Baths are full of Knock-down people at four.', "They've been unpicking chairs since seven. Let them have the hot end."],
    ['Is your nan still going to the tea dance?', "Every Monday. She's a hundred and four and courting. He's ninety-eight. She says he's young for her."],
    'He signs everything. He\'d sign a sandwich.',
    'Six chairs to Lovage for a wedding and he talks as if he built the wedding.',
    'Burr Yard over-glues. Everybody knows. Nobody tells Burr Yard.',
  ] },
  { tags: ['yards', 'morning'], lines: [
    ['Morning, Tobiah.', "Morning. Don't look at the door. I know."],
    ['Is this a second?', "It's a fifth. I got attached."],
    ['Can you sharpen this?', "That's a spoon. It's for the jelly, apparently."],
    'Flute 7 is settling. If anybody blows it before Friday I will know.',
  ] },
  { tags: ['yards', 'midday'], lines: [
    ['Hold that.', 'How long? Till it\'s dry? That\'s about Thursday.'],
    ['Take it in at the waist.', "You've said that four times this year. The rack's very good this year."],
    'Planes yes, mallets no. Or mallets yes and no block court. That is the whole of the politics on this stair.',
  ] },
  { tags: ['yards', 'evening'], lines: [
    ['Splinter.', 'Where? Everywhere?'],
    'That flute in the end window is the third try at the same note. You can hear him getting closer.',
  ] },
  { tags: ['yards', 'evening', 'elders'], lines: [
    ['Forty years at this counter and he\'s never once turned round.', "He's watching the cook. He's watching her knife."],
  ] },

  // ---- the Schools (section 3.2, and section 10's 12 to 17, 55)
  { tags: ['schools'], lines: [
    ["What's wrong with it?", "Everything. Isn't it lovely."],
    ['Did you eat?', "Noodles. That's not eating, is it. That's noodles."],
    ['Spinball after lunch? Against Dry Fit?', "They cheat. They're good. That's what I said."],
    ['I miss home.', "Home's three decks down. I know. I miss it from here."],
    ["Tamsin's selling her second. Half the school's going to watch.", "Half the school's going to judge."],
    "I'm in the Once Club. We have badges. We didn't finish the badges.",
    'Not "I was tired". Name the fault. Everybody was tired.',
  ] },
  { tags: ['schools', 'morning', 'kids'], lines: [
    ["Who's got the good ball?", 'Tag End. Tag End always has the good ball.'],
  ] },
  { tags: ['schools', 'morning'], lines: [
    "Tobiah's left-handed and nobody told the bench.",
    'Glue up square. Check it. Then check it again tomorrow. That is all she said all week.',
  ] },
  { tags: ['schools', 'midday', 'kids'], lines: [
    ['I named my fault.', 'What was it? Me.'],
    ['My mum wants me to be a nurse.', 'Be a nurse. Make kites on Sundays.'],
    'HALF PAST TWELVE · CHANGEOVER · WALK ON THE LEFT · NO KITES IN THE ARCADE',
  ] },
  { tags: ['schools', 'evening', 'kids'], lines: [
    ['Two bowls, one with no chilli, and can we pay on Friday?', "You can pay never. You're apprentices."],
    ['Ours has pictures of chairs.', 'Ours has the canal and a lot of babies.'],
  ] },
  { tags: ['schools', 'night', 'kids'], lines: [
    ['Lights out.', "I'm finishing a kite. Finish it tomorrow. That's what tomorrow's for."],
  ] },

  // ---- the Knock-down (section 3.3, and section 10's 18 to 23, 54)
  { tags: ['knockdown'], lines: [
    ['Afternoon.', "It's half past three. Like I said."],
    "Forty thousand chairs through my hands and I've never made one. I sit on one, though.",
    "My knees are fine. My back's fine. It's my lunch that's late.",
    'A passport for every gram of copper. I lost one gram in thirty years. I still dream about it.',
    ["My daughter signs things. I tell her I'll see them again in eighty years.", 'What does she say? Be gentle with it.'],
    ['Boules? After the baths?', "After the baths is tea. After tea, then. We've all afternoon. We always have."],
  ] },
  { tags: ['knockdown', 'morning'], lines: [
    ['Breakfast at six, lunch at eleven.', "And then? Then we're done, and the whole drum's still at work."],
  ] },
  { tags: ['knockdown', 'midday'], lines: [
    ['Who put cane on the board bin?', 'Someone tall.'],
    ['Three hundred metres of kite line.', "Test day? My boy's. He'll lose it in the canal."],
  ] },
  { tags: ['knockdown', 'evening'], lines: [
    ["Machine 6 has walked into the corridor.", "Leave it. It's earned the afternoon as well."],
  ] },
  { tags: ['knockdown', 'evening', 'kids'], lines: [
    ["Where's Dad?", "Boules. It's six. Boules has been on since four."],
    ['Mum, can I make something?', "From the tin. Don't sign it."],
  ] },
  { tags: ['knockdown', 'evening', 'elders'], lines: [
    "Fifty years of afternoons off. I've read every book in the book room and most of the cards in the letter room.",
  ] },

  // ---- Sitters' quarters (section 3.4, and section 10's 1 to 6, 32, 51, 52, 57, 58)
  { tags: ['sitters'], lines: [
    ['Are you two courting in the front room tonight?', "We're playing cards. That's what courting is, round here."],
    ["She's walking.", 'Already? Fourteen months. She was waiting for a decent floor.'],
    ['Have you eaten? What was it?', "Glass noodles. She'd done something to the vinegar."],
    ["Who's on the rack today?", "Ama's dad. He cooks like he's cross with the starch. I like him cross."],
    "My sister keeps the draw in Tansy. Seven years. She reads names for a living and won't read me a story.",
    "Hand-made, plant-made. It's a chair. You sit on it. Then you get up.",
    "My cousin's back from seven years keeping the draw in Tansy and reads the names off every door he passes.",
  ] },
  { tags: ['sitters', 'morning', 'kids'], lines: [
    ['Race you to the lift.', "You always win at the lift. The lift's slow."],
  ] },
  { tags: ['sitters', 'morning'], lines: [
    ['She bit him.', 'Did he deserve it? Not entirely.'],
  ] },
  { tags: ['sitters', 'morning', 'elders'], lines: [
    ['Knees again?', "Knees for ninety years. They're very loyal."],
  ] },
  { tags: ['sitters', 'midday'], lines: [
    ['Is it the long bowl again?', "It's Thursday. It's the apprentice's plate. Oh no."],
    ['Anything good?', 'A long one about a drum where nobody makes anything. So, a fantasy.'],
  ] },
  { tags: ['sitters', 'midday', 'elders'], lines: [
    ['Two free.', 'One now. None. Matthias got in.'],
    ["That's Dagny's hammock.", "She's not in it. Then don't get in it. She'll know."],
  ] },
  { tags: ['sitters', 'evening'], lines: [
    ['Ivo was flat.', 'Ivo is always flat. Ivo is ours.'],
  ] },
  { tags: ['sitters', 'evening', 'day1'], lines: [
    'Choir night. Fourteen sopranos, two tenors and Ivo. Bring a cushion for the court steps.',
  ] },
  { tags: ['sitters', 'night'], lines: [
    ["Machine 4's walking again.", "Let it. It knows where it's going."],
  ] },
  { tags: ['sitters', 'night', 'elders'], lines: [
    ['Lamps are going. Twenty-three hundred. Bed.', "Five more minutes. Sixty years you've said that."],
  ] },

  // ---- Bare quarters (section 3.5, and section 10's 24 to 29, 56)
  { tags: ['bare'], lines: [
    ['I own a coat, a bowl and an opinion.', "Two opinions. One of them's borrowed."],
    ['Have you got a pan?', "The hall's pan is out. Then we eat at the rack."],
    'I came for a year. That was nine years ago. I own less now than the day I came.',
    "We're not against making. We're against making more.",
    "A swap from Sloe moved in last month. She's already on the lending rota. Fastest anyone's ever joined.",
    ["The hall's cot has had eleven babies in it.", "And it's out again. Twelve, then."],
  ] },
  { tags: ['bare', 'morning', 'elders'], lines: [
    ["This coat's been to forty weddings.", 'And never once the bride.'],
  ] },
  { tags: ['bare', 'midday'], lines: [
    ['Is the ladder in?', "It's never in. Then why do we keep a hook for it? Hope."],
    ['Are you signing the petition?', "I'm borrowing a pen to."],
  ] },
  { tags: ['bare', 'midday', 'kids'], lines: [
    ['Can I take this?', "Weigh it. Write it down. Bring back what you don't use. Then yes."],
  ] },
  { tags: ['bare', 'evening'], lines: [
    ["We haven't got a table. Borrow the hall's?", "We've borrowed it every night for six years. Then it's practically ours. Don't say that here."],
    ['Whose towel is this?', "The hall's. Everything's the hall's. That's the idea."],
  ] },
  { tags: ['bare', 'night'], lines: [
    ['Quiet tonight.', 'Nobody owns anything to drop.'],
  ] },

  // ---- the Old Benches (section 3.6, and section 10's 30, 31, 33 to 35)
  { tags: ['oldbench'], lines: [
    ['Did you sleep? Four hours? At your age?', "At my age four's plenty. There's a lot to do."],
    ["My great-grandson's started at the clinic. A nurse.", 'Thank goodness. One of us had to be useful.'],
    ["The tea's stewed.", "It's always stewed up here. It's the house style."],
    'The draw gave me a flat with a terrace. I put a bench on it. Then a second bench.',
    ["We were the first try. They're the second.", 'Who said that? My teacher. About her teacher.'],
    ['My son says I should rest. What did I say?', "I'll rest when he's a hundred and nine."],
    'AT THE BENCH · KNOCK TWICE',
  ] },
  { tags: ['oldbench', 'morning', 'elders'], lines: [
    ['A hundred and twelve and your heart\'s better than mine.', "It's had less to do."],
  ] },
  { tags: ['oldbench', 'midday', 'elders'], lines: [
    ['Hold the lamp still.', "It is still. Then hold your hand still. That's your hand, dear."],
  ] },
  { tags: ['oldbench', 'evening', 'elders'], lines: [
    ['Lift me.', "At my age? It's half a g. Everybody lifts at half a g."],
    ['Soft dishes again.', "You've got all your teeth. That isn't the point. I like hard dishes."],
    'The quartet tonight. Four instruments they made and one tune between them. Earplugs are at the rack.',
  ] },
  { tags: ['oldbench', 'evening', 'kids'], lines: [
    ["Granddad, what's wrong with it?", "Nothing. You're lying. A little, at the back."],
  ] },

  // ---- anywhere in the city: cabs and lifts (section 10's 36, 37, 50)
  { tags: ['city', 'morning'], lines: [
    ['Apprentice Street.', "Whole cab's going there. It's test week."],
  ] },
  { tags: ['city', 'evening'], lines: [
    ['Third chair in this cab tonight.', 'Wedding in Borage. They always come here for the chairs.'],
  ] },
  { tags: ['city', 'night', 'elders'], lines: [
    ['Deck 344. You\'re up late.', "I'm a hundred and three. Late is whenever I like."],
  ] },
  { tags: ['city'], lines: [
    'Lids back face down. Face up means you are coming back. Everybody knows. Guests learn by the second bowl.',
    'Whittling counts. My gran says that about everything, including my homework.',
  ] },

  // ---- the station ring (section 10's 60, and the Visitors' Bench)
  { tags: ['station'], lines: [
    ['Did you buy a chair?', 'I bought a spoon. Somebody signed it. I cried a bit.'],
    "Read the handle. Mine says the bowl's not in the middle. It isn't.",
    'Four chairs on the last car from Borage, wrapped like babies.',
    'Kerfholt is straight up, in Hollyshaw. The cab knows all of it.',
  ] },

  // ---- the Hollow (section 10's 38 to 44)
  { tags: ['hollow', 'morning'], lines: [
    ['Our turn on the floor at last.', 'Eight weeks. I counted the sleeps.'],
  ] },
  { tags: ['hollow', 'midday', 'kids'], lines: [
    ["My float's stuck.", "There's no current. That's why it's stuck."],
    ["Run. Run. It's up.", "It's down. It was up."],
  ] },
  { tags: ['hollow', 'midday'], lines: [
    "Twelve runners under the Ring and one of them's my nan.",
    ['Hand me that spar.', "Which? The one that isn't my first try."],
  ] },
  { tags: ['hollow', 'evening', 'elders'], lines: [
    ['The quinces are early.', "They're always early. They've no idea what month it is."],
  ] },
  { tags: ['hollow', 'evening'], lines: [
    ["It's so quiet.", "It's the back wood. Nobody makes anything in a wood. Except the trees."],
  ] },

  // ---- the landmarks (section 10's 45 to 49), heard there once their builders zone them
  { tags: ['yarrow-firsts', 'morning'], lines: [
    ['He stopped counting at four hundred.', 'Everybody stops at four hundred.'],
  ] },
  { tags: ['yarrow-firsts'], lines: [
    'Rail nine, peg one hundred and twelve. Leans left. So do I now. Seventy-one years.',
    'Stand spinward. It lands two metres anti from the top. The net knows.',
  ] },
  { tags: ['yarrow-nine', 'evening'], lines: [
    ['I booked this three months ago.', "So did he. He's been crying since the broth."],
  ] },
  { tags: ['yarrow-idle', 'evening'], lines: [
    ['Are you asleep?', "I was. Now I'm wondering whether I was."],
  ] },
  { tags: ['yarrow-knockdown', 'morning'], lines: [
    ['Tea trolley.', "It's half nine. Tea trolley's at half nine. That's what half nine is for."],
  ] },
  { tags: ['yarrow-dawnrail', 'morning', 'elders'], lines: [
    ['Too much pink.', "It's her gran's favourite. Then it's the right amount."],
  ] },
];
