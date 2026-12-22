// Gloaming's overheard talk (shape as in ARCHITECTURE.md "Content data"), from content/drums/gloaming.md sections 3 and 10.

// Overheard lines. Tags (src/sim/people.js chatterFor): a place id, an area, a region id, a time of day, day1..day3,
// kids, elders, any. A region's lines carry its id (and time and age), so they are heard only in its quarters.
// The design's longer exchanges are cut to the two lines that carry them. Lines in capitals are slates or boards read
// aloud. Nobody tells the fresh eye how tonight's dusk ends: only Hesk's green, which is on every board, is named.
export const CHATTER = [
  // ---- the Suppers: plainly ordinary (section 3.1, then section 10)
  { tags: ['suppers'], lines: [
    'Bath, story, bed. The dusk can manage without us.',
    'Second sitting\'s dumplings. First sitting had all the soup.',
    ['Has the little one eaten.', 'Twice. Once was the crayon.'],
    ['The roundabout\'s for under-eights.', 'I\'m under eight on the inside.'],
    'Nurse says it\'s a cold. I said we don\'t get colds. She said we get this one.',
    'My mother went up every night for forty years. I went twice. I liked the fair.',
    'It\'s very nice. It\'s at bath time.',
    'Shoes in descending sizes by every door on this terrace. You can count a family from the stair.',
    'Somebody\'s left a pram under a cover on the landing again. It\'s ours. I forgot.',
  ] },
  { tags: ['suppers', 'morning'], lines: [
    'Half past seven and the whole terrace is looking for one shoe.',
    'Towels on the rack before school or they\'re damp till supper.',
    'Laundry\'s open at eight. Dalia\'s there at five to, every day of her life.',
    ['Did you do your reading.', 'I read the cereal box. Twice.'],
  ] },
  { tags: ['suppers', 'morning', 'kids'], lines: [
    ['You\'re over eight.', 'I\'m eight on Tuesdays.'],
    ['Throw anti and it floats.', 'Throw it at Joss and it floats into Joss.'],
    'Kettlemead again on Saturday. We\'re going to lose properly this time.',
  ] },
  { tags: ['suppers', 'midday'], lines: [
    'Night rate from one. I set it and go to bed. It\'s like being paid to sleep.',
    'Machine 4 has had another sock. That\'s a pair now. It must be cold.',
    'The mint by number 12 is for number 12. The rest of the tubs are anybody\'s.',
    'School comes out at half three and the court fills like a bath.',
  ] },
  { tags: ['suppers', 'evening'], lines: [
    ['Who had the last dumpling.', 'First sitting. It\'s always first sitting.'],
    ['Was that the first note.', 'That was the kettle.'],
    'Towel on the shoulder, children in the bath, and the dusk on overhead. Same as every night.',
    'Plain court this week. The ceiling\'s going down white and even, and the baby\'s asleep.',
    'Second sitting\'s the good one. The children have gone up.',
  ] },
  { tags: ['suppers', 'evening', 'elders'], lines: [
    'Bath time for the great-grandchildren. Three of them, one bath, and the floor gets the most.',
  ] },
  { tags: ['suppers', 'night'], lines: [
    ['Piet\'s a baritone.', 'Piet\'s here for the biscuits.'],
    'Quiet by half eight. Then the washing machines start, at the night rate.',
    'Block court at half eight about the ceiling. Again. Bring a cushion.',
  ] },
  { tags: ['suppers', 'evening', 'kids'], lines: [
    'Why do the big ones get to go up and we don\'t.',
    'When I\'m eleven I\'m sitting the whole three hours and I\'m not even going to blink.',
  ] },

  // ---- the Mornings: the other side of the day (section 3.2, then section 10)
  { tags: ['mornings'], lines: [
    'Toasting Floor at five, curls by seven, bed by nine. That is a day.',
    ['Keep your voice down, Mrs Okafor\'s on earlies.', 'We\'re all on earlies.'],
    'I stayed up for the end of one once, the year I was nineteen. It went green. I went to bed.',
    'The baker\'s round left me two buns. I asked for one. I\'ve eaten both. Don\'t tell him.',
    'Thirty-eight in a hundred. Next Booking Day it\'ll be forty. We\'re patient. We\'re up early.',
    'The whole drum gets up an hour late so a painting can start at five. Write that on the slate.',
  ] },
  { tags: ['mornings', 'morning'], lines: [
    ['Is it light yet.', 'It\'s ten to five. Nothing is light yet.'],
    'Plain dawn in the Hollow and not a soul on the lawns. I had the whole basin. Somebody was playing a flute.',
    'I said morning. He said it\'s half five. I said that\'s what I said.',
    ['Two buns. One for later.', 'None of them are ever for later.'],
    ['Lane three\'s asleep again.', 'Lane three is a way of life.'],
    'Bread bag\'s full. Broth\'s on. The first light\'s coming up. Nobody say anything for an hour.',
    'Sign the Six-Thirty slate at the bakery. Before eight, or on your door after nine.',
  ] },
  { tags: ['mornings', 'morning', 'elders'], lines: [
    'First light\'s my favourite colour. It hasn\'t got one.',
    'Sixty years of dawn choir and I\'ve never once heard everybody.',
  ] },
  { tags: ['mornings', 'midday'], lines: [
    'Lunch at half eleven, a nap at one, and the rest of the drum has only just had breakfast.',
    'Sleep mask up on the forehead till tea. Then down.',
    'The Studios offered to paint our first light. Free. We said no thank you. That\'s the whole point of it.',
    'Dawns are easy, they say. Then do an easy thing.',
  ] },
  { tags: ['mornings', 'evening'], lines: [
    ['A mask, please. A dark one.', 'They\'re all dark. That\'s the idea.'],
    'Supper at five, shut at seven, bed by nine. The dusk will have to tell itself.',
    'Bread bag on the handle before you forget. Last week we fed an empty flat for three days.',
    'Felt down, mask on, ear wool in. Goodnight to everybody still on the terraces.',
  ] },
  { tags: ['mornings', 'night'], lines: [
    'Shh. Earlies.',
    'A white card on that door. EARLY. Boots off, please.',
    'Somebody\'s come home singing from the fair. On this street. At ten.',
  ] },
  { tags: ['mornings', 'morning', 'kids'], lines: [
    'We get the whole Hollow before school. The others get it after. We get it first.',
  ] },
  { tags: ['mornings', 'midday', 'elders'], lines: [
    'I married a Railside girl. She tells me the silence over breakfast. I like it better that way.',
    'Up at four for sixty years. I have never once seen the end of a dusk and I have never once minded.',
  ] },
  { tags: ['mornings', 'night'], lines: [
    'Nine o\'clock and the whole street\'s dark but the hand lamps on the hooks.',
    'The fair\'s still going at eleven up there. We can\'t hear it. That\'s what the felt is for.',
  ] },

  // ---- the Fairyards: the people who make the fairs (section 3.3, then section 10)
  { tags: ['fairyards'], lines: [
    'Curls, curls, toasted curls, a bag for nought point oh five.',
    ['Turn round, love, you\'re missing it.', 'I\'m working, love. You\'re missing it.'],
    ['Sugar drum\'s knocking again.', 'Somebody\'s filled it on one side. Somebody always has.'],
    'Rope gloves, apron, cab at twenty to four. Same as yesterday. Same as tomorrow.',
    'My girl took her first steps in a tent at the Second Bowl. At half a g. She thinks walking is easy.',
    'Supper at half eleven at night and I\'m the first one in. The cook says I\'m early.',
    'Somebody paints. We light the tents.',
  ] },
  { tags: ['fairyards', 'morning'], lines: [
    'Morning is eleven o\'clock in the Fairyards. Anyone up before that is a baker or lost.',
    'Three twists of sugar on my step. Either I\'ve a kind neighbour or I\'ve had a bad week.',
    'Tent cloth by the door, any stripe, any state. Somebody left a curtain. It\'ll be a pennant by tonight.',
  ] },
  { tags: ['fairyards', 'midday'], lines: [
    ['Which shears.', 'The ones that cut.'],
    ['I\'ve had three.', 'Then you\'re a cook now.'],
    ['Sugar drums not before nine. Seconded. Carried. Twelve minutes.', 'A record.'],
    'Swing chairs to re-chain: fourteen. I\'ve done two and I\'m owed curls for both.',
    'Crates out at half three. Not twenty-nine minutes to four. Half three.',
    'Lamp strings on the test board for an hour. If one goes out, the whole string comes back.',
  ] },
  { tags: ['fairyards', 'evening'], lines: [
    'The street\'s empty from four. Everybody\'s up at the bowls with their backs to the sky.',
    'Dusk nursery\'s full tonight. Label the child. Collected asleep.',
    'Four thousand faces go quiet in front of you. Then they roar. You never get used to it.',
  ] },
  { tags: ['fairyards', 'evening', 'kids'], lines: [
    ['Is it over now.', 'Go to sleep.'],
    ['Grown-ups get one.', 'I\'m nine.'],
  ] },
  { tags: ['fairyards', 'night'], lines: [
    'Home at midnight smelling of sugar. My neighbour thinks I\'m a baker.',
    ['I sewed my sleeve back on. Is the stew free.', 'Counts.'],
    'Boots off at the corner. The Mornings are two streets over and they hear everything.',
    'Supper at half eleven, bed at one, up at ten. Somebody tell me what a dusk looks like.',
  ] },
  { tags: ['fairyards', 'night', 'kids'], lines: [
    'Carried home asleep, woken by the bread round. That\'s a Fairyards childhood.',
  ] },
  { tags: ['fairyards', 'midday', 'elders'], lines: [
    'Forty years of tent stripe. Every stripe in the Second Bowl\'s pavilion was somebody\'s coat.',
    'I rewove the Long Step net twice. Nobody\'s gone through it. Nobody thanks a net.',
  ] },
  { tags: ['fairyards', 'morning', 'kids'], lines: [
    'I can walk on stilts at half a g. At a full g I fall over. I live at a full g.',
  ] },
  { tags: ['fairyards', 'evening'], lines: [
    'Lamp strings lit along the avenue. Nobody home to see them. They\'re for us at midnight.',
    'A minute\'s rush at the roar, then they\'re all in the pavilion dancing reels and we sell nothing till ten.',
  ] },

  // ---- the Studios: the people who make the dusk (section 3.4, then section 10)
  { tags: ['studios'], lines: [
    ['It drags at seventy.', 'Everything drags at seventy. Seventy is where people think about supper.'],
    'Don\'t say pretty. Say where it drags.',
    'Gel Yard\'s lift is out again. Forty decks of stairs at six tenths of a g, and my knees still think it\'s a full one.',
    'My aunt painted courts for namings. Two hours, a supper, and the whole block looked up at once. I\'d take that over the Hollow.',
    ['Studio Four\'s been grinding greens all week.', 'Hesk\'s in Studio Four.'],
    'The chair man says the glue wants a day. I said I\'ve got a day. He said the glue doesn\'t know that.',
    'Most of Duskside sells tea and mends chairs. The painting\'s done in about forty rooms.',
    'When the court votes Follow, the painters vote Plain. It\'s like hearing your work through a wall.',
  ] },
  { tags: ['studios', 'morning'], lines: [
    ['Studio Fourteen\'s kettle is everyone\'s kettle.', 'Studio Fourteen\'s kettle is Studio Fourteen\'s.'],
    'Day shift at the Toasting Floor, then the studio from two. Same eyes, different light.',
    'A slate against every door with the run numbers on it. Run 3, no changes. Run 4, everything.',
    'Young painters grade toast. Old painters keep riser flats. In between you sleep when you can.',
  ] },
  { tags: ['studios', 'midday'], lines: [
    ['Studio Four\'s blinds are down. Hesk\'s working.', 'Hesk\'s always working.'],
    ['No greens left. Who\'s ending on green.', 'I couldn\'t possibly say.'],
    'Run room booked solid till five. Nine runs an afternoon and every one of them somebody\'s whole year.',
    'Lit proof in the window. Walk past it slowly and you\'ve seen a dusk in twelve metres.',
    'The slide grinder says bruise is the colour at the River\'s edge. She\'s never sold one to anyone who\'s seen it.',
    ['Run seven, no changes. Run eight, no changes.', 'He\'ll leave nine blank. He always does.'],
  ] },
  { tags: ['studios', 'evening'], lines: [
    ['I pinned minute seventy.', 'Everybody pins seventy.'],
    'My aunt painted the court for my naming. I don\'t remember it. Everybody else does.',
    ['The model\'s fallen asleep.', 'Then draw a sleeping model.'],
    'Behind the desk on the Third tonight, or on the gantry, or through a run at sixty times. Never the lawns.',
    'Endings, endings. Old golds, Hesk\'s green, and the ones who\'d end on nothing at all.',
  ] },
  { tags: ['studios', 'night'], lines: [
    'Hanging on Friday. Green pins or none. Nobody uses red. Red is a colour.',
    'A seat price is no way to treat a thing played once. The money comes back, I know. I still say it.',
    'Tea glass on the sill, slate against the wall, chair with paint on it. That\'s a studio door at midnight.',
  ] },
  { tags: ['studios', 'day2'], lines: [
    'Studio Eleven\'s last run is at two. First dusk. Quiet on the gantry.',
  ] },
  { tags: ['studios', 'midday', 'kids'], lines: [
    'Mum paints courts. I\'m allowed to choose one colour for my birthday. I\'m choosing all of them.',
  ] },
  { tags: ['studios', 'evening', 'elders'], lines: [
    'From my window on the riser I\'ve watched four thousand of them in my slippers. Most of them dragged at seventy.',
    'I painted forty dusks and kept the proofs. Nobody wants a rolled proof. I unroll them anyway.',
  ] },
  { tags: ['studios', 'night'], lines: [
    'Life drawing\'s over. The model finished her book.',
  ] },

  // ---- Railside: where the dusk is the national sport (section 3.5, then section 10)
  { tags: ['railside'], lines: [
    'School concert on Friday. Ours is on the triangle. We\'ve been practising since the last concert.',
    'I sat tier eleven at nine years old and I\'ve sat it since. A third of a g. You can sit three hours and stand up fresh.',
    ['Mum, can we talk about something that isn\'t the dusk.', 'After the dusk.'],
    'Bid\'s at 3.20 for Thursday. The pool says go to four.',
    'The baths are shut for the tiles. Third time this year. The tiles must love it.',
    'My son\'s marrying a girl from the Mornings. She\'ll be asleep for the speeches.',
    'Tier pin in the door frame, cushion on the hook, lamp charging on the sill. That\'s a Railside door.',
  ] },
  { tags: ['railside', 'morning'], lines: [
    'Last night was six forty. I know you didn\'t ask. I\'m telling you.',
    'Breakfast in this house is last night\'s silence to the second, and the roar to the half minute.',
    'Pool clerk\'s at the box room till the Bid Room closes at one. Pay your share or no lot.',
  ] },
  { tags: ['railside', 'morning', 'kids'], lines: [
    ['My dad says the silence was six minutes.', 'My mum says that\'s nothing.'],
  ] },
  { tags: ['railside', 'midday'], lines: [
    ['Which side does a ball go if you throw it straight up.', 'Ask your father. He\'ll time it.'],
    ['Eye test. For the far bank.', 'For reading. The far bank can wait.'],
    'Ninety-one lamps out last night. Eighty-eight back. Three in the Mornings, on bread hooks.',
    'Tier eleven\'s for people with more kays than sense. We pool for twelve.',
    'Box packers in from three. Soup at the bottom, bun at the top. Never the other way.',
  ] },
  { tags: ['railside', 'midday', 'kids'], lines: [
    'Miss says a ball thrown up comes down a bit to the side. Dad says which side depends which way you face.',
  ] },
  { tags: ['railside', 'evening'], lines: [
    ['I wasn\'t going to tell her. She\'s got the card on.', 'You were. You had the face.'],
    'The street\'s half empty from five. The lamps go low. Everyone who\'s anyone is on a cushion.',
    'Cushion, box, lamp. Cushion, box, lamp. Every evening at twenty to five.',
    'The pool won us thirty seats on twelve. Lot at four. I drew row six. I\'ll take it.',
  ] },
  { tags: ['railside', 'evening', 'elders'], lines: [
    ['Forty-one degrees, off the loop.', 'Then it\'s free heat and I\'m staying in it.'],
  ] },
  { tags: ['railside', 'night'], lines: [
    ['That was only a sneeze.', 'Sneezes count.'],
    'Scorers in at half eight. Silence from the last of the line to the first voice. Children count.',
    'Lamp tree\'s full. A hundred small lights, and they go out one by one as people come for them.',
    'We clapped the Return on Booking Day as if we\'d won it. We had, a bit.',
  ] },
  { tags: ['railside', 'day1'], lines: [
    'Hesk tonight. Ends on green. Forty minutes of it. The pool went to four. I\'d have gone to five.',
  ] },
  { tags: ['railside', 'morning', 'elders'], lines: [
    'Ude\'s nine minutes, fifty years ago. I was there. Nobody breathed. I nearly didn\'t start again.',
  ] },
  { tags: ['railside', 'evening', 'kids'], lines: [
    'I\'m carrying two boxes. Two at a time is the rule. I\'m nine, so it\'s two.',
  ] },
  { tags: ['railside', 'night'], lines: [
    'The seven who voted Plain are on the board in the box room. They come in every week to look.',
    'Hand lamp back on the sill, cushion back on the hook, tier pin in the door. Same tomorrow.',
  ] },

  // ---- the Ballrooms: the old, who dance through it (section 3.6, then section 10)
  { tags: ['ballrooms'], lines: [
    ['The dusk was better in my day.', 'It was not.'],
    'No thank you. I came for the cake.',
    ['I gave it back last bar.', 'Give it back again.'],
    'My great-granddaughter paints. I\'ve told her I\'ll come when she ends on something I haven\'t seen.',
    'Half a g and a good partner. That\'s all the light I need.',
    'The clinic says my heart is a hundred and four. I said so am I. We\'re getting on.',
    'Sticks and frames parked, shoes on the shelf, the dance card pinned up. Who\'s mine this week.',
  ] },
  { tags: ['ballrooms', 'morning'], lines: [
    ['It\'s ten, Odile.', 'Then it\'s nearly afternoon. Good.'],
    'Quiet till noon on this corridor. We\'re resting between dances. Resting is not sleeping.',
    'Hems in to the tailor. Weighted. At half a g a skirt has opinions.',
  ] },
  { tags: ['ballrooms', 'midday', 'elders'], lines: [
    ['Your deal. Along the axis.', 'I know which way the axis is, Gaspard. I\'ve lived along it a hundred years.'],
    ['The nurse says I\'ve a dancer\'s knees.', 'Whose.'],
    'Whist at two. Quiet, please. This is not dancing.',
    'Hips on Tuesday, eyes on Wednesday. I\'m going on Thursday for my heart and taking my shoes.',
  ] },
  { tags: ['ballrooms', 'evening'], lines: [
    ['Lemon, if we have it. Do we have it.', 'We have the sign.'],
    ['Gran, it\'s the dusk.', 'It\'s the leaping waltz. The dusk comes round every night.'],
    'Leaping waltz on the hour. Elbows, not hands. Up on the beat.',
    'The courts are held plain from four till seven up here. So nobody is reminded.',
    'Tonight\'s dusk is somebody else\'s. Tonight\'s tea dance is ours.',
  ] },
  { tags: ['ballrooms', 'evening', 'elders'], lines: [
    ['I gave it back.', 'Give it back better.'],
    'He lifted me at a hundred and one. At a hundred and two he asked first. I thought that was rude.',
    'Sixteen thousand dusks, near enough. Then I\'d seen them. Pass the cake.',
    'The band\'s playing the year I was born in. They had to look it up.',
  ] },
  { tags: ['ballrooms', 'night'], lines: [
    'Quiet by ten. A pot of something in blossom under its own small lamp at every door.',
    'Seven million dusks between the two hundred of us, the banner says. I\'ve not counted mine.',
  ] },
  { tags: ['ballrooms', 'kids'], lines: [
    'I danced on Great-Gran\'s feet for a whole waltz. She went up and I went up with her.',
  ] },
  { tags: ['ballrooms', 'midday'], lines: [
    'Cake trolley at four, band at four, us at four. The dusk at five. We\'ll be busy.',
    'Riser flat on the back wall at auction Friday. I\'d bid, but I\'d have to look out of it.',
  ] },
  { tags: ['ballrooms', 'evening', 'elders'], lines: [
    'Teodor\'s ninety-eight and he still asks every time. I still say yes every time.',
    'A birthday lift at a hundred. Once round the floor over somebody\'s head. Nobody has ever declined.',
    'The band plays the dusk waltz indoors at five. It\'s the only dusk we keep.',
  ] },

  // ---- anywhere in the city (section 10, "any")
  { tags: ['city'], lines: [
    ['I\'ve eaten twice.', 'Then you\'ll want a curl.'],
    ['Machine 4 eats socks.', 'I know. I\'m feeding it the odd ones.'],
    ['Squall says we\'d charge for the dark.', 'We give it back.'],
    'Two eighty-five a head last Booking Day. I spent mine on the laundry\'s night rate.',
    'Follow won by four. Mrs Pham says it\'ll be plain by the next court.',
    'Swap a lawn place for a Hollow hour. People do. It\'s the classic gift.',
    'The Return comes back to everybody. Even the Mornings. Especially the Mornings: they never spend it.',
  ] },
  { tags: ['city', 'morning'], lines: [
    'Going up, I said. Down, she said. Then we\'re both in the wrong lobby.',
    ['Name. Deck. Weight.', 'Ines. Two hundred and four. About six tenths.'],
    'Curls in the morning are better than curls at night. Ask anyone at the Toasting Floor.',
  ] },
  { tags: ['city', 'morning', 'kids'], lines: [
    ['My cousin\'s a fresh eye. She\'s four.', 'That\'s how you get to be one.'],
  ] },
  { tags: ['city', 'midday'], lines: [
    ['A pot is 0.02. My grandmother said it was 0.02 in her day.', 'It was.'],
    'Evening draw\'s at noon. We got two places on the lawns by the Third Bowl.',
    'Curls go soft in a minute in this air. Eat first and talk after.',
  ] },
  { tags: ['city', 'evening'], lines: [
    ['Off up.', 'Take a cushion. The lawn\'s cold by eight.'],
    ['What colour is it.', 'Gold, I think. I\'m not looking.'],
    'Ninety-nine of us in a hundred aren\'t in the Hollow tonight. We\'re doing the washing.',
    'The strip over the hall door\'s changed colour. Somebody at the next table says, without looking, that it\'s started.',
    ['Where did you sleep. And have you eaten.', 'A capsule. Not since the capsule.'],
  ] },
  { tags: ['city', 'evening', 'kids'], lines: [
    ['Why\'s the ceiling going pink.', 'Somebody painted it. Somebody tired.'],
  ] },
  { tags: ['city', 'night'], lines: [
    ['Did they roar.', 'Seven minutes, then they roared.'],
    'Hand lamps coming home along the avenue, one by one, to the lamp tree.',
  ] },
  { tags: ['city', 'night', 'elders'], lines: [
    ['At home the lamps fade at eleven.', 'That\'s why you look tired.'],
  ] },
  { tags: ['city', 'day1', 'evening'], lines: [
    'Hesk tonight. Forty minutes of green, the board says. Same as ever.',
  ] },
  { tags: ['city', 'day2'], lines: [
    'Block courts tonight all over the Suppers. Follow or Plain. Bring a cushion and a reason.',
  ] },
  { tags: ['city', 'day3'], lines: [
    'A first dusk tonight. Seats from forty hundredths. Nobody bids on a first dusk but the family.',
    'Studio Eleven tonight. Somebody\'s first. I might go up. I never go up.',
  ] },

  // ---- the block lots (section 5), heard in their zones
  { tags: ['gloaming-supperhall'], lines: [
    'Sit with somebody\'s family. They won\'t mind. They\'ll ask where you slept.',
    'Mill table\'s free. My stew is 1.20 and better.',
    'Lid on until it reaches you. That\'s not manners. That\'s heliox.',
    'Steam goes sideways off the bowl. In this air the soup is hot for one minute and polite for two.',
  ] },
  { tags: ['gloaming-supperhall', 'night'], lines: [
    'You\'re in at half eleven. You must be fair crew, or lost.',
  ] },
  { tags: ['gloaming-boxroom'], lines: [
    'Soup at the bottom, bun at the top. Never the other way. Ask anyone who did it the other way.',
    'Box back by midnight, or the seat warden eats it.',
    'A dusk box. 0.60, or free to a guest. Lid on. Spoon in. Bring the box back.',
    'We pool for tier twelve. Tier eleven\'s for people with more kays than sense.',
  ] },
  { tags: ['gloaming-ballroom'], lines: [
    'Leaping waltz on the hour. Hold your partner\'s elbows, not their hands.',
    'Give it back. Every eighth bar. Or you\'ll be in the next block by seven.',
    'No, we don\'t stop for the dusk. The dusk doesn\'t stop for us.',
    'She\'s a hundred and three and she leaps every other beat. Stand back and admire it.',
  ] },
  { tags: ['gloaming-tentloft'], lines: [
    'Every stripe in this loft was a coat once, or a curtain, or a sail on a stage.',
    'We sew all morning and sell curls all night.',
    'Don\'t sit on that one, it\'s the Second Bowl\'s roof.',
    'The cross is anti of the hook. Everything here is anti of the hook.',
  ] },
  { tags: ['gloaming-firstlight'], lines: [
    'Broth\'s been on all night. Bread\'s been on since four.',
    'We don\'t paint it. That\'s the point of it.',
    'You\'re up early for a guest. Or late. Which.',
    'At seven the rest of them wake up and we go to work.',
  ] },
  { tags: ['gloaming-proofhall'], lines: [
    'Don\'t tell me it\'s lovely. Tell me where you got bored.',
    'Seventy. They always get bored at seventy.',
    'Hesk hangs his and never reads the pins.',
    'A proof is a promise. The Hollow is where you find out.',
  ] },
  { tags: ['gloaming-scoreroom'], lines: [
    'Nine minutes is the record. Ude, fifty years ago. Nobody breathed.',
    'A roar\'s not loud or soft. It\'s long or short.',
    'We don\'t score the colours. The colours are not a sport.',
    'The Mornings think we\'re mad. They\'re asleep, so we can\'t ask.',
  ] },
  { tags: ['gloaming-cardroom'], lines: [
    'Quiet, please. This is not dancing.',
    'I have played whist through four thousand dusks and never lost one to a dusk.',
    'Mr Garrow has dealt across again. Somebody tell him.',
  ] },
  { tags: ['gloaming-sugarroom'], lines: [
    'Fill the head evenly or it knocks.',
    'We feed four thousand people a night and never see them.',
    'Curls in sugar 0.08, curls without 0.05. The sugar is the dear part.',
  ] },
  { tags: ['gloaming-returndesk'], lines: [
    'Everybody gets it back. Even the Mornings.',
    'Draw\'s at noon. You\'re a guest: the back wall rail\'s yours, free, no draw.',
    'Follow won by four last time. Mrs Pham says it\'ll be plain by the next court.',
  ] },
  { tags: ['gloaming-lamplibrary'], lines: [
    'Two watts, four hours, eight thousandths of a kay. Take two.',
    'Lift it when the line\'s gone, not before. Before is rude.',
    'We lose three a year. They turn up in the Mornings, on bread hooks.',
    'Red gel\'s for the wardens. Don\'t.',
  ] },
  { tags: ['gloaming-dusknursery'], lines: [
    'Label the child.',
    'They sleep better here than at home. It\'s the felt.',
    'Collected asleep, carried home asleep, woken by the Mornings\' bread round.',
  ] },
  { tags: ['gloaming-toaster'], lines: [
    'One bag or two. People say one and come back.',
    'Eat it now. In this air it\'s cold in a minute and soft in five.',
    'Squall buys a tonne a week and says it doesn\'t.',
    'Plain\'s for children and the poorly. Late gold\'s for everybody else.',
  ] },
  { tags: ['gloaming-slides'], lines: [
    'Painters buy greens before a green week. I can tell you who\'s ending on what a month out.',
    'No, I won\'t tell you.',
    'Two grams of gel. New is five hundredths. Remade, one.',
  ] },
  { tags: ['gloaming-blinds'], lines: [
    'Busiest hour\'s eight in the evening. Then nobody till five.',
    'Masks are remade from old coats. Yours was a blue one.',
    'We\'re not against the dusk. We\'re against hearing it through a wall.',
  ] },
  { tags: ['gloaming-lamptree'], lines: [
    'Hang it lit. Take it home by midnight.',
    'The lamp tree is not a coat rack. It is, for an hour, a lamp rack.',
  ] },
  { tags: ['gloaming-dancefloor'], lines: [
    'One stud every eighth bar. Give it back.',
    'Dance one turn with whoever is waiting. That is the rule of the floor.',
  ] },
  { tags: ['gloaming-roundabout'], lines: [
    'Under-eights ride. Over-eights may push.',
    'Faster. It bobs on the spinward side. That\'s the best bit.',
  ] },

  // ---- the station ring (section 8)
  { tags: ['station'], lines: [
    'Broth and a ball. The curl\'s for eating, not decoration.',
    'Seventeen days on the slow line and the first thing I want is a curl.',
    'Glide for Squall from Ring Five. Take two twists of curls, one to admit to.',
    'The painter\'s name goes up by noon. Then everybody on the platform has an opinion.',
    'Guest Rail desk by the second pier. They\'ll give you a sea-green cord.',
  ] },
  { tags: ['station', 'morning'], lines: [
    ['You talked too long. Your curl\'s gone soft.', 'I always talk too long.'],
    'Morning crowd. Bakers going home, clerks going in, and a capsule just in from the slow line.',
  ] },
  { tags: ['station', 'evening'], lines: [
    'Quietest platform in the row at six. Half the drum is up at the dusk and the other half is in the bath.',
  ] },
  { tags: ['gloaming-counter'], lines: [
    'In this air it\'s soft in a minute, so be quick about it.',
    'A curl for the road. Two if you\'re going to Squall.',
  ] },
  { tags: ['gloaming-guestrail'], lines: [
    'Have you seen a painted dusk. Ever. Anywhere.',
    'Nobody will tell you anything for two days. It\'s the nicest thing that\'ll happen to you here.',
  ] },

  // ---- the Hollow (section 7)
  { tags: ['hollow'], lines: [
    'Four mirrors, four bowls, twenty fairs. And the far bank overhead with all of it again.',
    'The far bank\'s sharp to the last tent today.',
  ] },
  { tags: ['hollow', 'morning'], lines: [
    ['Who is it, playing the flute every morning.', 'Nobody asks. That\'s the arrangement.'],
    ['It\'s ten past ten.', 'Then you\'re standing in a mirror.'],
    'Plain dawn, and the whole basin to ourselves. Don\'t tell the Railside lot.',
    'The Long Step crew are mending the net at eight. They\'ll want somebody to drop.',
  ] },
  { tags: ['hollow', 'midday'], lines: [
    ['Plums go to jam.', 'Then apples, and I\'ll eat it on the ladder.'],
    'Decks 211 to 214 have the turn today. The dusk is the draw\'s.',
    'Two Railside regulars on a rug already, with a Scorebook and a stopwatch. It\'s half past three.',
    'A keeper lifting one leaf off the mirror with a long rake. One leaf.',
  ] },
  { tags: ['hollow', 'evening'], lines: [
    ['Did you breathe.', 'Not since the green started.'],
    'Lie on step twelve for the end. Everybody says so.',
    'Lamps up when the line has gone, not before.',
    'Curls 0.05, in sugar 0.08. Here comes the gold.',
  ] },
  { tags: ['hollow', 'night'], lines: [
    'Reels in the pavilion till eleven. Partners not required. Mind the tent poles.',
    'Eight lit lines along the far bank, and twenty little wreaths of light.',
  ] },

  // ---- the landmarks (section 6)
  { tags: ['gloaming-toast'], lines: [
    ['Late gold.', 'Toast. Ask the card.'],
    ['The card says toast.', 'The card\'s wrong.'],
    'Six lines, twenty tonnes a day. Squall eats a tonne a week and says it doesn\'t.',
    'Graders have the best eyes in Gloaming. Better than the painters. Don\'t tell the painters.',
    'Mind the tower. Everything falls anti.',
    'Half my day shift is in bed by nine. They toast its colour all morning.',
  ] },
  { tags: ['gloaming-rehearsal'], lines: [
    'Nine runs an afternoon. Same light for a forty-thousandth of the power, so nobody minds.',
    'Stand on the plank. Only the plank. Everything else in there is a wall.',
    'Don\'t tell the painter it\'s lovely. They know. Tell them where it drags.',
    ['Run seven, no changes. Run eight, no changes.', 'He\'ll leave nine blank. He always does.'],
  ] },
  { tags: ['gloaming-tea'], lines: [
    ['The dusk was better in my day.', 'It was not.'],
    'No thank you. I came for the cake.',
    'Wake him for the last waltz.',
    'Bid by the tier, not the seat. The seat\'s by lot.',
    'Downstairs they say we sell the dark. We sell a chair. The dark\'s free.',
  ] },
  { tags: ['gloaming-dusk'], lines: [
    'Tier eleven\'s the best seat. The weight\'s right for three hours.',
    'Silence through the green. Then they roar. You\'ll know when.',
    'We find a hundred cushions a night and one shoe. Always one shoe.',
    'No leaping on the stairs. At a third of a g a leap stays up a second and a half.',
  ] },
  { tags: ['gloaming-bowl'], lines: [
    'Up the stair. Toes over the edge. Don\'t jump. Step.',
    'Two seconds and a bit. It feels like five.',
    'The cross is a metre anti of the board. Aim for the board, land on the cross.',
    'Back to the stall. Here comes the gold.',
  ] },
];
