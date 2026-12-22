// Borage's overheard talk (shape as in ARCHITECTURE.md "Content data"), from content/drums/borage.md sections 3 and 10, and more in its voice.
// Tags (src/sim/people.js chatterFor): morning, midday, evening, night, day1..day3, kids, elders and any are ANDed; every other tag is
// ORed. A region's lines carry only its id (and time and age); place lines carry place ids (city-court, borage-fair and the rest).
export const CHATTER = [
  // ---- lantern quarters: the fair lives here, and so does the washing
  { tags: ['lantern'], lines: [
    ['Two thousand through the gate. Sixty-one asked about the noise.', 'Sixty-two. I asked.'],
    'I grew up over the shies. I can tell you which way a ball went with my eyes shut.',
    'Spin sinks, anti floats. Put the low shelf on the spinward stall, Tobin.',
    "She's not crying, she's eleven and she's been on it nine times.",
    "Last ride's at quarter to one, and then it's my bed, and then it's the washing.",
    "No fair tonight. I'll miss the organ. I'll also sleep.",
    'We drew a flat over the fair court. We say we sleep through it. Mostly we do.',
    'Stall 6 is up at the Sale again. Whoever gets it gets the pan, and Mrs Danjuma, who comes with the pan.',
  ] },
  { tags: ['lantern', 'morning'], lines: [
    ["Who's got the lanterns back?", 'Under the bed. All six.'],
    "The ride's under its cover till three. Till then it's a court, and the children own it.",
  ] },
  { tags: ['lantern', 'morning', 'kids'], lines: [
    ['Can I wear the rose hat to school?', 'Rose is for fair nights. School is for whatever is clean.'],
  ] },
  { tags: ['lantern', 'midday'], lines: [
    ['Seven years old, this light.', "The soup's from this morning, Gran."],
    "Clinic's moved the children to Wednesday. In festival week that's a fair night. Nobody asked the fair.",
  ] },
  { tags: ['lantern', 'midday', 'elders'], lines: [
    'Forty years lending lanterns. Two came back damp and one came back with a new skin nobody would own up to.',
  ] },
  { tags: ['lantern', 'evening'], lines: [
    "Gate at six. I'll take the clicker, you take the questions about the noise.",
    "Choir's in the fair hall on Wednesday, because it's the only room with felt. It smells of brittle. We sing anyway.",
  ] },
  { tags: ['lantern', 'evening', 'kids'], lines: [
    ['Is it a fair night?', "It's always a fair night somewhere."],
    'If I get lost I stand still in my rose hat and somebody finds me. Gran says.',
  ] },
  { tags: ['lantern', 'evening', 'elders'], lines: [
    'Toy library had the spinning top back today. Sixty-second mend. It still wobbles. So do I.',
  ] },
  { tags: ['lantern', 'night'], lines: [
    "Quarter to one. Shoes back in pairs, and there's always somebody one shoe short.",
    'The organ stops and you can hear the jets in the next court. Then the stair. Then nothing.',
  ] },
  { tags: ['lantern', 'night', 'elders'], lines: [
    ["They've strung it spinward again. It looks bent.", "It looks straight. That's why it's bent."],
  ] },

  // ---- arrivals: the receiving trades round the Quaysides
  { tags: ['arrivals'], lines: [
    'Seven years, that soup\'s light. My mother had it at my age. Same light, different pot.',
    ["It says 'a handful'. Whose hand.", 'Theirs. Seven years ago.'],
    "Day six on the yeast. It smells right. Smell's not a reading.",
    'Thirty guests tonight, and every one of them wants the soup.',
    "Fairs are for the floor up there. Down here it's work.",
    "Their units are in somebody's thumbs. I've written to ask whose.",
  ] },
  { tags: ['arrivals', 'morning'], lines: [
    ['Day six. It smells like feet.', 'The file says it should smell like feet.'],
    'Files are read at five. By seven the crocks are labelled and the readers are in bed.',
    "TODAY IN goes on the slate at six. By nine somebody's rubbed out a word and put a better one.",
  ] },
  { tags: ['arrivals', 'morning', 'kids'], lines: [
    "I can read a card now. Light left seventeen minutes. That's less than my bath.",
  ] },
  { tags: ['arrivals', 'midday'], lines: [
    "Two arrivals today and one hatch is stuck. We're serving both through the other and saying sorry in turns.",
  ] },
  { tags: ['arrivals', 'midday', 'elders'], lines: [
    "My grandmother's answer came in last week. She'd have hated it. I loved it.",
    "I grew that cheese back from the file. Nine years of light, six days in the vat. I still don't like cheese.",
  ] },
  { tags: ['arrivals', 'midday', 'kids'], lines: [
    ["What's a millilitre?", 'Less than their spoon. Write it down.'],
  ] },
  { tags: ['arrivals', 'evening'], lines: [
    ['Two arrivals today and I missed both.', "There's always tomorrow's. That's the point of light."],
    "Tomorrow's arrival is in the crock, the crock's in the cold room, and the cook's in bed. All correct.",
    "Thirty guests at the inn tonight, and one of them brought a recipe on a napkin. We'll read it at five.",
  ] },
  { tags: ['arrivals', 'night'], lines: [
    ['Eleven hours old.', 'The light or the noodles?'],
    'The board says eleven hours. My feet say fourteen.',
  ] },
  { tags: ['arrivals', 'night', 'elders'], lines: [
    'Readers used to do it by hand. Now we do it by hand with a better lamp.',
  ] },

  // ---- the Gantries: the makers, who see it from behind
  { tags: ['gantry'], lines: [
    'Forty years on crowns. Been on one once. It was mine. It leaned.',
    'Run it empty first. Then run it with bags. Then let the children have it.',
    "Twenty-three failed. One of them's mine. I'll argue it.",
    "My lad goes to the fair every Friday. I make the lantern he holds. He doesn't know.",
    ['Noon whistle.', "There's no whistle. There's me."],
    "A fair's a lot of work you see from the wrong side.",
  ] },
  { tags: ['gantry', 'morning'], lines: [
    ["Who's on crown 4?", 'Ottar. The bag.'],
    "Seven o'clock start. Ten to for the tea. Twenty to for the argument about the tea.",
  ] },
  { tags: ['gantry', 'morning', 'elders'], lines: [
    'Hand clinic Monday. I took both hands. They looked at one.',
  ] },
  { tags: ['gantry', 'midday'], lines: [
    ["Rose is done. Blue's still soaking.", "Blue's always still soaking."],
    "Lunch counter's got the arrival. It's a soup. Don't say Lanternfold.",
    'Eighteen hundred lanterns on the wall this week, and every one of them wants looking at.',
  ] },
  { tags: ['gantry', 'midday', 'kids'], lines: [
    ['Why does the trough sit off to the side?', 'Because the jet comes down twenty centimetres spinward. Watch.'],
  ] },
  { tags: ['gantry', 'evening'], lines: [
    ["Fourteen thousand skins this year and I haven't seen one lit.", "Go on Friday. I'm on at six."],
    "Choir after the shift. We're like the test wall: most of us light, a few flicker, two argue.",
  ] },
  { tags: ['gantry', 'evening', 'kids'], lines: [
    "Dad brought home a lantern that failed. It flickers when you look at it. It's mine now.",
  ] },
  { tags: ['gantry', 'evening', 'elders'], lines: [
    "She stitched skins for forty years. Her card in the kept room is in rose. She'd have dyed it herself.",
  ] },
  { tags: ['gantry', 'night'], lines: [
    "Bed at nine, up at six. The fair's somebody else's evening.",
    "Bench vice on the step, test chain on the hook, a crate by the door. That's not mess. That's Thursday.",
  ] },
  { tags: ['gantry', 'night', 'elders'], lines: [
    ['Shift tomorrow?', 'Six. Same as always. Same as you.'],
  ] },

  // ---- the Evens: against the fair, politely and in writing
  { tags: ['evens'], lines: [
    "Forty-one. Up one. We're patient. We're also right.",
    'My grandson rode the swing nine times. I paid for three of them. I am not a monster.',
    "Ten thousand lux and a bed of chard. That's spectacle, if you ask me.",
    "Nobody asks. That's the trouble with being sensible.",
    "I'm tired of hearing about the fair. I'd like to hear about the chard.",
    'She waters at six, and so does everybody, and then we all talk about the vote.',
  ] },
  { tags: ['evens', 'morning'], lines: [
    ['Lovely and even out today.', "It's even every day. That's what we pay for."],
    'Seedlings on the step, can on the rail, card in the door. Courts. Same card as last year.',
  ] },
  { tags: ['evens', 'morning', 'kids'], lines: [
    'We had the light lesson on the court. Teacher wore a hat. It was very bright and very even.',
  ] },
  { tags: ['evens', 'morning', 'elders'], lines: [
    "Medium on my knees again. It's inert. So am I, before tea.",
  ] },
  { tags: ['evens', 'midday'], lines: [
    'A third of the Return, every week, every flat. And the chard to show for it.',
    "Mender's doing trouser knees at half price this week. Everybody kneels in the Evens.",
  ] },
  { tags: ['evens', 'midday', 'kids'], lines: [
    ["Two leaves. I've got three.", "Put one back. It's chard. Nobody counts chard."],
  ] },
  { tags: ['evens', 'midday', 'elders'], lines: [
    "I taught forty years of children the light sum. Two of them vote with me now. I'm working on the rest.",
  ] },
  { tags: ['evens', 'evening'], lines: [
    'She wanted her plate under the light. Not a lantern. The light.',
    'Society on Thursday. Item three, whether the cake is too much. It is never too much.',
  ] },
  { tags: ['evens', 'evening', 'elders'], lines: [
    ['Forty-one.', 'Up one.'],
  ] },
  { tags: ['evens', 'night'], lines: [
    "Lamps down, court dark, everybody in. It's very restful, being right.",
  ] },
  { tags: ['evens', 'night', 'elders'], lines: [
    "My husband voted for the noon every Booking Day for fifty years. We had a lovely marriage. We didn't discuss it.",
  ] },

  // ---- weekday quarters: plainly ordinary, a fair is for birthdays
  { tags: ['weekday'], lines: [
    ['Fair tonight?', "Is it Friday? It's Tuesday. Then no."],
    'I went once for my birthday. I was sick on the swing. I was forty.',
    "Have you eaten? There's the arrival, and it's soup, and it's fine.",
    ["Return's up a hundredth this week.", "That'll be the blue hours. That'll be somebody's."],
    "Her table's four aunts and a cousin. She's the best-aunted child on the deck.",
    "Washing at one, bed at eleven, up at seven. That's the fair I go to.",
  ] },
  { tags: ['weekday', 'morning'], lines: [
    ['Whose is the rose hat?', "Everyone's. That's the trouble with rose hats."],
    ["The Return's under the door.", "Leave it there. It's nice to find it twice."],
    'Prams under covers and shoes in pairs. A shoe on its own has gone to a fair.',
  ] },
  { tags: ['weekday', 'morning', 'kids'], lines: [
    "School, then the toy library, then Aunt Vida's. I'm very busy for seven.",
  ] },
  { tags: ['weekday', 'morning', 'elders'], lines: [
    ['Knee again?', "Knee always. I walk anti now. It's a twentieth lighter."],
  ] },
  { tags: ['weekday', 'midday'], lines: [
    "Laundry's full till two. Somebody's washing a pram cover, and so is everybody.",
  ] },
  { tags: ['weekday', 'midday', 'kids'], lines: [
    ['Miss, why does every jet lean?', "Because the floor's going round underneath it. Spell 'spinward'."],
  ] },
  { tags: ['weekday', 'midday', 'elders'], lines: [
    ['Two point one seven.', "Same as last week. That's the joy of it."],
    "I let my front room to a cab engineer. He's quiet and he mends the kettle.",
  ] },
  { tags: ['weekday', 'evening'], lines: [
    ["Arrival's sour again.", "It's Selkie week. Everything's sour."],
    ['Did you bid?', 'Did I bid. I posted it at eleven fifty-nine like a proper person.'],
    "Choir again. Nineteen sopranos and the bass, if he's off shift.",
  ] },
  { tags: ['weekday', 'evening', 'kids'], lines: [
    "It's Ife's birthday on Saturday. She said bring nothing. She meant bring something.",
  ] },
  { tags: ['weekday', 'night'], lines: [
    ['Back by one or the lender comes round.', "The lender's my aunt."],
    "Washing's on the terrace and the lamps go at eleven. That's a day.",
  ] },
  { tags: ['weekday', 'night', 'elders'], lines: [
    "The toy library's top has been lent fourteen hundred times. I borrowed it first. Don't tell them.",
  ] },

  // ---- early quarters: the other side of the day
  { tags: ['early'], lines: [
    ['What time is it?', 'Half seven. In the morning or the other one.'],
    "I've never seen the fair lit. I've seen it swept.",
    "Ten o'clock music is fine if you're up at ten. I'm up at four.",
    "Breakfast's at half four and it's the best meal in Borage, because nobody else is at it.",
    "The fountains at six in the morning, nobody there, eight-metre jets all leaning. It's ours, that.",
    ['Bed.', "It's quarter to nine. Exactly."],
  ] },
  { tags: ['early', 'morning'], lines: [
    'Quiet. Half of us are asleep.',
    "I come before shift. She'd be up, too.",
    "Baker opens at four. The bread's warm at ten past. Don't knock at ten to. He knows you're there.",
  ] },
  { tags: ['early', 'morning', 'kids'], lines: [
    "School's half seven to half one. Then it's evening. Then it's bed. Then it's school.",
  ] },
  { tags: ['early', 'morning', 'elders'], lines: [
    "Sixty years up at four. I've seen more dawns than anyone on this deck, and every one of them was received.",
  ] },
  { tags: ['early', 'midday'], lines: [
    'Lunch at eleven, which is supper. Then the long afternoon, which is the evening.',
    'Morning hours at the Sale went for eight hundredths again. We had them. We nearly always have them.',
  ] },
  { tags: ['early', 'evening'], lines: [
    'SLEEPING peg on the handle. If you knock, it had better be the clinic.',
  ] },
  { tags: ['early', 'evening', 'kids'], lines: [
    "It's light on the floor till eight and I'm in bed at seven. Nobody else in Borage goes to bed at seven.",
  ] },
  { tags: ['early', 'evening', 'elders'], lines: [
    ['Lamps down at eight.', 'Bliss.'],
  ] },
  { tags: ['early', 'night'], lines: [
    ['Was that the organ?', "Lanternfold. Four decks down and twelve rings off. It's your ears."],
    'Trays out at the doors, porridge on the loop, everybody asleep. Good.',
  ] },
  { tags: ['early', 'night', 'elders'], lines: [
    'Felt on the ceiling, felt on the floor, felt in my ears. Lovely.',
  ] },

  // ---- lease quarters: bought their seats, bored of fairs, fond of fountains
  { tags: ['lease'], lines: [
    "Eleven thousand fair nights, roughly. I'll go to the fountains.",
    "The lease runs out when I'm a hundred and eight. I've bid for the next one anyway.",
    "Three point four for a seat. My mother paid one point nine. Light's dearer, they say.",
    "It's not dearer. We're more of us.",
    "I don't bid. I take the Return and I let my grandson's rooms. Thirty-one hundredths a day, for doing nothing.",
    'At half a g I can still lift my wife. She asks me not to.',
  ] },
  { tags: ['lease', 'morning'], lines: [
    'Return slip went to 314 again. Mrs Coelho has it, and the kettle on.',
  ] },
  { tags: ['lease', 'morning', 'elders'], lines: [
    ['Three years left on the lease.', "Then what? Then I'll bid again. I'll be a hundred and eleven. I'll be very persuasive."],
    "The lift's slow. I'm slow. We get on.",
  ] },
  { tags: ['lease', 'midday'], lines: [
    "Small plates from two till six. You can make an afternoon of the arrival if you're patient. We're very patient.",
  ] },
  { tags: ['lease', 'midday', 'kids'], lines: [
    "Gran's lease ends when she's a hundred and eight. I'll be twenty. I'm going to help her bid.",
  ] },
  { tags: ['lease', 'midday', 'elders'], lines: [
    "Tea at two, the arrival at four, and then the fair for the young ones. I'll watch from the terrace.",
    "It came home after the year. It's on the shelf by the door, where he'd leave his shoes.",
    'At half a g my hem floats. The tailor sews weights in. I feel very grand.',
  ] },
  { tags: ['lease', 'evening'], lines: [
    ["You can see the Great Fountain's lights from the terrace if you squint.", "I've squinted for thirty years."],
    "Seat ticket in the hat band so I don't lose it. I'll lose the hat.",
  ] },
  { tags: ['lease', 'evening', 'elders'], lines: [
    "My partner lifted me at the tea dance. He's a hundred and two. He asked first.",
  ] },
  { tags: ['lease', 'night'], lines: [
    "There's a bright garden under 343's door again. Lovely for them. I've a lamp and a book.",
  ] },
  { tags: ['lease', 'night', 'elders'], lines: [
    'Forty years I posted my bid at eleven fifty-nine. This year it was eleven fifty-eight. I\'m slowing down.',
  ] },

  // ---- the station ring: arrivals of every kind, people too
  { tags: ['station'], lines: [
    'Broth and a rice ball, then the desk. Keep the card. Everybody keeps the first one.',
    'Sour dumplings, seventeen minutes of light. The glide from Yarrow took two minutes twenty, so the dumplings win.',
    'Watch the board. PEOPLE up one. Wait. Down one. That\'s Borage, every twenty seconds or so.',
    'Four hundred and two thousand guests tonight. Half of them want Lightfall and the other half want a bed.',
    ['Counter broth?', 'Twenty-three years of light, and it still goes cold in a minute.'],
    'Selkie week. Guests get an hour on the floor free. Take it in the morning if you like the place to yourself.',
    "The Return's two point one seven on the board. It changes on Monday and not before.",
    'Lightfall is up the stair. Most of us go once a year and say we go more.',
    'Our quay lights are blue. Nobody chose it in my lifetime. Nobody would change it either.',
  ] },
  { tags: ['station', 'morning'], lines: [
    'Files came in all night. The receiving watch reads them at five, and the board turns by six.',
  ] },
  { tags: ['station', 'night'], lines: [
    'Last glide to Yarrow. Lantern back to the desk, please. The lender is the desk.',
  ] },
  { tags: ['station', 'kids'], lines: [
    'Does the board know how many people there are? It just changed. It does.',
  ] },

  // ---- the Hollow floor: hours sold at the Sale, the lamp-night free
  { tags: ['hollow'], lines: [
    'Ribbon on, it\'s our hour. Ribbon off, sit nicely and nobody minds.',
    "Every hour from six till one is somebody's. After one it's everybody's.",
    'Stand spinward to get wet. Stand anti to watch the people who stood spinward.',
    'The warden checked my ribbon. He smiled. He checks about one in fifty.',
    "Block 9-31 bought this square till two. They're having a picnic and they've asked us to it.",
  ] },
  { tags: ['hollow', 'morning', 'elders'], lines: [
    "We come at six with a flask, the Early lot, and we're home for lunch at eleven.",
  ] },
  { tags: ['hollow', 'midday'], lines: [
    'Choir in the groves again. Same bar. They\'ll get past it by Sunday.',
  ] },
  { tags: ['hollow', 'midday', 'kids'], lines: [
    'Ball goes along the axis. Across, it lands wrong. Everybody knows that.',
    "I got wet on one side. Mum says that's how you learn spinward.",
  ] },
  { tags: ['hollow', 'evening'], lines: [
    'Blue hour is Sundays. The rest of the week it\'s an hour, and it\'s blue enough.',
  ] },
  { tags: ['hollow', 'night'], lines: [
    "One o'clock. The floor's free, the squares are dark, and the quay lamps go up and over.",
    'Lamp-night, free, and nobody here but us and the fountain crew in waders.',
  ] },
  { tags: ['hollow', 'day3'], lines: [
    'Festival hours today. Every square sold, and the Seat Stair half full by four.',
  ] },

  // ---- the city's courts
  { tags: ['city-court'], lines: [
    'Block court ran nine minutes. Three matters, and one of them was bench 4 and the jets again.',
  ] },
  { tags: ['city-court', 'morning'], lines: [
    'Washing on the terrace by eight, or the good rail goes.',
  ] },
  { tags: ['city-court', 'morning', 'kids'], lines: [
    ['Race you anti.', "Not fair, anti's lighter."],
  ] },
  { tags: ['city-court', 'midday'], lines: [
    ["There's a guest about.", 'Give them the broth and the bench.'],
  ] },
  { tags: ['city-court', 'evening'], lines: [
    ['You going up for the show?', "Seats went for three point four. I'll watch the far bank from the court. It's free and it's upside down."],
  ] },
  { tags: ['city-court', 'evening', 'kids'], lines: [
    ['Spinball after tea?', 'Along the axis. Last time it went in the jets.'],
  ] },
  { tags: ['city-court', 'evening', 'elders'], lines: [
    ["League's out. Gleamhurst third.", "Third's respectable. Third's what you say when you lost."],
  ] },
  { tags: ['city-court', 'night'], lines: [
    ["One o'clock. Lamps.", 'Home, then.'],
  ] },
  { tags: ['city-court', 'night', 'elders'], lines: [
    'Court lamps at nine-tenths and I can still read by them. I read slowly.',
  ] },

  // ---- streets and avenues
  { tags: ['city-street', 'city-avenue'], lines: [
    'On an avenue the jets lean, and on a street a ball flies true. That\'s how you tell, if you\'re lost.',
  ] },
  { tags: ['city-street', 'city-avenue', 'morning'], lines: [
    ["That's my grandmother's starter. They grew it back from her file.", 'Does it taste the same? It tastes like she said it did.'],
    'Return slip under the door, cardigan on, out. Monday.',
  ] },
  { tags: ['city-street', 'city-avenue', 'evening'], lines: [
    'Lamps fade at eleven. The fair courts keep theirs till one. You can tell where you are by what\'s still lit.',
  ] },
  { tags: ['city-street', 'city-avenue', 'evening', 'kids'], lines: [
    ['The clinic gives stickers.', 'Only if you don\'t cry. I cried and got two.'],
  ] },
  { tags: ['city-street', 'city-avenue', 'evening', 'elders'], lines: [
    'Rose lantern on a door is a birthday. Pale is a naming. No lantern at all, and somebody has come home.',
  ] },

  // ---- shops
  { tags: ['city-shop'], lines: [
    'Two elbows mended and a hem let down. Fifteen hundredths. Come on Thursday.',
    'Baker\'s starter is ninety-six years old and registered. The bread is from this morning.',
  ] },
  { tags: ['city-shop', 'midday'], lines: [
    ['Can I get it in blue?', 'Bring the old one. Everything comes in blue eventually.'],
  ] },

  // ---- rooms: laundries, clinics, schools, nurseries, flats
  { tags: ['city-room'], lines: [
    'Round doors are for washing, not for children. I said it kindly. Third time.',
    'Thirty-one children and thirty-one coat pegs. First time ever, the nurse says.',
  ] },
  { tags: ['city-room', 'morning', 'kids'], lines: [
    'We did the Return sum. Point three one a day, times seven. I got it first go.',
  ] },
  { tags: ['city-room', 'city-special', 'morning', 'kids'], lines: [
    ['What did you get for the jet sum?', 'Two point two metres spinward. Me too. Everybody gets two point two.'],
  ] },
  { tags: ['city-room', 'midday'], lines: [
    ['Name day?', 'Saturday. Twelve pale lanterns, lent.'],
    'Fitting\'s in her birthday week. Cake from the tasting hall after. She\'s asked for two.',
  ] },
  { tags: ['city-room', 'evening'], lines: [
    ['Choir tonight?', "We're not very good. That's never stopped you."],
    "One pink shirt in the whole laundry this year. It was the shirt's fault.",
  ] },
  { tags: ['city-room', 'night'], lines: [
    ['Who changes the weeks on her card?', 'Her dad. Sundays.'],
    'Lantern hook over the table. First thing anyone does in a new flat is look up at it.',
  ] },

  // ---- stairs and lobbies
  { tags: ['city-lobby'], lines: [
    "Twenty-two flights, and a lantern hook on every landing. Nobody's ever hung a thing on one.",
    'Walk on the left going up. Run anti if you must.',
  ] },
  { tags: ['city-lobby', 'midday'], lines: [
    ["Which way's the station?", "Down, then Ring Two. Which way's down? You're new."],
  ] },
  { tags: ['city-lobby', 'night'], lines: [
    'Quiet on the stair. Footsteps carry in this air.',
  ] },
  { tags: ['city-lobby', 'night', 'elders'], lines: [
    ["Steady. It's a long stair at ninety.", "I'm ninety-four. Steadier, then."],
  ] },

  // ---- tasting halls: the arrival, the card, the lids
  { tags: ['city-hall', 'borage-tasting'], lines: [
    'Lids on till you sit. In this air it goes cold in a minute.',
    "Today's arrival is from Selkie, going by. Seventeen minutes of light. The fold's from this morning.",
  ] },
  { tags: ['city-hall', 'borage-tasting', 'midday', 'kids'], lines: [
    ['Why is the card on the lid?', "So you know where your dinner's been."],
    "Card says nine hours. I've been at school longer than that.",
  ] },
  { tags: ['city-hall', 'borage-tasting', 'midday', 'elders'], lines: [
    "I keep every card. Two thousand and some. My daughter says it's a lot of paper. It's a lot of dinners.",
  ] },
  { tags: ['city-hall', 'borage-tasting', 'evening'], lines: [
    'Rounds of ten so everybody can see the card. And so everybody can see who took two.',
  ] },
  { tags: ['city-hall', 'borage-tasting', 'evening', 'elders'], lines: [
    ['Read me the card.', "'Light left nine years ago.' I was eighty-one. Go on."],
  ] },

  // ---- anywhere in the city
  { tags: ['city'], lines: [
    'Return slips on Monday, bids by eleven fifty-nine, washing on Tuesday. The rest is the arrival.',
    'Everybody gets it back. The bidding is only the order things happen in.',
    "It's rude to ask what somebody bid. It's ruder to tell them.",
  ] },
  { tags: ['city', 'day1'], lines: [
    'Friday. The block fair halls open tonight. Ours has a swing for the under-twelves and a gate for everyone.',
  ] },
  { tags: ['city', 'day2'], lines: [
    "Lanternfold's court sits tonight about the organ. One cousin's saying ten. The other's saying no.",
  ] },
  { tags: ['city', 'day3'], lines: [
    'Sunday. Festival hours on the floor, and the Return up a hundredth on Monday for it.',
  ] },

  // ---- the block lots (their builders zone them with these ids)
  { tags: ['borage-keptroom'], lines: [
    "I read her plate to the baby. It's a long name. He'll grow into it.",
    ["Who's in booth 2?", 'Mrs Gerritsen. A recipe, read slowly, and a laugh at the end.'],
    'The children read the plates out loud. That\'s how they learn the long names. Kalnins. Obradovic. Palmqvist.',
  ] },
  { tags: ['borage-returndesk'], lines: [
    "Slot nineteen, sealed. Don't ask what I bid. Don't tell me what you bid.",
    ['Is mine here?', "Under your neighbour's door, love. Knock."],
    'Lease bids close at noon. The queue starts at eleven fifty-eight and all of it is elders.',
  ] },
  { tags: ['borage-recipedesk'], lines: [
    "My grandmother sent her bun recipe out sixty years ago. The answer's due when I'm ninety. I'll pin it up.",
    ['"We had no onions."', "Again? That's forty-two this year."],
    "Say what it needs. Then say what it needs if they haven't got it. That's the hard bit.",
  ] },
  { tags: ['borage-lightstall'], lines: [
    'Four stools and one dish. If the stools are full, eat standing. Lightfall does.',
    ["Light's eleven hours.", "And the noodle's eleven minutes. Lid off when you've sat."],
  ] },
  { tags: ['borage-culturehouse'], lines: [
    "We registered Gran's starter. Two vials and a genome. She'd have been insulted.",
    'First batch at the counter, five hundredths. They tell you which bit is wrong. It was the salt.',
    'Day five on the vat slate. Smells of bread and wet stone, it says. Correct, says the file.',
  ] },
  { tags: ['borage-rigshop'], lines: [
    'Rose takes the dye in a minute. Blue takes all afternoon. Gold takes all week and a talking to.',
    'Four hundred hooks, three hundred and ninety-two lit, eight failed, two argued. A normal week.',
    "Don't straighten the trough. It's set spinward. It's meant to look wrong.",
  ] },
  { tags: ['borage-fairhall'], lines: [
    'Nursery in the morning, school at noon, fair at six. Same floor. Mind the brittle.',
    ['Through the gate tonight?', 'Four hundred and twelve. Asked about the noise, three.'],
  ] },
  { tags: ['borage-fairhall', 'kids'], lines: [
    'I hit two tins on the anti lane. They float out. You have to aim low.',
  ] },
  { tags: ['borage-lanternroom'], lines: [
    "Twelve pale for a naming, Saturday. Write it in the ledger or it didn't happen.",
    "That one's been lent two thousand times. Hold it by the frame.",
    ['Out tonight?', 'Two hundred and fourteen. In, a hundred and ninety-eight. We wait up.'],
  ] },
  { tags: ['borage-breakfast'], lines: [
    "Tray peg says two trays, no pickle for the small one. That's mine. That's my small one.",
    'Quiet voices. Keel cabs from twenty to five.',
  ] },
  { tags: ['borage-breakfast', 'midday'], lines: [
    'Lunch counter at noon. Same pots, louder people.',
  ] },
  { tags: ['borage-brighthall'], lines: [
    "Two leaves a plate. The chard isn't counted.",
    'The tomatoes are counted. Forty-one this week. One each, and the list is on the wall.',
  ] },
  { tags: ['borage-brighthall', 'kids'], lines: [
    'I picked my own lunch. It was mostly chard.',
  ] },
  { tags: ['borage-phials'], lines: [
    'Engraving takes three days. They check the spelling twice. Brannagh has two n\'s and they still check.',
    'A stand lent for the year, then the loop. That\'s what most of us do, and it\'s what he said.',
  ] },
  { tags: ['borage-shades'], lines: [
    'Re-dyed, a tenth. Mended, five hundredths. New, a whole kay. Nobody buys new.',
    'Every lantern in this block has been three colours. Ours has been four. My sister.',
  ] },
  { tags: ['borage-swingride'], lines: [
    "By day it's a court with a ride asleep in the middle. Children play under the cover. They're not meant to.",
    'Shoes in the box, point one, and the bar comes down. Twenty seconds to get up to speed.',
  ] },
  { tags: ['borage-swingride', 'night'], lines: [
    "Heavy side, light side. I sit so I'm on the light side going past my mother.",
  ] },
  { tags: ['borage-leanjets'], lines: [
    "The plate says every jet in Borage leans this way, and so do we. My grandad leans the other way. He's ninety.",
    "Bench 4 got moved again. The jets didn't.",
  ] },
  { tags: ['borage-leanjets', 'kids'], lines: [
    'Stand anti, stay dry. Stand spinward, go home and change.',
  ] },
  { tags: ['borage-brightbed'], lines: [
    'Two leaves for the table. The tomatoes have names on a list. One of them is mine.',
    'Ten thousand lux for twelve hours and a bench in the middle. Best seat in the block.',
  ] },

  // ---- the landmarks
  { tags: ['borage-fair'], lines: [
    "Lightfall's busiest at one and at eight. In between it's cooks eating standing up.",
    ['Leave a recipe on the card?', 'They send one back for every one they cook. Your grandchildren get it.'],
  ] },
  { tags: ['borage-fair', 'night'], lines: [
    ['Nine years. The cheese.', "It's good. It's nine years good."],
    ['It sank.', 'You threw spinward. Read the board.'],
  ] },
  { tags: ['borage-fair', 'night', 'kids'], lines: [
    ['Look down on the light side.', "I'm looking. I'm going to be sick. Look up, then."],
  ] },
  { tags: ['borage-names'], lines: [
    'They always run anti in here. Lighter that way, they say. They\'re right.',
    "We came down for the naming. Twelve pale lanterns upstairs after, if you'd like to come.",
  ] },
  { tags: ['borage-names', 'morning'], lines: [
    ['Is that the bell for us?', "It's for somebody. That's enough."],
  ] },
  { tags: ['borage-names', 'midday', 'kids'], lines: [
    ["Grandma's voice is in number nine.", 'Say hello, then. I did. She said the shopping list.'],
  ] },
  { tags: ['borage-names', 'night'], lines: [
    ["There's the waltz.", "He liked the waltz. Then we'll stay till it stops."],
  ] },
  { tags: ['borage-rides'], lines: [
    'Saturday is test day. The organ plays for the last run, by rule.',
    'Seventy kilograms, every bag. Do not name the bags. Everybody names the bags.',
  ] },
  { tags: ['borage-rides', 'midday'], lines: [
    ['Run it with the music.', "It's a sandbag. Run it with the music."],
  ] },
  { tags: ['borage-fountains'], lines: [
    'Paddling below the knee, at the anti end. Swimming in fountains, no. Every week somebody asks.',
  ] },
  { tags: ['borage-fountains', 'morning', 'elders'], lines: [
    ['Cheapest hour of the week, this.', 'Eight hundredths. And the place to ourselves.'],
  ] },
  { tags: ['borage-fountains', 'midday', 'kids'], lines: [
    ["I'm wet.", "You stood spinward. I'm wet on one side."],
  ] },
  { tags: ['borage-fountains', 'night'], lines: [
    ["Lamp-night. It's free.", "It's dark. Dark's free too."],
  ] },
  { tags: ['borage-seats'], lines: [
    "Elders walk anti to their seats. A twentieth lighter, and they've earned it.",
    'Dawn seats on Monday, two hundredths. Received light and nobody coughing.',
  ] },
  { tags: ['borage-seats', 'evening', 'elders'], lines: [
    ['Thirty years since I sat up here.', 'Did you bring a cushion? I brought my granddaughter.'],
  ] },
  { tags: ['borage-evens'], lines: [
    'Bigger cans on this deck. Three-quarters of a g makes a big can feel small.',
    'Seed table: take seed, leave seed. Somebody left chard again.',
  ] },
  { tags: ['borage-evens', 'evening'], lines: [
    ["Water's at six.", 'And the vote at five past.'],
  ] },
];
