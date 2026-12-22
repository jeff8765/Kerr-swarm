// Sloe's overheard talk (shape as in ARCHITECTURE.md "Content data"), from content/drums/sloe.md sections 3 and 10.

// Overheard lines. Tags (src/sim/people.js chatterFor): a place id, an area, a region id, a time of day, day1..day3,
// kids, elders, any. A region's lines carry only its id (and time and age), so they are heard only in its quarters.
// Lines in capitals are slates held up.
export const CHATTER = [
  // ---- hushed quarters (sections 3 and 10)
  { tags: ['hushed'], lines: [
    'Come in. The hush stops at the door. Mind the soles.',
    'She chalked FINE at breakfast. In capitals. So it is not fine.',
    'The clinic says his knee will mend in nine days. He has chalked a calendar on the bathroom wall.',
    'We gave our shore turn to the children. I have not seen the lake in eleven years and I am at peace with it.',
    'The rakers came at nine. You could hear them two decks up, which is the point of rakers.',
    'The clinic moved bone days to Thursday. My knees were not consulted.',
  ] },
  { tags: ['hushed', 'morning'], lines: [
    'Felt or cork. Felt is quieter, cork is cheaper in the end. Everyone says felt.',
    'SMALLER CIRCLES. THE YEW IS NOT IN A HURRY.',
    'Third slate this month. I am not asking.',
    'THE JOOK IS BETTER ON TUESDAYS. DO NOT TELL THE COOK.',
    'Fourteen lids short. Somebody took a lid home again.',
  ] },
  { tags: ['hushed', 'midday'], lines: [
    ['You wrote it in red. Red is for shouting, Maj.', 'I was shouting.'],
  ] },
  { tags: ['hushed', 'midday', 'elders'], lines: [
    ['Rent is up a hundredth.', 'Felt walls. Felt costs.'],
  ] },
  { tags: ['hushed', 'evening'], lines: [
    'THE STAIR LAMP AGAIN · FOR 12 · AGAINST 12 · SOMEBODY KEEPS VOTING AGAINST LIGHT',
  ] },
  { tags: ['hushed', 'evening', 'kids'], lines: [
    'I can talk on the stair. Gran says the stair is not the wood.',
    'SKITTLES IN THE MILLS FRIDAY. COMING. CHALK YES OR NO.',
  ] },

  // ---- wood-and-table quarters
  { tags: ['woodtable'], lines: [
    'Breakfast at the quiet end, supper at the loud end. That is the whole of our politics.',
    'Two prams in the berth and a third in the stair. Somebody is visiting, and I know who.',
    'Rowanfall four, Alderbank four. I was hoarse, which down here is allowed.',
    'The cook says the leek pie is the same at both ends. It is better at the loud end, because you can say so.',
    'The noodle bench has a new cook. She puts wild garlic in everything, and she is right.',
    'Our block court sits out loud. Nine minutes, three matters, one of them the pram berth again.',
  ] },
  { tags: ['woodtable', 'morning'], lines: [
    'GOOD MORNING. THAT IS ALL. GOOD MORNING.',
    "Log mushrooms, wardens' week. Twenty a handful. They taste of the wood, honestly.",
    'I signed. Your father did not. We are still married. Go to school.',
    'Change at the station ring. And somebody left a trombone slide in berth three.',
  ] },
  { tags: ['woodtable', 'midday'], lines: [
    'Eat the noodles. No, not on a slate. Use your mouth.',
    'Write it backwards so the person across the table can read it. Yes, it is hard. That is why it is a lesson.',
  ] },
  { tags: ['woodtable', 'evening'], lines: [
    'The choir is eleven. Two in tune. I am not saying which two.',
    'Two years and five months to our shore turn. I will be forty.',
    'Wild garlic again. The hedges did well this year.',
  ] },
  { tags: ['woodtable', 'evening', 'elders'], lines: [
    'My mother remembered the last Count. Three years too long, and nobody minded until the end.',
  ] },

  // ---- unsigned quarters
  { tags: ['unsigned'], lines: [
    "Earlies tomorrow. I'll be in bed by the Bellow, or under it.",
    'My cousin signed the hush. We still have dinner. She writes, I talk, and the food is the same.',
    'Platform nine is three minutes behind and nobody has chalked it up.',
    'Two points clear. The tubas are unbearable about it.',
    'Turn your coat for Friday. Lining out, or you came for the wrong street.',
    'They are not against us and we are not against them. We are the other half, and the other half is louder.',
  ] },
  { tags: ['unsigned', 'morning'], lines: [
    'So I said to her, a slate is a door you close politely.',
    'Last of the sloes. Eleven hundredths each, or come back next year.',
  ] },
  { tags: ['unsigned', 'morning', 'elders'], lines: [
    'Never signed. Never will. Went up to the wood last month, mind. Lovely. Did not say a word.',
  ] },
  { tags: ['unsigned', 'midday'], lines: [
    'No horns before four. That is the court\'s rule, not the hush. Ours.',
  ] },
  { tags: ['unsigned', 'evening'], lines: [
    'Buns. Two if you sing. You there, you are not singing.',
    'It is two metres too long for my flat. I keep it in the stair. The stair does not mind.',
  ] },
  { tags: ['unsigned', 'evening', 'kids'], lines: [
    'Slide out. Slide in. My arms are too short for this instrument.',
    'My gran keeps score. She gave the tubas a nine. She hates the tubas.',
  ] },
  { tags: ['unsigned', 'night'], lines: [
    'Earlies up here. Keep it to a roar.',
    'There it goes. Hold on to something.',
  ] },

  // ---- mill quarters
  { tags: ['mill'], lines: [
    'Nine tonnes of chalk this week, and the clinic says my ears are the best on the shift. Wool works.',
    'Ear wool in. Now say it again, louder.',
    'The needle loom on three has been off since Tuesday. You can hear the difference, and so can the foreman.',
    'My daughter letters slates for the hushed halls. Beautiful hand. She talks the whole time she does it.',
    "Second shift's noodles are better. The cook is awake.",
    'They come down from the High to watch us card, write NICE on a slate, and go home.',
  ] },
  { tags: ['mill', 'morning'], lines: [
    'Gong. Ear wool in. Looms on.',
    'Noodles for breakfast. I am a mill hand now.',
    'Cork for soles, cork for floors, cork for the gin bottles. We are the drum\'s cork.',
  ] },
  { tags: ['mill', 'midday'], lines: [
    'Every stick of chalk in the drum has come through here twice. Dust is a long career.',
    'Twenty-eight centimetres anti. Every tray. Nobody moves the trays.',
    'My sister is in the talking High. She says I am too loud. I say I work here.',
  ] },
  { tags: ['mill', 'evening'], lines: [
    ["Six hundred metres for Hush's arcade. They will never thank us out loud.", 'They write it down. It is on the board.'],
    'Skittles Friday. Mill Eleven against the carding room. The carding room has never won.',
  ] },
  { tags: ['mill', 'evening', 'elders'], lines: [
    'They get our felt, we get their dust. Fair trade.',
  ] },
  { tags: ['mill', 'night'], lines: [
    'Everybody eats at midnight. It is the only rule I like.',
  ] },

  // ---- night quarters (by day they are asleep: most of their talk is evening and night)
  { tags: ['nightshift', 'evening'], lines: [
    'Good morning. Yes, it is half past eight at night. Good morning.',
    'TOAST AND JOOK. THE TOAST IS FOR HIM. HE IS NEW.',
    'Our evening is your night. Walk softly, they have just got up.',
    'The hush suits us. Nobody upstairs practises the horn at noon.',
  ] },
  { tags: ['nightshift', 'evening', 'kids'], lines: [
    'Your mum wakes at five. Then you can tell her the whole thing, loudly.',
  ] },
  { tags: ['nightshift', 'night'], lines: [
    'Open till eight in the morning. Milk tea, rice balls, and ear wool for the day sleepers.',
    'Quiet ward. Nobody born, nobody died. I will chalk it on the board.',
    'The baker starts at two and the bread is out at five. I have never once seen it warm by lamplight.',
    'The baths are open all night and nobody upstairs knows. Do not tell them.',
  ] },
  { tags: ['nightshift', 'morning'], lines: [
    ['Gap was clean.', 'Thirty-one years. Bed.'],
    'Dinner at half seven in the morning. Twenty years of it. It is lovely.',
    'Dinner is at half past seven in the morning and the children call it tea.',
    'The Pump Hall changed duty on time again. Thirty-one years without a late gap.',
  ] },
  { tags: ['nightshift', 'morning', 'kids'], lines: [
    'IT IS DINNER. I AM SLEEPY. BOTH.',
  ] },
  { tags: ['nightshift', 'midday'], lines: [
    'Number seven. Seven. That is your second knock.',
    'Four hours. The baby is with my mother and I am going to sleep in a cupboard.',
  ] },

  // ---- the talking High
  { tags: ['talking'], lines: [
    'Sixty-two years I raked grit in Twelve Yews and never once said good morning. Good morning. Good morning.',
    'At the tea dance my husband lifted me with one hand. He is ninety-eight. At half a g, so am I, nearly.',
    'She talks all day now. She was the quietest warden on her deck.',
    'The lemon tree has fourteen lemons and I have named every one of them out loud.',
    "My granddaughter married on the Long Slate's terrace. Everybody wrote. Then we all came back here and ate.",
    'The young ones ask what it was like. It was quiet, dear. That was what it was like.',
  ] },
  { tags: ['talking', 'morning', 'elders'], lines: [
    'I took my name off in the vote. Not off the hush. Off being asked.',
    'At half a g my knees are twenty again. My opinions are not.',
    'Here you can shout. Go on. There. Better.',
  ] },
  { tags: ['talking', 'midday', 'elders'], lines: [
    'Sixty years of grit, and I will tell you every pattern.',
    'Her slates are in the box by the door. I go and read them. She was very funny on a slate.',
    ['The ride is for children.', 'The ride is for children and grandmothers who never got to say look.'],
  ] },
  { tags: ['talking', 'midday'], lines: [
    'Birch syrup, thirty-five hundredths a spoon. Do not drink it neat. Everybody does.',
  ] },
  { tags: ['talking', 'evening', 'elders'], lines: [
    'Forty years in the wood and never a word. Now look at me. I cannot stop.',
    'Second pot, third ring. They are on the petition again.',
    'I heard a bearing go in core channel three. They said the meters would have caught it. In nine days.',
  ] },

  // ---- anywhere in the city: the petition, the Slate, the shore
  { tags: ['city'], lines: [
    'Eight point four million. They need eight and a half by Saturday noon.',
    ['Did you sign?', 'For, then against, then for. They let you change it until noon.'],
    'The Slate says forty-one silent days in the Hollow. Last word a child, at the lake. Forgiven.',
    'Our shore turn is the year after next. I have already decided what is in the pot.',
    'A slate held up is read. Then you can argue.',
    'Felt, cork, no nails. My grandmother says it like a prayer and she has never been inside a hushed hall.',
  ] },
  { tags: ['city', 'kids'], lines: [
    'I CAN WRITE SPINWARD',
    'Are you the wanderer? You have nails in your shoes.',
  ] },
  { tags: ['city', 'day1'], lines: [
    'The Din tunes tonight. Tomorrow they play. You will know.',
  ] },
  { tags: ['city', 'day2'], lines: [
    'Band night. If you are going, take ear wool. If you are not going, take ear wool.',
    'The Bellow at ten. Hold on to something.',
  ] },
  { tags: ['city', 'day3'], lines: [
    'The petition closes at noon. The counters chalk it at three.',
    'A naming in the Rowanfall court at five. Bring a biscuit or bring an aunt.',
  ] },

  // ---- the station ring: in no quarter, signed nothing, as loud as any station
  { tags: ['station'], lines: [
    'You can talk here. It is a station.',
    ['First time in Sloe?', 'Everyone whispers on the platform. Then they hear the cabs.'],
    'Broth first, desk second. The chalk comes with the broth.',
    'Rowanfall is straight up. Deck twenty. Mind the loud end.',
    'Platform two is four minutes behind and the board has been rubbed out and chalked again.',
    "Sorrel thinks we are monks. Come to the Din on Friday and tell me that.",
    'The quay lights are the colour of the fruit. You only notice when you are leaving.',
    'Eight hundred guests a day through that desk, and every one of them leans in like it is a library.',
  ] },
  { tags: ['station', 'morning'], lines: [
    'They chalked the Slate at half six. Births up, deaths up, the Margin down three hundred and thirty-five.',
  ] },

  // ---- the silent wood: nobody speaks, so what is overheard is slates
  { tags: ['hollow'], lines: [
    'LISTEN',
    'KEEP TO THE BARK. THE GRIT CRUNCHES.',
    'LOOK UP. THE FAR BANK.',
    'MUSHROOMS BY THE LOGS. WARDENS\' WEEK.',
    'SAME BENCH TOMORROW',
    'TALK HUT IS FREE. GO ON.',
  ] },
  { tags: ['hollow', 'kids'], lines: [
    'IS THAT A YEW',
    'I AM BEING VERY QUIET',
  ] },
  { tags: ['sloe-wood'], lines: [
    'WHISPERING IS TALKING',
    'NEEDLES FALL ANTI. EVERYTHING DOES.',
    'LISTEN',
  ] },

  // ---- the landmarks (their builders zone them with these ids)
  { tags: ['sloe-hush'], lines: [
    'NOT ASLEEP. LISTENING.',
    'YOUR SPOON IS LOUD',
    'SAVE ME A SEAT',
    'IS THAT THE WANDERER',
    'NOT BEFORE TEA',
    'PASS THE CRISP',
  ] },
  { tags: ['sloe-horns'], lines: [
    'Shut the doors behind you. All three.',
    'LINING OUT. You came for the right street.',
    'Tubas nine. NINE. My gran is out of her mind.',
    'Earlies? So are we. Come down.',
    'Gin by the jug. Never by the glass.',
  ] },
  { tags: ['sloe-pumps'], lines: [
    'Seventeen has the tick. It is fine.',
    'Down here it is all one noise. You stop hearing it after a week.',
    'TALK AS LOUD AS YOU LIKE. YOU WILL HAVE TO.',
  ] },
  { tags: ['sloe-slate'], lines: [
    'FOR, BECAUSE SHE IS FOUR',
    'AGAINST, BECAUSE THE FAR BANK HEARS',
    'FOR, BECAUSE I WAS FOUR ONCE',
    'AGAINST, BECAUSE I AM NINETY AND HAVE EARNED IT',
    'WRITE ANTI TO STAY WHERE YOU ARE',
  ] },
];
