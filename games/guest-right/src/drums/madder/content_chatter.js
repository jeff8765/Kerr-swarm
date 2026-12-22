// Madder: what is overheard (src/sim/people.js chatterFor), from content/drums/madder.md §3 and §10. A tag is a place id,
// 'city', 'station', 'hollow', a region's id or one of its tags, a time of day, day1..day3, kids, elders or any. An
// exchange is two lines, [first, reply]: the design's longer exchanges are split into pairs. Reds and the Count are kept
// to about a third of what is heard, as the design keeps them (twenty of its sixty).
//
// Region tags: vats (vatcourt, dyers), rootyards (rootyard, nightside), pegs (ordinary), waits (babies), blues (blue,
// aside), swatches (swatch, trade).

export const CHATTER = [
  // ---- the Vatcourts (§3.1)
  { tags: ['vats'], lines: [
    ['Which red?', 'Don\'t.'], ['I only asked.', 'Nobody only asks.'],
    'Sixty-five on the loop and not a degree over. Over seventy it goes brown and you\'ve made brick whether you wanted it or not.',
    'My arms have been this colour since I was nineteen. My mother\'s were the same. We look like a pair of tongs.',
    'She wants weld. In a red court. I said we\'ll talk about it when you\'re fifteen.',
    'Ochre sent back two hundred lengths. Said they were a shade off. They were a shade off. That\'s the annoying part.',
    'I\'m not cooking tonight. I\'ve been stirring all day. Somebody else can stir something.',
    ['Quoits Saturday, Hoist End against Dipwater.', 'Dipwater say the drift favoured us. It\'s the same drift.'],
    ['Whose turn at the steep room?', 'The works till Thursday. Then everyone. Bring your own alum.'],
    'New steel for vat four. Do you know what steel costs? I do now.',
    ['Lost my apron.', 'Is your name on the strap?'], ['Is your name on the strap?', 'It is now. On the new one.'],
  ] },
  { tags: ['vats', 'morning'], lines: [['Who hung brick on rail six.', 'Nobody hung brick. It was crimson. It went brick.'], 'Vat four is resting. It is not broken. It is resting.'] },
  { tags: ['vats', 'morning', 'kids'], lines: ['If you stand under the rails you get dripped on red.'] },
  { tags: ['vats', 'midday'], lines: ['Born twenty-seven this year. Twenty-seven. In this block. We had nine the year I came.', ['Tea?', 'Strong. I\'ve been at the hoist since six.']] },
  { tags: ['vats', 'evening', 'elders'], lines: ['Birthday tea for Ursula, a hundred and four. Bring a cup. She\'s got cake and no cups.'] },
  { tags: ['vats', 'evening'], lines: [['Choir\'s in the steep room tonight.', 'Because of the tiles.'], ['Because of the tiles.', 'Because of the tiles.']] },
  { tags: ['vats', 'night'], lines: [['Somebody\'s taken my lid.', 'They\'re all the same lid.'], ['They\'re all the same lid.', 'Mine had a dent.']] },
  { tags: ['madder-foldroom'], lines: [['Corners.', 'I\'ve got corners.'], ['I\'ve got corners.', 'You\'ve got three corners.'], 'Lengths to the far end. We\'re eating.'] },
  { tags: ['madder-cradle'], lines: ['Up it goes. Watch it lean. There. Now it hangs.', ['Stand spinward.', 'I am standing spinward.'], ['I am standing spinward.', 'Of the other one.']] },

  // ---- the Rootyards (§3.2)
  { tags: ['rootyards'], lines: [
    'Sweet, isn\'t it, the smell. Dry root. My partner says I smell of it in my sleep.',
    'Forty years lifting. Never worn a red thing in my life. Married in grey. She married in red. We matched, sort of.',
    'Up at four, lift till ten, sleep till three, wash at one. Don\'t ask me what day it is.',
    'Ochre grinds faster than us. They also grind slate, and we don\'t, so.',
    'Keep the difference, keep the difference. I\'d like to keep the difference between me and my bed.',
    'One sock. Every week. I\'ve stopped asking where they go.',
    'Shake your coat in the shed, not on the avenue. The avenue is somebody\'s front room.',
    ['Who left the crock at the shed door?', 'Ilunga. Don\'t tell Ilunga we know.'],
  ] },
  { tags: ['rootyards', 'morning'], lines: [['You smell of root.', 'Everyone in this street smells of root. You smell of root.']] },
  { tags: ['rootyards', 'evening', 'elders'], lines: ['The Count. Always the Count. Twenty years I lifted root and nobody asked me a thing about it.'] },
  { tags: ['rootyards', 'night'], lines: [['Wash bag?', 'On the step. It\'s half past.'], 'Quoits after the late shift. Bring a lamp. Bring a second lamp.'] },
  { tags: ['madder-washhouse', 'madder-wash', 'night'], lines: [
    ['Thumbs.', 'Thumbs.'], ['Okafor\'s cheating.', 'Okafor\'s dealing.'], ['Okafor\'s dealing.', 'Same thing.'],
    'Midnight. I said midnight. I\'ll say it till I\'m dead and then I\'ll haunt the petition.', 'Wake me at spin.',
  ] },
  { tags: ['madder-washhouse', 'madder-wash', 'night', 'kids'], lines: [['Is it one yet.', 'Go back to sleep.'], ['Go back to sleep.', 'Is it one now.']] },
  { tags: ['madder-washhouse', 'madder-wash', 'midday'], lines: ['Quiet in here till one. Then it isn\'t.', ['Machine forty-five?', 'In order. But sulking.']] },
  { tags: ['madder-rootshed'], lines: ['That\'s second-year. Feel it bend. Back in the bed with it.', 'Slower. It\'s not a race. Well. It\'s a bit of a race.'] },
  { tags: ['madder-rootshed', 'midday', 'kids'], lines: [['Can I turn the quern.', 'Slowly.'], ['Slowly\'s boring.', 'Slowly\'s the job.']] },
  { tags: ['madder-beetbroth', 'night'], lines: [['Same again.', 'It\'s one in the morning.'], ['It\'s one in the morning.', 'Same again, at the night rate.']] },
  { tags: ['madder-beetbroth', 'morning'], lines: [['Red.', 'It\'s broth.'], ['It\'s red broth.', 'Everything here is red broth.']] },

  // ---- the Pegs (§3.3)
  { tags: ['pegs'], lines: [
    ['Have you eaten?', 'At the board room.'], ['That\'s not eating, that\'s the Mill.', 'It\'s free.'],
    'Red jumper, red jumper, red jumper. I asked for green and they looked at me like I\'d asked for a sofa.',
    'My class is eleven. Eleven. I can learn their names in a morning. I\'ve had classes of thirty.',
    ['Bring the rice balls.', 'I brought them last week.'], ['I brought them last week.', 'You brought six.'],
    'He\'s on the derby again. A year. A whole year of that throw.',
    'Washing\'s in at one. I\'ll sleep after. I\'ll sleep at Booking Day.',
    ['Birthday on Saturday.', 'She says no fuss.'], ['She says no fuss.', 'Bring fuss.'],
    'Three thousand toys in the toy library and they still fight over the one with the bell.',
  ] },
  { tags: ['pegs', 'waits', 'morning'], lines: [['Whose sheets.', 'Tuesday\'s.'], ['It\'s Friday.', 'Then they\'re the block\'s.']] },
  { tags: ['pegs', 'midday', 'kids'], lines: [['Miss, there\'s a baby in the corridor.', 'There\'s a baby in every corridor this year. Sit down.']] },
  { tags: ['pegs', 'morning'], lines: [['Walk in, it says. I walked in.', 'Then you sat down for an hour like everyone else.']] },
  { tags: ['pegs', 'evening'], lines: [['Quoits tonight, the Pegs against the Swatches.', 'The Swatches have a woman who throws for the drift.'], ['The Swatches have a woman who throws for the drift.', 'So have we. He\'s asleep.'], 'Choir. In the laundry. The tiles help. Not as much as practice would.'] },
  { tags: ['pegs', 'night'], lines: [['Wash slot?', 'Tuesday, one o\'clock, machine nine.'], ['Lucky.', 'I\'m machine two hundred and eighty.']] },
  { tags: ['madder-whites'], lines: ['Shh.', 'Salt, a lemon and no talking.', 'It\'s white. It came in white. It goes out white.'] },
  { tags: ['madder-trialhall', 'evening'], lines: [['Pass the jook.', 'Lids up when it reaches you.'], ['It\'s reached me.', 'Then lid up.'], 'I voted no and I\'m eating it. That\'s democracy.'] },
  { tags: ['madder-trialhall', 'night'], lines: [['Keep the cook. I\'ll put my mark on yes.', 'You put it on no yesterday.'], ['You put it on no yesterday.', 'That was yesterday\'s dish.']] },
  { tags: ['madder-boardroom', 'city-hall'], lines: [
    'Lids on. It\'s free, it\'s the Mill\'s, the Mill is everybody\'s.',
    'Guest. Sit anywhere. Anywhere\'s fine, we\'ve got room, we\'ve had room for fourteen years.',
    'Read the board after. The board\'s not going anywhere. Well. One of them went.',
  ] },
  { tags: ['madder-boardroom', 'city-hall', 'midday', 'elders'], lines: [['Noodles again.', 'It\'s Tuesday.'], ['It\'s Tuesday.', 'It\'s been Tuesday for forty years.']] },

  // ---- the Waits (§3.4)
  { tags: ['waits'], lines: [
    'Fourteen years we waited. Fourteen. And the first thing he did was sick on my shoulder.',
    'My mother\'s eighty-one. She says she\'d given up on being a grandmother and taken up the flute. Now she does both.',
    'Keep the difference. Easy to say when your children are grown.',
    'We dyed the cot rose because everybody does. I wanted blue. Don\'t tell the Dye House.',
    'The pram\'s from Rue. Rue sent us a pram. Rue. Nobody in Rue\'s had a pram to spare in nine years.',
    ['Asleep?', 'Asleep.'], ['Don\'t move.', 'I wasn\'t going to.'],
    ['Has she slept?', 'Twenty minutes. A record.'],
    'Nursery two needs aunts. I went. I sang. They asked me back, which surprised everyone.',
  ] },
  { tags: ['waits', 'morning', 'elders'], lines: ['I\'m a grandmother. At seventy-nine. I\'ve taken up the flute.'] },
  { tags: ['waits', 'morning', 'kids'], lines: ['There are nine of us in my class and nine in every class, and twenty-seven in the nursery.'] },
  { tags: ['waits', 'midday'], lines: [['Somebody\'s pegged a nappy on my line.', 'Somebody\'s pegged a nappy on everybody\'s line.']] },
  { tags: ['waits', 'evening'], lines: [['Refill.', 'Keep.'], ['Six hundred and twelve.', 'I know the number, I was there.'], 'Fourteen draws. Fourteen. Don\'t tell me about the Margin.'] },
  { tags: ['waits', 'night'], lines: ['Lamps down a third after eight. I walked into the post again.', ['Shh.', 'I didn\'t say anything.'], ['I didn\'t say anything.', 'You said it loudly.']] },
  { tags: ['madder-pramhouse'], lines: [['This one\'s from Ochre.', 'Ochre had babies?'], ['Ochre had babies?', 'Ochre had ours.'], 'Listen. Squeak. Oil. Listen. No squeak. That\'s the job.'] },
  { tags: ['madder-steeproom'], lines: [['Rose.', 'Everyone does rose.'], ['Everyone does rose.', 'Then everyone\'s right.'], 'Mind the dial. Sixty-five and she means it.'] },

  // ---- the Blues (§3.5)
  { tags: ['blues'], lines: [
    'Green, green, greener, blue. Every time. I\'ve been watching it sixty years and it still makes me sit down.',
    'We stood aside in year three. They thanked us with a door. It\'s a very good door.',
    'Babies. Through the floor. All night. I\'m glad for them. I\'m glad for them very quietly with a pillow over my head.',
    'Red\'s a shout. Blue\'s a conversation.',
    'My grandmother dyed on this terrace. She never went below deck three hundred in her life. Said it smelt of root.',
    ['Is she trying?', 'At fifty-one.'], ['Good for her.', 'Yes.'],
    ['Stirred it?', 'No.'], ['No.', 'Good. Don\'t.'],
  ] },
  { tags: ['blues', 'madder-blue', 'morning'], lines: [['Second verse.', 'I know which verse it is.'], 'Lower, hold, lift. And don\'t talk to it.'] },
  { tags: ['blues', 'morning', 'elders'], lines: [['Red\'s for the Low decks. I\'ll say it if nobody else will.', 'Nobody else will.']] },
  { tags: ['blues', 'midday', 'elders'], lines: [['My grandmother never went below three hundred.', 'Your grandmother never went anywhere.']] },
  { tags: ['blues', 'midday', 'kids'], lines: [['It\'s green.', 'Wait.'], ['It\'s blue.', 'Told you.']] },
  { tags: ['blues', 'evening'], lines: [
    ['Babies through the floor again. Three, by the sound.', 'Two. One of them\'s a flute.'],
    ['Tea dance on Friday.', 'I don\'t dance.'], ['I don\'t dance.', 'Nobody up here dances. We stand near the music.'],
    ['The new one\'s in.', 'Which one.'], ['Which one.', 'The one everybody\'s pretending to have read.'],
  ] },

  // ---- the Swatches (§3.6)
  { tags: ['swatches'], lines: [
    'Choir red. That\'s what Carillon calls it. I\'ve sold them nine hundred bolts of choir red and never heard them sing.',
    'Guests. We\'ve had guests for a year. I still say "where are you from" like it\'s an accusation.',
    ['Ochre matched it in ten minutes.', 'Did they.'], ['They did.', 'Insufferable.'],
    'Four hundred colours on this wall and he wants a red. Of course he wants a red. He came to Madder.',
    'First wanderers went out this year. Our girl\'s in Squall. Says they surf. She fell off eleven times and stood up once.',
    'Lots signed, crates sealed, glide at four. Then tea. Then the next lot.',
    'Bring the thing itself. A description is not a colour.',
  ] },
  { tags: ['madder-swatchhall', 'swatches', 'midday'], lines: [['That\'s not rose.', 'It\'s rose to Lovage.'], ['It\'s rose to Lovage.', 'Lovage has never seen a rose.'], ['Kittiwake wants forty lengths of grey.', 'Grey.'], ['Grey.', 'They say it hides the wet.']] },
  { tags: ['madder-matcher'], lines: ['Twenty minutes for a red. For anything else, Ochre\'s one glide.', 'Hold still. Not you. The sleeve.'] },
  { tags: ['swatches', 'evening'], lines: [['Ochre sent the colour back. Said it was R4-18, not R4-17.', 'Was it?'], ['Was it?', 'Of course it was. They\'re never wrong.']] },
  { tags: ['swatches', 'night', 'elders'], lines: [['Quiz night. We lost the colour round to Ochre by one.', 'We always lose to Ochre by one.']] },
  { tags: ['swatches', 'station', 'morning'], lines: ['Tansy\'s in, with a sample book the size of a door.'] },

  // ---- anywhere in the city (§10)
  { tags: ['city'], lines: [
    ['Stand spinward.', 'I am spinward.'], ['I am spinward.', 'Of the other one.'],
    'Everyone gets dripped on once. That was your once.',
    ['It went pink.', 'Everything goes pink.'],
    ['Allotment fourteen\'s got beans again.', 'How.'], ['How.', 'Nobody knows. She won\'t say.'],
    ['Choir practice.', 'Is it good.'], ['Is it good.', 'It\'s loud.'],
    'Lost a peg. Found four. None of them mine.',
    'If the stair\'s quiet, whisper. If it isn\'t, whisper anyway.',
  ] },
  { tags: ['city', 'morning'], lines: [['Gallery two\'s shut, they\'re painting it.', 'What colour.'], ['What colour.', 'Grey. For a change.'], ['No number needed.', 'I know. I just like reading it.']] },
  { tags: ['city', 'morning', 'elders'], lines: [['Two boards last year, the row said, and Olek cried at both.', 'Three.'], ['Three.', 'He\'s planning a fourth.']] },
  { tags: ['city', 'night'], lines: ['Thumbs on buttons in ten minutes.', 'Green lights in every corridor. That\'s one o\'clock.'] },
  { tags: ['city-lobby', 'evening'], lines: [['Who\'s got the night slot on machine nine.', 'Me. And I\'m not swapping.']] },
  { tags: ['madder-rateroom'], lines: [['Night rate in four minutes.', 'I know. I\'ve got a clock.'], ['I know. I\'ve got a clock.', 'We\'ve all got a clock. We look at the board anyway.'], 'One till five. Not midnight. I know about the petition. Everybody knows about the petition.'] },
  { tags: ['city', 'day1'], lines: ['The Dye House is hanging every red it makes, all day. For Wednesday.'] },
  { tags: ['city', 'day2'], lines: ['Lot day on the Quaysides. Half the Swatches are down at the ring.', 'Last night in the square for the old board. Will you go?'] },
  { tags: ['city', 'day3'], lines: ['Shops shut at five. Everybody\'s going to Ring Two.', 'Count stew at seven. Bring a lid.', ['Are you going?', 'Everybody\'s going.']] },

  // ---- the station ring (§8)
  { tags: ['station'], lines: [
    'Broth and a rice ball, and the leaf. Eat the leaf.',
    ['Guests tonight forty-one thousand.', 'Is that a lot?'], ['Is that a lot?', 'It\'s our first year. It\'s all a lot.'],
    'Cried here. Will again. Somebody chalked it. Everybody agrees.',
  ] },
  { tags: ['station', 'morning'], lines: [['The 09:41\'s late.', 'The glide\'s never late.'], ['The glide\'s never late.', 'Then I\'m early.']] },
  { tags: ['station', 'evening', 'elders'], lines: ['Juno Kaczmarek, for Honora. Read it. That\'s mine.'] },
  { tags: ['station', 'day2', 'morning'], lines: ['Lot day. Buyers from along the row. Mind the crates.'] },
  { tags: ['station', 'day3'], lines: ['Tie it low. The top rail\'s for the ribbons.', ['Here it comes.', 'Don\'t cry.'], ['Don\'t cry.', 'I\'m not. It\'s the broth.']] },

  // ---- the Keel and the Hollow
  { tags: ['madder-settling'], lines: [['Pump three\'s knocking.', 'Pump three\'s been knocking since I started.'], ['Pump three\'s been knocking since I started.', 'Then it\'s nearly due.'], 'That\'s this week. Everybody\'s washing. Yours is in it.'] },
  { tags: ['hollow'], lines: [
    'The colour stops at the ponds. The lake is kept clear.',
    ['Walk along the line.', 'Why?'], ['Why?', 'Watch the lengths move. Nothing moves them but us.'],
    'Spinward along the shore and the gardens stop. Then it\'s lawns and quoits and nothing dyed at all.',
  ] },
  { tags: ['hollow', 'midday'], lines: [['My hour\'s Thursday at ten.', 'Mine\'s Sunday at five.'], ['Swap.', 'Never.']] },
  { tags: ['hollow', 'midday', 'kids'], lines: [['Why doesn\'t the washing move.', 'No wind.'], ['No wind.', 'What\'s wind.']] },
  { tags: ['hollow', 'morning', 'elders'], lines: ['Third year. Snap it. There. That\'s a root.'] },
  { tags: ['madder-gardens', 'evening'], lines: ['Stand about. Nobody\'s reading it. That\'s what the square is for.'] },
];
