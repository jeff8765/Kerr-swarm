// Tansy's overheard lines (content/drums/tansy.md §3 and §10). Tags: a region's id (lines, holdings, stacks, houses,
// stayers, faircopy, packing) is heard anywhere in a block of that region; a tansy-* place id only in that place (a later
// builder's zone: KEYS.md); 'station', 'hollow', 'city' by area; times, 'kids' and 'elders' as in src/sim/people.js.
// A line is a string; an exchange is [first speaker, second speaker]. Where the design's exchange has three or more turns
// it is given as two exchanges that overlap. Lines that only make sense in one kind of place carry that place's id alone.

export const CHATTER = [
  // ---- the Line Quarters (§3.1)
  { tags: ['lines'], lines: [
    ['How was the shift?', 'Vats.'],
    ['Vats.', 'Right. How was the rest of it?'],
    'My line year? Nights on line forty. I learnt to sleep standing up and to mend a gasket. Both useful.',
    'Thirty-one years on four. My knees are on four. The rest of me is in the play.',
    'She\'s nineteen and new. She asked if the vats were alive. I said not the way you mean, and then I said yes, a bit.',
    'Line Six again. They\'ve got a choir now. A choir.',
  ] },
  { tags: ['lines', 'tansy-company', 'midday'], lines: ['Rehearsal\'s at four. Don\'t come straight off shift. Wash. The stage smells of you otherwise.'] },
  { tags: ['lines', 'tansy-boardhall', 'morning'], lines: [['Six white.', 'Same six as yesterday?'], ['Same six as yesterday?', 'Five of them.']] },
  { tags: ['lines', 'night'], lines: [['You smell of line nine.', 'Everybody smells of line nine. It\'s the yeast.'], ['Bell\'s gone.', 'Then no vat talk.'], ['Then no vat talk.', 'I was going to talk about the bell.']] },
  { tags: ['tansy-bunks', 'midday'], lines: [['Is he asleep?', 'He\'s been asleep since March.']] },
  { tags: ['tansy-company', 'evening'], lines: ['From the knock. You\'re late on the knock.', 'No vats. We do vats forty hours a week.'] },
  { tags: ['lines', 'evening', 'kids'], lines: ['My brother\'s on nights. We have to play the quiet game till four.'] },
  { tags: ['lines', 'morning'], lines: [['Spinball tonight. Four against Eleven.', 'Eleven have a goalkeeper who\'s taller than the goal.']] },
  { tags: ['lines', 'morning', 'elders'], lines: ['Forty years I walked this avenue at a quarter to six. Now I walk it at a quarter to six for nothing.'] },

  // ---- the Holdings (§3.2)
  { tags: ['holdings'], lines: [
    ['It\'s our Hollow turn Thursday.', 'I swapped ours.'],
    ['For what.', 'For Saturday\'s, so we could swap it again.'],
    'My line year was the racks. Masks all night and robots on the strawberries. I came out not wanting to see one.',
    'We stopped entering. It got to be a thing we did on Draw Day instead of a thing we wanted.',
    ['Two copies of the school form. Blue one stays here. Where\'s the blue one.', 'On the fridge shelf. With the other blue ones.'],
    'She had her first strawberry today. She looked at me like I\'d been keeping it from her.',
    ['Have you eaten?', 'Not yet.'],
    ['Not yet.', 'Register hall\'s on. Lids are out.'],
  ] },
  { tags: ['tansy-registerhall', 'evening'], lines: [['Hush. Reading.', 'Born, Ifechi Haugen, to Maren and Teodor, in Gran\'s chair.']] },
  { tags: ['holdings', 'morning', 'kids'], lines: ['Our turn\'s Thursday. Dad says we\'ll go at six and stay till they throw us out.'] },
  { tags: ['holdings', 'midday'], lines: [['Swap you a Saturday noon for a Tuesday dawn.', 'Nobody swaps a dawn.']] },
  { tags: ['tansy-registerhall', 'midday', 'elders'], lines: [['Twenty-three born, twenty-four died. We\'re one down.', 'We\'re never one down. Somebody comes.']] },
  { tags: ['holdings', 'evening'], lines: [['Two keys, please.', 'Who\'s the second for?'], ['Who\'s the second for?', 'That\'s what I\'m deciding.'], ['Draw Day\'s in six months.', 'You say that every month.'], ['You say that every month.', 'It\'s true every month.']] },
  { tags: ['holdings', 'night'], lines: [['Lamp down.', 'It\'s down.'], ['It\'s down.', 'It\'s down to a hundred. Down means down.']] },
  { tags: ['holdings', 'morning'], lines: ['My grandmother\'s crock went to the sequencer and came back with a card. She\'s furious. She says it was hers already.'] },

  // ---- the Stacks (§3.3)
  { tags: ['stacks'], lines: [
    ['Did you keep a copy?', 'I kept two.'],
    ['I kept two.', 'Then where\'s the first one.'],
    'My grandmother brought up the Neurospora line. Everyone thinks it\'s a place.',
    'A line year? I did a vault year. It\'s colder. It counts for half. I\'ve stopped saying that out loud.',
    'Line six borrowed a strain in the spring and sent back a different one. Politely. With a note.',
    'Don\'t drop that. Not here, the rail\'s low. It\'d land on the next landing, anti.',
    ['Sorrel thinks we\'d sequence our own grandmothers.', 'We have. Hers is on the register. She was very proud.'],
  ] },
  { tags: ['tansy-readingsteps', 'evening'], lines: [['Letters from Dulse, thirty-seven light-seconds old.', 'Fresh, then.']] },
  { tags: ['tansy-copyroom', 'midday'], lines: [['Two copies of a shopping list?', 'It\'s a good list.']] },
  { tags: ['stacks', 'morning'], lines: [['Quiet before ten.', 'It is ten.'], ['It is ten.', 'It\'s five to.']] },
  { tags: ['tansy-labels', 'midday', 'elders'], lines: [['In my day a slip book was forty slips.', 'In your day you wrote bigger.']] },
  { tags: ['stacks', 'evening', 'kids'], lines: [['Library House has ninety people and one table.', 'Where do they put their elbows?']] },
  { tags: ['stacks', 'tansy-registerhall', 'morning'], lines: [['Read the board twice. The second reading\'s for luck.', 'There\'s no luck. There\'s two copies.']] },
  { tags: ['tansy-vintages', 'midday'], lines: [['Which year?', 'The orange one.'], ['Right. Next sliver\'s free.', 'I was there. I\'d know it anywhere.']] },
  { tags: ['stacks', 'night'], lines: [['Somebody elected at Library House today.', 'Who?'], ['Who?', 'Nobody. It was a good year for nobody.']] },

  // ---- the Houses (§3.4)
  { tags: ['houses'], lines: [
    'Elected at thirty. I\'m sixty-one. I have had the same chair for thirty-one years and I\'d fight you for it, if we did that here.',
    ['Where\'ve you slept?', 'Rue, three nights.'],
    ['Rue, three nights.', 'Then you\'ve not eaten properly. Sit.'],
    'My brother has two children and a place. I have ninety-four people and a hall. We each think the other one got the better deal.',
    'Draw Day? We cook. Somebody has to feed the rail.',
    'Inger married late. Her seat\'s kept. That\'s what a house is for. You come back and your chair\'s there.',
    'Guest in room seven asked what the badge is for. I said it\'s how the hall knows you\'ve come home.',
  ] },
  { tags: ['tansy-househall', 'evening'], lines: [['Pass the lid.', 'It hasn\'t reached you yet.'], ['It hasn\'t reached you yet.', 'I can see it coming.']] },
  { tags: ['houses', 'tansy-guesthouse', 'evening'], lines: [['Guest in room six is from Kittiwake.', 'Then turn the lamp down for them, they\'ll want it down.']] },
  { tags: ['houses', 'midday', 'elders'], lines: [['That chair\'s been kept nine years.', 'She\'ll be back.'], ['She\'s ninety-seven.', 'Then she\'ll be back soon.']] },
  { tags: ['houses', 'night'], lines: [['Who cooked?', 'Pilar.'], ['Then it\'s crumble.', 'It\'s always crumble on a Wednesday.']] },
  { tags: ['houses', 'morning'], lines: [['Your badge.', 'I\'ve got it.'], ['I\'ve got it.', 'That\'s mine. Yours is on the hook.']] },
  { tags: ['tansy-readingsteps', 'evening', 'kids'], lines: [['Read the bit with the glide again.', 'We\'ve read it four times.'], ['We\'ve read it four times.', 'Five\'s luckier.']] },

  // ---- the Stayers, the Dry Hands (§3.5)
  { tags: ['stayers'], lines: [
    'Sixty years I taught. A boy I taught to spell does one year on a line and goes up before me.',
    'I\'m not against the vats. I eat from the vats. I\'m against the queue.',
    'Thirty-nine in a hundred last time. In a drum this size that\'s sixty-six million people who\'d like a lift.',
    'Grandmother, mother, me and the baby, all in one place. The heir\'s forty-four and still waiting. She\'s very patient. She has to be.',
    'I\'ve never been in a vat hall. Ninety-eight years. They give tours. I never liked to ask.',
    'Sign it, love. You\'re a guest, you can\'t. Then hold the pen for me.',
  ] },
  { tags: ['stayers', 'tansy-dryhands', 'midday', 'elders'], lines: [['Eight million four hundred thousand.', 'And two.'], ['Who are the two?', 'Us, this morning.']] },
  { tags: ['stayers', 'evening', 'elders'], lines: [['Sixty-one years teaching, and they tell me to queue behind a boy who did one on the racks.', 'He\'s a nice boy.'], ['He\'s a nice boy.', 'He is. I taught him.']] },
  { tags: ['stayers', 'morning'], lines: [['Three generations, one place, two keys.', 'And Gran has both.']] },
  { tags: ['tansy-dryhands', 'midday'], lines: [['Nobody\'s against the vats.', 'I\'m against the vats at four in the morning. My son lives above them.']] },
  { tags: ['tansy-turndial', 'stayers', 'morning', 'kids'], lines: [['The hand\'s on us.', 'It\'s on Tuesday.'], ['It\'s on Tuesday.', 'It\'s on us on Tuesday.']] },
  { tags: ['stayers', 'night', 'elders'], lines: [['We\'ll lose.', 'We\'ll lose politely.'], ['And have cake.', 'And have cake.']] },

  // ---- the Fair Copy (§3.6)
  { tags: ['faircopy'], lines: [
    ['Read it back.', '\'Two keys to the door, one for Teodor.\''],
    'Line two. Forty-four years. I can hear a pump going wrong through four decks of floor. Can\'t hear my own grandson. Can hear a comma.',
    'I came up with him. I never served a day. I call for him Tuesdays. He says I read the vats better than he remembers them.',
    ['Spare copy says \'Dear Brynja\'. First copy says \'Dearest\'.', 'Leave it open. Somebody will know which she was.'],
    'At half a g I can still do the stairs. Don\'t tell the clinic. They\'ll have me calling twice a week.',
    'My handwriting\'s in the Spare four hundred thousand times. Not one of them is my own letter.',
  ] },
  { tags: ['tansy-fairhall', 'tansy-cuffmark', 'morning', 'elders'], lines: [['Read it back.', '\'And a punch of salt.\''], ['Punch?', 'Punch.'], ['Punch.', 'Pin it up.']] },
  { tags: ['faircopy', 'evening', 'elders'], lines: [['Eight bars.', 'Seven.'], ['Seven.', 'Eight. I count the year I broke my wrist.']] },
  { tags: ['tansy-fairhall', 'tansy-cuffmark', 'midday', 'elders'], lines: [['Who\'s calling for you today?', 'My granddaughter. She reads too fast. I make her do it twice.']] },
  { tags: ['faircopy', 'morning', 'elders'], lines: [['Runner Rows at seven?', 'If my knees come.'], ['If my knees come.', 'Bring them, there\'s a bench.']] },
  { tags: ['faircopy', 'midday'], lines: [['Half a g and still I walk like I\'m in the Keel.', 'You\'ll walk like that in the Hollow too.']] },

  // ---- the Packing Rows (§3.7)
  { tags: ['packing'], lines: [
    'Nine hundred thousand a day out of that hall. I\'ve never had more than one at a time.',
    ['Sealed, tagged, stacked, glide. Don\'t eat the stock.', 'I\'ve never eaten the stock.'],
    ['I\'ve never eaten the stock.', 'Everyone says that.'],
    'Sorrel sends the crates back and Sorrel always sends one back with a note. This one says thank you for the smell.',
    'First glide\'s five twelve. If you\'re on it you\'re on it. If you\'re not, it\'s the five thirteen, which is the same and somehow worse.',
    'Strawberries, strawberries. Ask me about the nets. Nobody ever asks about the nets.',
    'My cousin\'s in Sorrel. She says they think we\'re all scientists here. I press punnets. I\'m a scientist of punnets.',
  ] },
  { tags: ['tansy-packhall', 'morning'], lines: [['Two forty-eight on the scale.', 'Certify two sixty-two. It\'s the deck, not the punnet.']] },
  { tags: ['packing', 'morning'], lines: [['Carts along the axis, Kwame.', 'It was along.'], ['It was along.', 'It was along and a bit.']] },
  { tags: ['tansy-packhall', 'packing', 'midday'], lines: [['Seconds to the halls.', 'Twelve to a table, and the twelfth person complains.']] },
  { tags: ['packing', 'evening'], lines: [['First glide five twelve.', 'Then bed at nine.'], ['Then I\'ll miss the play.', 'You\'ve seen the play.']] },
  { tags: ['packing', 'tansy-labels', 'morning'], lines: [['Tags back.', 'I\'ve no tags.'], ['I\'ve no tags.', 'You\'ve a pocket full of tags.']] },

  // ---- anywhere (§10, 47 to 60)
  { tags: ['hollow', 'morning', 'kids'], lines: [['Each flower once.', 'This one looked like it wanted two.']] },
  { tags: ['hollow', 'midday'], lines: [['Bark boats go straight on the Long Water.', 'Because it\'s along.'], ['Because it\'s along.', 'Because it\'s along.']] },
  { tags: ['hollow', 'morning'], lines: [['Decks fifty-two to fifty-four.', 'We\'re fifty-five.'], ['We\'re fifty-five.', 'Then we\'re tomorrow.']] },
  { tags: ['hollow', 'evening'], lines: [['It\'s darker here.', 'It\'s the wall.'], ['It\'s romantic.', 'It\'s the wall.']] },
  { tags: ['station', 'morning'], lines: [['Where did you sleep last?', 'Lovage.'], ['Lovage.', 'Then you\'ll want a taste of something.']] },
  { tags: ['city', 'midday'], lines: [['Deck sixteen, the Henhouse.', 'It\'ll be sold out.'], ['It\'ll be sold out.', 'I know. I want to see the slate.']] },
  { tags: ['station', 'tansy-ringcounter', 'morning'], lines: [['Can you eat the leaf?', 'You can. Nobody does.']] },
  { tags: ['tansy-rain', 'evening'], lines: [['It looks straight.', 'It\'s meant to.'], ['Then why\'s the lamp post leaning?', 'So the rain looks straight.']] },
  { tags: ['city', 'night'], lines: ['Lamps at half six, bells at ten to six. In Tansy even the morning has two copies.'] },
  { tags: ['city-court', 'midday', 'kids'], lines: [['Gone up to the High decks?', 'Not yet. Mum\'s got eleven years to go, or Dad\'s got twelve.']] },
  { tags: ['city', 'evening'], lines: [['A Draw Day guest from Spelt asked me what a third chair was for.', 'What did you say?'], ['What did you say?', 'Sitting.']] },
  { tags: ['city-shop', 'tansy-runnershop', 'midday'], lines: [['Nought point nine.', 'For a punnet?'], ['For a punnet?', 'For a punnet. Same in Chervil. Same in Sorrel. It\'s the only thing that is.']] },
  { tags: ['city-court', 'evening', 'elders'], lines: [['My grandson\'s at the clinics. Never did a line year.', 'Then he\'s a Dry Hand.'], ['He\'s a doctor.', 'Both.']] },
  { tags: ['city', 'morning'], lines: [['Keep a copy.', 'Of what?'], ['Of what?', 'That\'s what my mother always said. She never said of what.']] },

  // ---- more in the same voice: the station, the court bed, the swap room, the sequencer, the Hollow
  { tags: ['station'], lines: [
    'Two copies of everything and still nobody knows where my bag went.',
    ['Laid today twenty-six.', 'And seven left at ten to ten. My aunt was eighth.'],
    'Green, it runs. White, it\'s growing back. My mother told me that on this platform when I was four.',
    'The guest desk gave me a slip book. I\'ve written two things in it and kept both blues.',
  ] },
  { tags: ['tansy-runnerbed', 'city-court', 'morning'], lines: [['Forty-one berries this week.', 'And the first to Mr Jokinen.'], ['And the first to Mr Jokinen.', 'Who said it was sour and ate it.']] },
  { tags: ['tansy-swaps'], lines: [['A dawn for a noon?', 'Nobody swaps a dawn.'], 'Turns for turns. Hours for hours. Not for kays. Not for strawberries, Mette.'] },
  { tags: ['tansy-sequencer'], lines: [['Grandmother\'s crock?', 'Lovely. Lid on.'], 'We read the yogurt, not you.', 'Everything in it is somebody\'s. Now it\'s somebody\'s twice.'] },
  { tags: ['hollow', 'midday'], lines: ['Under the sunline the light is free. In the Keel it would be lamps. The punnet still costs nought point nine.', ['Is that the far bank\'s glasshouses?', 'Upside down, three kilometres up. Wave.']] },
  { tags: ['hollow', 'evening'], lines: [['The line companies play the bandstand on Sundays.', 'Line Six play it too. With the choir.']] },
  { tags: ['city', 'day1', 'evening'], lines: ['Weather\'s on at half seven. Act two\'s the rain. Get a seat in row K if you can.'] },
  { tags: ['city', 'day2', 'midday'], lines: ['Petition tables are open all afternoon. Count\'s Thursday noon. The Dry Hands are baking already.'] },
  { tags: ['city', 'day3', 'morning'], lines: ['First picking of the new bed in glasshouse twelve at nine. First berry to the Gate. Bring a saucer.'] },
];
