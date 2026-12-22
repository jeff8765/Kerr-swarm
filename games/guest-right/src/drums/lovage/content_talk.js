// Lovage: overheard lines (content/drums/lovage.md, sections 3 and 10). A line is a string; an exchange is
// [first speaker, second speaker]. Tags (src/sim/people.js chatterFor): a region's id (middling, dims, gilt, lots, shift,
// rota) is heard only in that region's blocks; place ids and areas ('station', 'hollow', 'city', 'city-hall' for any
// block's Common, the landmarks' region ids) where those are; 'morning' 'midday' 'evening' 'night', 'kids', 'elders',
// 'day1' 'day2' 'day3'. Place tags in one entry are alternatives, so a region's lines carry no place tag.

export const CHATTER = [
  // ---- the Middlings
  { tags: ['middling'], lines: [
    'Two plots for her birthday and she wants the one by the lake. They all want the one by the lake.',
    'We voted to keep the auction. I think. It was nine years ago and I had a baby on me.',
    "He let the trousers out a third time. They'll go to his cousin after, and she's taller.",
    "Our front's been in the family since my grandmother's grandmother. The sign is older than the shop.",
    'Nobody cooks on Fridays. The Friday dish at the Common is the whole point of a week.',
    "Fourteen next month. She's chosen the book already. It's longer than the fitting.",
    "The sign's from my great-great-grandmother's year and it's never been repainted, on principle. Nobody knows which principle.",
    "Back by Friday. It's the only copy on the deck and it's had a lot of tea.",
  ] },
  { tags: ['middling', 'morning'], lines: [
    "A shirt's five kays new. Let it out instead and it's a tenth of that and an hour of chat.",
    ['Have some Nine, you look peaky.', "I'm not peaky, I'm from the Shift Rows."],
    "An hour in the Noon Room after a night shift and I'm a person again. Then home to a dark room. It's back to front and it works.",
  ] },
  { tags: ['middling', 'midday'], lines: [
    ["She's fourteen on the ninth. Fitting's the week after. She says she'll read through it.", 'They all say that. Then they read through it.'],
    "Sit still, it's only a bone check. You can wriggle at home.",
  ] },
  { tags: ['middling', 'midday', 'kids'], lines: [
    ['Spin sinks, anti floats, axis flies true.', 'Miss, Grandad says he floats.'],
    "I throw anti. Anti floats. I'm small, so I float as well.",
  ] },
  { tags: ['middling', 'evening'], lines: [
    'We bid for one plot a year, for her birthday, and she spends it lying down with her eyes shut.',
    'Choir tonight. We are not good. We are loud, which in this air is nearly the same.',
  ] },
  { tags: ['middling', 'night'], lines: [
    "Five to one and six of us at the laundry door already. Every week. It's a sale for socks.",
  ] },

  // ---- the Dims
  { tags: ['dims'], lines: [
    "Came off the list when I was twenty-three. Nobody bid. I've been grateful to nobody ever since.",
    "We'll go up when the boys are grown. That's what my mother said, and here's me, and here's the boys.",
    "It's not dim. It's what light is, if you aren't showing off.",
    'Who had the ladder. Somebody had the ladder.',
    "My nan says the High decks are for people who like being looked at. She's never been. She's ninety-one.",
    "Don't drop it on the stair. You know where it goes.",
  ] },
  { tags: ['dims', 'morning'], lines: [
    'Bone check for the little one. The nurse says Low-deck children grow straight. He grows sideways.',
    "Two places at the nursery from the new month. I've asked for both. I've only one child, but I like to be ready.",
  ] },
  { tags: ['dims', 'midday'], lines: [
    "Put a coat in the Take crate and took out a better coat. Don't tell the corner.",
    "Swapped a kettle for a lamp at the Even Room. He thinks he won. I think I won. That's an even swap.",
  ] },
  { tags: ['dims', 'evening'], lines: [
    'Ends lost to the floor. Put it down. The floor had a good night.',
  ] },
  { tags: ['dims', 'evening', 'elders'], lines: [
    "Two hundred lux and the Hollow at three kays. I've had a good life on it.",
  ] },
  { tags: ['dims', 'evening', 'kids'], lines: [
    'Anti. It went anti. Everything goes anti, Nan says, except Grandad.',
    'My turn with the basket. A hand anti. A hand. Not a foot.',
  ] },
  { tags: ['dims', 'night'], lines: [
    ['Turn your lamp down, the court voted.', 'It is down.'],
    ["That's not down. That's a lamp.", "And that's not a vote, that's a statement."],
  ] },

  // ---- the Gilt
  { tags: ['gilt'], lines: [
    "I bought it at sixty-one and I'll be carried out of it at a hundred and twenty, and that's a good use of a life.",
    'At point five nine g my hip is twenty years younger. The rest of me has been told.',
    "She's turned her garden off. Four years now. Nobody likes to ask.",
    'Lovely carpet. Never sit on it.',
    "My grandson eats every tomato off the Garden Hall bed. They're everyone's, he says, and so is he.",
    'Tea at three, the dance at half past, and nobody mentions the Allotment Question till the cake.',
  ] },
  { tags: ['gilt', 'morning'], lines: [
    'Another sofa going up the Rise. Twenty-two relatives, and four of them carrying it.',
  ] },
  { tags: ['gilt', 'midday'], lines: [
    'Two tomatoes, please. One for eating and one for having.',
    "Fourteen for last noon by the lake. Somebody's in love, or showing off. Usually both.",
  ] },
  { tags: ['gilt', 'midday', 'elders'], lines: [
    'My knees are sixty and the rest of me is ninety-two. Up here they get on.',
    "The tomatoes are everyone's. I've counted. Mine is the fourth from the left.",
    'At half a g he lifted me over his head. At a hundred and one. I told him not to show off, and he did it again.',
  ] },
  { tags: ['gilt', 'evening'], lines: [
    ['Lovely sofa.', 'New, I suppose.'],
    "Say it's lovely. It's what you say.",
    "Nineteen eighty a bottle. I'll wait for my cousin from Sorrel. She brings two and drinks one.",
  ] },
  { tags: ['gilt', 'evening', 'elders'], lines: [
    "She's turned her garden off. Four years. I asked her once. She said 'Three kays' and shut the door.",
  ] },

  // ---- the Lot Streets
  { tags: ['lots'], lines: [
    'Thirty-one years a clerk. I have never bought an hour of the Hollow and I have sold about a million.',
    "Going at twelve. Going. Gone, to the lady with the hat. That's how you do it: the breath before gone.",
    "Home at six past the bakers, chalk on my cuffs. The baker thinks I'm a teacher. I let her.",
    'She called four hundred lots without a sip. They stood up for her at the end.',
    "If one more Sorreler asks me what I'd buy I'll tell them. A night's sleep.",
    "Day off, so I'm up at noon, so I'm in the noon, so everyone's pleased for me.",
  ] },
  { tags: ['lots', 'morning'], lines: [
    "Home at six, tea at the Second Call, bed by seven. The noon's on, and I've a good blind.",
  ] },
  { tags: ['lots', 'evening'], lines: [
    "Don't wave. Last time my cousin waved at a friend and we had a back room on deck 214 for a year.",
    "Felt on the doors so the count doesn't carry. It carries. Everything carries in this air.",
  ] },
  { tags: ['lots', 'evening', 'elders'], lines: [
    "Thirty-eight years calling the Ring Seven hall. Now it's chairs and back rooms. Chairs don't argue.",
  ] },
  { tags: ['lots', 'night'], lines: [
    "Gone at nine. She didn't even breathe before it. Some callers rush the gone.",
    'No lots at the table. No prices. No Sorrel. So we talk about the canteen.',
  ] },
  { tags: ['lots', 'night', 'kids'], lines: [
    "When I'm big I'll be a caller. Going, going, gone to Mum.",
  ] },

  // ---- the Shift Rows
  { tags: ['shift'], lines: [
    "I fit the sunline. I've never stood in the noon. I've seen it from a foot away, switched off.",
    "First train's at five. I'll sleep at six and wake at two, and the corridor will be quiet, because they're good to us here.",
    "Sign it or don't, but don't tell me about your Hollow plot while I'm eating breakfast at noon.",
    "Gate checked a pot of somebody's seeds for an hour. Tomatoes. I'd have let her keep them.",
    "Her broth's sweet, the counter's. Sorrel's is peppery. I've had both. Ours is better and I'll not argue it.",
    "Day off Thursday. I'm buying a dusk plot and lying on it with my eyes shut.",
  ] },
  { tags: ['shift', 'morning'], lines: [
    "First train at five. If I miss it the Gate gets Tansy's strawberries without me, and it'll cope.",
    'Sign it, don’t sign it, but pass the salt.',
    'White lights on our quay. Sorrel’s are amber. You can tell which one you’re falling at.',
  ] },
  { tags: ['shift', 'evening'], lines: [
    "Green. It's gin. I knew it was gin. I just like the green.",
    'Three nights on the spar and my hands are colder than the jacket.',
  ] },
  { tags: ['shift', 'night'], lines: [
    ["Night table's jook is better than the day table's.", "It's the same pot."],
    'Three in the morning and these are the freshest noodles in the drum. Nobody upstairs knows.',
    "The noon comes on while I'm asleep and goes off while I'm working. I'm told it's lovely. I've read about it.",
  ] },
  { tags: ['shift', 'midday'], lines: [
    'Lamps low on this corridor till four. Boots off at the bend. Somebody behind every door is asleep.',
    'Breakfast at noon. Bed at two. I see the noon through a blind, and the blind is very good.',
  ] },

  // ---- the Rota blocks
  { tags: ['rota'], lines: [
    "We bid as one, and then we share it out like grown-ups. The auction can't stand it.",
    'The court sat three hours on the kettle. We are a very democratic kettle.',
    'My mother came from Sorrel. She says this is Sorrel with paperwork.',
    "Thirty-four in a hundred. It's not nothing. It's a third of a drum.",
    "The flat goes to Ilse, she's oldest. I'll get it when she's gone up the rest of the way. That's fair.",
    "Choir's flat. The whole court was flat. We were flat together.",
  ] },
  { tags: ['rota', 'morning', 'elders'], lines: [
    "Dawn plot again. I'll go. I'll complain, but I'll go.",
  ] },
  { tags: ['rota', 'midday'], lines: [
    "Turn Room tonight. Whose turn to wash. Mine. Again. The rota has a sense of humour.",
  ] },
  { tags: ['rota', 'evening'], lines: [
    "The court votes the lamps down at eight. I vote them up. Six years now. It's how we say hello.",
    'From the bar where we were last all together. Which was the first bar.',
    "Allot by age and I'd have a High flat at ninety. Auction and I'd have it never. The stairs are the same either way.",
    "Oldest first. I'm second oldest. I've been second oldest for eleven years. She's very well.",
  ] },

  // ---- any block's Common
  { tags: ['city-hall', 'lovage-common'], lines: [
    'Free table at eight, one and six. The Friday dish is the rents’. Sit anywhere.',
    'Everything here is lidded, and so is the keeper before her tea.',
    'Nobody under thirty eats here by choice. Look at them all, not eating here by choice.',
    'Mill lager’s free. Gin’s at the cellar, and it isn’t.',
  ] },
  { tags: ['city-hall', 'lovage-common', 'evening'], lines: [
    ['In my day the Friday slice was this thick.', "It's this thick now."],
    "Somebody's birthday at the far table. A cucumber each. Sing, everybody, it's free.",
  ] },
  { tags: ['city-hall', 'lovage-common', 'midday', 'kids'], lines: [
    "Mock tomatoes. They're starch. The real ones are in the glass case, being looked at.",
  ] },

  // ---- lift lobbies and stairs, anywhere
  { tags: ['city-lobby'], lines: [
    'The cab leans going up. I lean with it. My son says I’m helping.',
    'Down by cab, up by the stair. For the knees, the clinic says. For the plates, I say: I like reading the weight.',
  ] },

  // ---- the station ring
  { tags: ['station'], lines: [
    "Peppery's better. Sorry. I'm from Sorrel; I'm allowed one opinion a glide.",
    'Two bottles each, duty free, and the Gate says "lovely" about the spoon of starter. Every time.',
    'Read the Rents Board. Point three of a kay each, in and out. Brighter for it, it says.',
    "Had back 0.30 in light. Would have liked it in sleep. Somebody chalked that on the pier and nobody's wiped it.",
    ['Sweet broth?', 'Sweet. Sorrel’s is peppery. Chervil’s comes with a sprig. Ours is best.'],
    'Guest Rooms are up by the Ring Two lifts, past the Crock. Do not stop at the Crock. Stop at the Crock.',
  ] },
  { tags: ['station', 'morning'], lines: [
    'A spoon of starter from Spelt. Registered. Lovely. We say lovely at the Gate; it’s the one word that doesn’t start an argument.',
    'The board turns at six. Everybody stops to watch the figures go round, and nobody admits it.',
  ] },

  // ---- the Hollow
  { tags: ['hollow'], lines: [
    'Look up. No, up. That’s people. They’re lying down looking at us lying down.',
    'Off by the hour or the clerk fetches you, kindly. He is very kind. He is very punctual.',
    'Walk free, sit by the plot. The grass is somebody’s this hour.',
  ] },
  { tags: ['hollow', 'midday', 'kids'], lines: [
    ["It's too bright.", "It's always too bright, love. That's what we paid for."],
  ] },
  { tags: ['hollow', 'morning'], lines: [
    'Three kays for a dawn. The whole Hollow coming up gold, and a bit of grass that’s mine till eight.',
  ] },

  // ---- the landmarks (for the builders after: these region ids are fixed in KEYS.md)
  { tags: ['lovage-rise', 'morning', 'elders'], lines: [
    "One deck a minute. I count the plates. I'm a little lighter on each, and so's my shopping.",
  ] },
  { tags: ['lovage-noon', 'evening'], lines: [
    "Clap when the apple's cut. That's the star. Most of us won't see another.",
  ] },
  { tags: ['lovage-clearing', 'night'], lines: [
    'No lots at the table. No prices. No Sorrel. So we talk about the canteen.',
  ] },

  // ---- the three days
  { tags: ['city', 'day1'], lines: [
    'The Longer Night petition is at one million six hundred thousand. It needs two million by Thursday noon.',
    'Lemon draw on Farthing Walk tonight. They have a tree. Everyone loves them. It is very annoying.',
  ] },
  { tags: ['city', 'day2'], lines: [
    'Six weddings on the Third tonight. Rail seven is a clerk’s daughter, and the groom’s side brought the sofa.',
    'Choir night in the Rota courts. Somebody warn the Gilt.',
  ] },
  { tags: ['city', 'day3'], lines: [
    'They read the petition count at the foot of the Rise at noon. Bring a chair; the clerk reads every digit.',
    'Boules on Farthing Walk at seven. The Walk against the Rise foot. The Rise foot throws spin.',
  ] },
];

