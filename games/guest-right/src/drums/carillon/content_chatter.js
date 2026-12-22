// Carillon's overheard lines (content/drums/carillon.md, section 3's "Overheard" and section 10's sixty). Each entry's
// tags say where and when (src/sim/people.js chatterFor): a region id (peal, felt, hands, lending, ringside, listening)
// is heard only in blocks of that region; 'city' in any block; 'station', 'hollow', a place id or a landmark's region id
// where those are. Place tags are alternatives (any one matches); morning, midday, evening, night, day1 (Wednesday),
// day2 (Thursday), day3 (Friday), kids and elders must all hold. A line is a string; an exchange is [first, second].
// Lines marked (signed) are signed, not spoken: the hand quarters' voices are mostly silent (their sound's voice.talk).

export const CHATTER = [
  // ---- peal quarters
  { tags: ['peal'], lines: [
    'A row of twelve takes three seconds here. My grandmother swore it was quicker in her day. It was not. She was quicker.',
    'You thank the neighbours every Thursday. That is the price of the bells, and it is cheap.',
    'My mother copied the bass parts for forty years and never sang one. She said they sounded better on paper.',
    'Felt inside the door, felt outside the door. The bells still find the cups.',
    ['The baths are open late on Friday.', 'Then so am I.'],
    'He held the tenor rope seventy years. They say the rope has a dip in it the shape of his hands.',
    ['Two door felts and the plugs with the little bells on.', 'Those are for children.'],
    'Teodor sent the broth back for pepper, you know. At a naming. Rude and right.',
  ] },
  { tags: ['peal', 'evening'], lines: [
    'Ringers in. Everyone else, a stall down. They’ll eat for twelve.',
    'Sashes on the hooks. Choir night. Lids stay on till the round ends.',
  ] },
  { tags: ['peal', 'evening', 'day1'], lines: ['Felt’s up on the door. Thursday tomorrow.'] },
  { tags: ['peal', 'night', 'day2'], lines: [
    'Twenty-four votes. Twenty-four. Ask again in four years, then.',
    'Fourteen hundred and twelve to thirteen hundred and eighty-eight. Ten o’clock stands.',
  ] },
  { tags: ['peal', 'evening', 'kids'], lines: ['I caught the sally. I caught it. It caught me back.'] },
  { tags: ['peal', 'morning', 'kids'], lines: ['Mine’s the dented one. Dented is lucky. Ask anyone.'] },
  { tags: ['peal', 'morning', 'elders'], lines: [['Choir Street was louder when I was a girl.', 'Everything was louder when you were a girl. You heard better.']] },

  // ---- felt quarters
  { tags: ['felt'], lines: [
    'I like choirs. I like them at a quarter to nine and not at a quarter to ten.',
    'My neighbour reads aloud through the wall every night. I have heard four novels this year and liked three.',
    'Thirty-nine in a hundred is not a small number. It is most of a deck.',
    'Felt for a door is forty kays new. Remade from your old one it is six tenths. Bring your old one.',
    ['She moved here from Peal Court after sixty years.', 'She says she can hear her own kettle now, and it is a disappointing kettle.'],
    'I work the lamp-night in the Keel and sleep from nine till four. The bells are on Thursdays. I have a very good door.',
    'Two hours, please. Room seven if it’s free. Seven doesn’t tick.',
    'Bring the old felt back and it’s point six. New, it’s forty. Everyone brings the old felt back.',
  ] },
  { tags: ['felt', 'evening'], lines: ['Lower. You’re talking under a baffle; it carries.'] },
  { tags: ['felt', 'evening', 'elders'], lines: ['Nine o’clock. One hour. You’d think we’d asked them to stop breathing.'] },
  { tags: ['felt', 'morning'], lines: [['Shh. Night shift on four.', 'Night shift’s always on four.']] },
  { tags: ['felt', 'night'], lines: ['I like the dim. I can see the court lamps from my door and nothing else.'] },

  // ---- hand quarters
  { tags: ['hands'], lines: [
    '(signed) Your hands are shouting. Calm your elbows.',
    'My parents are deaf, so I grew up with two languages and a talent for catching eyes across a hall.',
    'In here you look at people while they talk. It takes guests a day. Then they miss it when they leave.',
    ['(signed) Your hands are tired.', '(signed) I argued with my brother all through supper. I won. My wrists lost.'],
    'Patterned shirts are a little rude here. Not very. Just enough that you notice.',
  ] },
  { tags: ['hands', 'evening'], lines: [
    '(signed) Stop standing in the middle. Sit down or go round.',
    ['Forty signs at school and I’ve forgotten thirty. AGAIN, LOUDER, BROTH.', 'BROTH isn’t one of the forty.'],
    'Hands up and shake. No, higher. They can’t see you down there.',
  ] },
  { tags: ['hands', 'evening', 'day2'], lines: ['(signed) The bells are on. I can feel the tenor in this bench.', '(signed) Thursday again. Feel that. Tenor’s on the floor.'] },
  { tags: ['hands', 'midday', 'kids'], lines: [['Teach me the one for SPINBALL.', 'There isn’t one. We spell it. It takes ages. That’s why nobody plays.']] },
  { tags: ['hands', 'morning', 'elders'], lines: ['Brighter lamps. Fifty kays a day for the block, and worth every one.'] },

  // ---- lending quarters
  { tags: ['lending'], lines: [
    ['The choir is on. Shut the window.', 'There is no window.'],
    ['The counter says the big pot is out till Friday.', 'It is always out till Friday. Somebody is having a very long naming.'],
    'Spinball at half past three. Anti throwers wanted, which is everyone under ten.',
    'Our spinball team came ninth of nine on the deck. The cook says it was a strong year for the deck.',
    'Wednesday is wash night. You could sing on wash night. Nobody would hear you over the drums.',
    'She is eight next month and she has chosen me for the Window. I have been chosen. I must be brave about it.',
  ] },
  { tags: ['lending', 'midday'], lines: [['Is that the last of the barley.', 'It is the last of the barley until Thursday.']] },
  { tags: ['lending', 'evening'], lines: [
    ['Somebody took the big ladle.', 'Nobody took it. It took itself.'],
    ['Our choir’s not very good.', 'Nobody’s choir is very good on a Tuesday.'],
  ] },
  { tags: ['lending', 'evening', 'kids'], lines: ['You’re it. You’ve been it since lunch. That’s the rules.'] },
  { tags: ['lending', 'night'], lines: ['Night price after eleven. I’m not washing a sheet at day price for anybody.'] },
  { tags: ['lending', 'morning'], lines: [
    ['The lift’s out on our side again.', 'The lift is never out. You are just on the wrong side.'],
    'It’s a cold, not a tragedy. Scarf and broth.',
  ] },
  { tags: ['lending', 'midday', 'elders'], lines: ['Spinball. Ninth. We were ninth when I was your age.'] },
  { tags: ['lending', 'morning', 'kids'], lines: ['Two times a hundred and twenty-three is two hundred and forty-six. I did it in my head.'] },
  { tags: ['lending', 'midday', 'kids'], lines: ['Mine is called Ade like the dead Ade, and his was called Ade like a dead Ade.'] },

  // ---- ringside
  { tags: ['ringside'], lines: [
    'I have heard Selkie answer more times than the bowl has. It comes in at three. I am up.',
    'Choirs. I know there are choirs. I have never once been awake for one.',
    'The broth is rich and peppery for the singers. We drink it because it is free.',
    ['I heard last night’s answer at the broth hatch.', 'Tell the bowl. They will hate that.'],
    'I am twenty, I lodge over the inn and I work the freight hall. Ask me about choirs in five years.',
    'Plugs in, cab called, home by nine, asleep by ten. That is me and Thursdays.',
  ] },
  { tags: ['ringside', 'night'], lines: [
    'Night stew. Free to the shift and to guests, one fifty to the rest of you.',
    ['Morning.', 'It’s half past two.'],
    ['Same three people in here every night. We should start a choir.', 'Don’t.'],
    'Carding floor. Plugs in past the line. I’m not telling you twice; you won’t hear me.',
  ] },
  { tags: ['ringside', 'morning'], lines: ['Plugs on a cord. Lose one and you lose both, that’s the idea.'] },
  { tags: ['ringside', 'evening'], lines: [['Flute’s back on the corner.', 'It’s always on the corner. It’s one-twenty long; it can’t get round the corner.']] },

  // ---- listening decks
  { tags: ['listening'], lines: [
    'I held a place on the Middle for ninety years and gave it to my grandson. Now I have a view and a bench, and I like the bench better.',
    'My spectacles are on a cord, my plugs are on a cord, and my grandson says I am more cord than woman.',
    ['The bowl is on Friday.', 'The bowl is always on Friday. My knees are on Saturday.'],
    'When I was twenty a raft came by and we sang to it. I have forgotten its name. It answered. I remember that.',
    'I liked Selkie. I am tired of hearing about Selkie. Both of those are true.',
    'Half a g. You drop a cup and you have time to watch it go.',
    'My great-grandson is learning the treble. He’s very bad. It’s wonderful.',
  ] },
  { tags: ['listening', 'morning', 'elders'], lines: [['I heard the bells this morning.', 'They don’t ring in the morning, Ulrike.']] },
  { tags: ['listening', 'midday', 'elders'], lines: ['Six thousand cycles at a hundred and four. The nurse said "very good" as if I’d done it on purpose.'] },
  { tags: ['listening', 'evening', 'elders'], lines: [
    ['Speak up.', 'I am speaking up. It’s the heliox.'],
    ['Play week two again. The one against itself.', 'That’s the fourth time tonight.'],
  ] },
  { tags: ['listening', 'morning'], lines: ['Lavender doesn’t care what deck it’s on. I envy it.'] },

  // ---- anywhere in the city
  { tags: ['city'], lines: [
    ['Lid on.', 'It is on.'],
    'Ear trumpet. For my father. Not for me. Stop smiling.',
    'Second child’s due in four months. We asked the block about a third; they said ask again when this one sleeps.',
    'Bell Row says you can’t buy a quiet flat here at any price. Nobody is selling.',
    'One in seventeen sings every week. The other sixteen have opinions.',
  ] },
  { tags: ['city', 'night'], lines: [['Answer’s due at seventeen past three.', 'I’ll hear it in the morning like a sensible person.']] },
  { tags: ['city', 'midday', 'kids'], lines: ['Aunt Pilar stood at my naming and she’s never let me forget it.'] },
  { tags: ['city', 'morning', 'kids'], lines: ['Fitting’s at fourteen and I’m thirteen and three-quarters, so I’m practically fitted.'] },
  { tags: ['city-lobby', 'morning'], lines: [['Hollow ticket. Half a day, ring two. I’ll swap you for ring five.', 'Ring five is all orchard.']] },

  // ---- the station ring
  { tags: ['station'], lines: [
    'Guest desk’s that way. Bronze counter. You can’t miss it, it’s the only quiet thing on the platform.',
    'Drink it here. Glide cars don’t take hot soup.',
    'Watch the last figure on the Ledger. It goes down one and up one about every nineteen seconds.',
    ['Plugs?', 'Everybody gets plugs. You’ll see why on Thursday.'],
    'The 07:40 to the next drum along goes from platform six this week. Last week it was five. Next week, who knows.',
  ] },

  // ---- the Hollow
  { tags: ['hollow'], lines: [
    ['That choir lawn’s booked.', 'By whom.'],
    'Look up. That’s the bowl. Those dots are people.',
    'Two choirs, one round, one canal between them. They’ve been at it since five.',
    'Call and wait. Ten seconds. Here it comes. That’s you, that is.',
  ] },
  { tags: ['hollow', 'midday', 'kids'], lines: ['The robe house gives you broth. Every time. Even if you only put a foot in.'] },
  { tags: ['hollow', 'morning', 'elders'], lines: ['No singing in the wood. Voted. We did hum, a bit, coming in.'] },
  { tags: ['hollow', 'evening', 'day3'], lines: ['Lamps up. Hold it. Thirty-three minutes. Your arm will tell you about it.'] },

  // ---- the landmarks (heard once the builders after make them)
  { tags: ['carillon-tenth'], lines: ['(written on a slate) Your tea is pouring upward. Wait.', '(written on a slate) Lovely.', '(written on a slate) Too quiet. Then go down.'] },
  { tags: ['carillon-window', 'kids'], lines: ['I found it. I did. It was there and then it was rice.'] },
  { tags: ['carillon-window'], lines: ['She chose me. Out of everyone. I’m going to be unbearable about this for a year.'] },
  { tags: ['carillon-felt'], lines: [
    'Thirty-one hundred of us down here. Ninety-seven sing. The rest of us make the quiet so they can.',
    'Old felt in. New felt out. Same felt.',
  ] },
  { tags: ['carillon-peal'], lines: ['Thursday is not noise. Thursday is the block telling itself the time.'] },
  { tags: ['carillon-gloves'], lines: ['Sit at the back. Gloves from the basket. Clap with your hands up.'] },
  { tags: ['carillon-choirs'], lines: ['Gap evening. Sixteen choirs, drawn from the league. Ours came ninth again, so we are listening.'] },
];
