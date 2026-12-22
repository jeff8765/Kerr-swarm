// Spelt's overheard talk (shape as in ARCHITECTURE.md "Content data"), from content/drums/spelt.md sections 3 and 10.

// Overheard lines. Tags (src/sim/people.js chatterFor): a place id, an area, a region id, a time of day, day1..day3,
// kids, elders, any. A region's lines carry only its id (and time and age), so they are heard only in its quarters.
// Lines from section 10 that name a kind of place are given twice: once on the region (heard now) and once on the
// place's id (heard where a later builder zones that place). Two-speaker lines are [A, B]; the design's longer
// exchanges are folded into two turns.
export const CHATTER = [
  // ---- Ovenside (sections 3.1 and 10): up at half past one, hatches at half past four, asleep by three
  { tags: ['ovenside'], lines: [
    'Seventy years I\'ve been up at two. The High decks can have somebody who sleeps.',
    'Knock the bottom. Hollow? Out. Not hollow? Back in. That\'s the whole of baking, and it took me ten years.',
    'Wanderer asked me for a heel of the raft loaf. I gave her a heel of the night loaf. She said it tasted of everywhere. It tastes of oven 4.',
    'Doors shut between loads. Heat is kays. My grandmother said it and Pell says it, and they never met.',
    'Oven 7 is down for an element. Six and eight are taking its loaves, and six and eight are cross about it.',
    'Thirty-seven of the guild said no to the High decks this month. Four said yes. The four are being teased.',
  ] },
  { tags: ['ovenside', 'night'], lines: [
    ['What time is it?', 'Ten past four. Then why are you talking.'],
    ['Oven six is sulking.', 'Ovens don\'t sulk. Then explain oven six.'],
    'Racks to the left, cloths on the bench, and nobody opens a door to look.',
    'Half past one. Kettle, clogs, peel. In that order, or the night goes wrong.',
    'The proving room\'s at twenty-seven. Somebody left the outer door again. I can tell by the crust.',
    'Two o\'clock and the arcade\'s the only street lit in the drum. I like that. I always have.',
  ] },
  { tags: ['ovenside', 'morning'], lines: [
    ['Morning.', 'Night. Is it? It is for me.'],
    ['Two night loaves and a bun for the little one.', 'Little one\'s twelve. Still little.'],
    ['First load out.', 'Knock it. Hollow. Rack it. Cloth. Next.'],
    'One bell. One. The Late Clock\'s asleep across the way.',
    'Cloth over every loaf out of the door. The air takes the heat before you\'re round the corner.',
    'Last three on the rack. Take two, leave one for the Kovalenkos.',
    'The crews are going home with loaves under their arms. That\'s the arcade working.',
  ] },
  { tags: ['ovenside', 'morning', 'elders'], lines: [
    'I\'ve walked home past this hatch for sixty years. Never once bought from it. Mine\'s on the other corner.',
    'The guild offered me the flat up top again. I said I\'d think about it. I thought about it between loads.',
  ] },
  { tags: ['ovenside', 'midday'], lines: [
    'Shh. It\'s one o\'clock. The whole arcade\'s asleep.',
    'Shh.',
    'Carts on rubber, please. There\'s a baker asleep behind every second door.',
    'Spinball at two, before bed. Sixteen Ovens won\'t turn up. They never do. They\'re asleep.',
    'Yesterday\'s at the back door, half price, after ten. Knock quietly.',
  ] },
  { tags: ['ovenside', 'midday', 'elders'], lines: [
    'Bakers before ten on the ovenstone. Everyone after. I\'m everyone, now.',
  ] },
  { tags: ['ovenside', 'evening'], lines: [
    'Asleep by three, child. The crews are asleep by now and they worked all night too.',
    'Blackout cloth on the glass. Asleep · 15:00 to 01:00. Mind the card.',
    'The baths are steaming for the bakers till two. After that, anybody.',
  ] },
  { tags: ['ovenside', 'evening', 'kids'], lines: [
    ['Why do we have to be in bed at seven?', 'Because your mother\'s up at two. That\'s everybody\'s problem.'],
    'Whisper. Mam\'s asleep behind that door, and Gran behind the next one.',
    'I knocked on the bakery door to see if it was hollow. I got told off.',
  ] },

  // ---- the Settles (sections 3.2 and 10): plainly ordinary, and where the player grew up
  { tags: ['settles'], lines: [
    ['Where have you been?', 'Laundry. Since when? Since the laundry.'],
    'Ours is on Kite Row this month. Eleven seconds by light. I read the card twice and then I read it to the kettle.',
    'I sowed my stake at eight. Crooked. It came up crooked. It was very good barley.',
    'She came home in road boots with four different mends on them and wouldn\'t take them off for a week.',
    ['Have you eaten?', 'Bread. That\'s not eating, that\'s Spelt.'],
    'Laundry rota again. Night price from one. Ovenside sets theirs at three in the afternoon, and we will not discuss it.',
    'Choir\'s eleven, and one of them is new and keen. Bring cough sweets for Ingo.',
  ] },
  { tags: ['settles', 'morning'], lines: [
    'Night loaf, half a dozen buns, and whatever\'s left that\'s not the heel.',
    ['Burn on the hand?', 'Baker. Sit down, then. We get six of you a morning.'],
    'You\'ve been away. You\'ve got the boots.',
    ['Sit on the ovenstone.', 'It\'s warm. It\'s the loop. Free. Sit.'],
    'Hatch at half past four on the way to the clinic. It\'s the only time I ever see the bakers awake.',
    'Bread bag on the hook, crock on the step. I\'m ready for the day and it\'s not five.',
    'Three loaves left at seven. I took the one with the hat.',
  ] },
  { tags: ['settles', 'morning', 'kids'], lines: [
    ['Feed it, then school.', 'It\'s not hungry. It\'s a starter. It\'s always hungry.'],
    'One spoon of flour, one of water. If you miss a day the ledger knows.',
  ] },
  { tags: ['settles', 'morning', 'elders'], lines: [
    'That crock\'s older than me, and I\'m a hundred and two.',
  ] },
  { tags: ['settles', 'midday'], lines: [
    'Washday tea dance is off. The urn\'s being mended. So is Morwenna.',
    'Spare bed in 5-14\'s made for their wanderer. Nobody is borrowing it. We know who has been borrowing it.',
    'Plot turn\'s ours on Thursday. Knee pads are at the school gate.',
  ] },
  { tags: ['settles', 'midday', 'kids'], lines: [
    ['My row\'s in plot block 17.', 'Mine\'s in 17 too. Everybody\'s is in 17. We\'re all eight.'],
    'Axis flies true, spin sinks, anti floats. And bread goes in a cloth.',
  ] },
  { tags: ['settles', 'evening'], lines: [
    ['Block court went over again.', 'How long? Eleven minutes. The third by leave. Both families came with cake.'],
    ['Kite Row. Eleven seconds by light.', 'Read it again. I\'ve heard it four times. Read it to me, then.'],
    'Three home this week on our stair. Hand lamps are signed out, all twenty-four.',
    'Choir at eight. We\'ve eleven, and Ingo.',
    'The card room\'s reading at seven. Bring a chair; the Lindgrens\' girl wrote from the far side.',
    'Nine o\'clock. Bed. Even the court knows it.',
  ] },
  { tags: ['settles', 'night'], lines: [
    ['Night price from one.', 'Ovenside sets theirs at three in the afternoon. Ovenside are mad. Ovenside are asleep.'],
    'Who\'s that on the stair at one? A baker. Go back to sleep.',
  ] },

  // ---- the Press (sections 3.3 and 10): the makers of the other thing, tired of being asked about loaves
  { tags: ['press'], lines: [
    'If one more person asks me about the raft loaf I\'m printing a book about it and making them read it.',
    'This sheet\'s been a book of letters, a book of maps, a grammar and a cookery book. Now it\'s poems. It\'s had a full life.',
    'A book\'s two hundred grams. Five kays new. That\'s why we lend them. That\'s why we remake them. That\'s why I have ink on my elbow.',
    'Herb Row reads our books and thinks of our bread. Write that down. Set it in twelve point.',
    'I bake on Sundays. Out of spite. It\'s a terrible loaf.',
    ['Proof it again.', 'I\'ve proofed it twice. Then it\'s got one left in it somewhere.'],
    'Lovage wants the cover in colour again. The answer is still no. It is a plain cover and they will love it.',
  ] },
  { tags: ['press', 'morning'], lines: [
    ['Bell at the hatch across the road.', 'Half past four. I hear it every morning. It\'s lovely. I hate it.'],
    ['Proof table\'s got the new edition on it.', 'Somebody\'s pencilled no beside every comma.'],
    ['Pell\'s spoon cards, two thousand. At cost.', 'He\'ll pay in loaves. We\'re all very well fed for a press.'],
    'Presses start at eight. Civilised. The rest of the drum has been up for three hours and is cross about it.',
    'A whole pencil is for people with something to say. You may have a stub.',
  ] },
  { tags: ['press', 'midday'], lines: [
    ['This sheet\'s been five books.', 'Which five? It doesn\'t say. It\'s very discreet.'],
    ['Read the first page aloud and it\'s yours.', 'It\'s a book of tide tables. Then read them nicely.'],
    'Hold the sheet by its edges. That one\'s been a love letter.',
    'Two thousand one hundred back for pulping, one thousand nine hundred and sixty bound. A hundred and fifty behind. Exactly right.',
    'Read it slowly. If you read the end first you\'re not reading.',
  ] },
  { tags: ['press', 'evening'], lines: [
    ['Herb Row called us the bread drum again.', 'Print a book about it. I\'ll print two.'],
    'The petition for lamps at six has three thousand names in this quarter. Nobody has taken it to Ovenside.',
    'Lost a composing stick with a line still in it. Please nobody read it out.',
    'We keep Sorrel\'s hours, more or less. In Spelt that makes us the night owls.',
  ] },
  { tags: ['press', 'evening', 'kids'], lines: [
    ['Can I have a pencil?', 'A stub. A whole one is for when you\'ve something to say.'],
    'I sorted type for an hour and they paid me in buns. I ate the buns and not the type.',
  ] },

  // ---- the Late Clock (sections 3.4 and 10): lamps up at half past seven, down at midnight
  { tags: ['late'], lines: [
    ['Half past four. Half past four. Who chose that.', 'The bakers. They could have chosen five.'],
    'I married in from Sorrel. They told me Spelt was early. I thought they meant keen.',
    'We lost the vote again. Thirty-eight to fifty-nine. Next year we\'ll lose it thirty-nine to fifty-eight.',
    'Pell\'s lovely. I\'ve met him twice, at a funeral and at a wedding. Both times he\'d been up since two.',
    'The baby woke at the hatch bell. All three bells. So did the baby\'s grandmother, who keeps the drum\'s hours out of loyalty.',
  ] },
  { tags: ['late', 'morning'], lines: [
    ['What time is it?', 'Half past four. Go back to sleep. I\'m on the late clock. So am I.'],
    ['Yesterday\'s heels, please.', 'Five of them? It\'s a big family and they all prefer yesterday\'s.'],
    'Yesterday\'s loaf is better. The crust\'s settled. That\'s what I tell myself at ten every morning.',
    'Asleep till half past seven. Yes, really. It\'s on the slate.',
    'Breakfast from half seven at the hall. The early blocks have had lunch.',
    'Crustholm\'s back door at ten. Half price. Better than today\'s. We have decided.',
  ] },
  { tags: ['late', 'midday', 'kids'], lines: [
    ['Is it morning yet?', 'It\'s eleven. Our morning or theirs?'],
    'The early children are at school already. We\'re only just up and we\'re winning at spinball.',
  ] },
  { tags: ['late', 'midday'], lines: [
    'Elevenses at eleven, like the name says. Nobody here has eaten breakfast at half four in their life.',
    'Cold noodles with yesterday\'s crust. Ten in the morning is the right hour for it, whatever Ovenside says.',
  ] },
  { tags: ['late', 'evening'], lines: [
    ['Thirty-eight to fifty-nine.', 'Better than last year? Last year was thirty-eight to fifty-nine. Then it\'s no worse.'],
    'Late supper at nine, second sitting half ten for the Keel. Nobody eats alone. Somebody eats very late.',
    'The rest of the drum\'s in bed. Listen. You can hear the whole of Spelt asleep.',
    'Flute on Thursday at ten. Children from the early blocks: go to bed.',
  ] },
  { tags: ['late', 'night'], lines: [
    ['Lamps down at midnight.', 'Whose midnight? Ours. Then I\'ve an hour.'],
    ['Second sitting\'s the Keel crew.', 'Save them the end table. They\'ve been staring at pumps since three.'],
    ['The band\'s bakers. They\'ve been up since Friday.', 'They\'re very good. They\'re very tired. It helps.'],
    'Dance till lamps down. The band\'s from Ovenside, and this is the only time they\'re awake enough to play.',
    'One flute, a small band, and the best-dressed people in the drum. Half past four can keep its bread.',
  ] },

  // ---- the Seed Rows (sections 3.5 and 10): they grow the grain, and say the bread has none in it
  { tags: ['seedrows'], lines: [
    'Ninety-one varieties in my block of plots. Most of Spelt couldn\'t tell you what a stook is.',
    'Night loaf\'s starch and gluten. Grand. Good bread. Not one grain in it. I say it every morning and I buy one every morning.',
    'Every eight-year-old in Spelt sows a row. Then they go off and forget. Then they come home at twenty-one and want to see it.',
    'Somebody in Carillon gets married with a handful of this. I like that. I\'ll never meet them.',
    'Lawn. They want lawn. Sorrel has seven square kilometres of lawn. Let them go and lie on Sorrel.',
    'Pell buys a sack every harvest and comes up for it himself. Twenty-five kilos. He carries it like a child.',
  ] },
  { tags: ['seedrows', 'morning'], lines: [
    'Full noon at seven. My knees know what time it is before I do.',
    ['Full noon at seven. Hat.', 'I\'ve got a hat. That\'s a scarf. It\'s a hat today.'],
    ['Sleeve on that sickle.', 'It\'s blunt. It\'s not blunt. Sleeve on.'],
    ['The bread\'s got no grain in it.', 'You say that every morning. Every morning it\'s true.'],
    'Volunteers at six, pavilion 41. Knee pads at the shed. Bring a hat.',
    'If your child\'s stake has fallen over, do not push it in yourself. The number is on the bottom.',
  ] },
  { tags: ['seedrows', 'midday', 'kids'], lines: [
    ['Ninety-one sprouted.', 'Count again. Ninety-two. Count again. Ninety-one.'],
    'Don\'t breathe on the trays. You\'re warmer than the room.',
  ] },
  { tags: ['seedrows', 'midday'], lines: [
    'Four point one tonnes threshed. Point four one kept for seed. The rest out through the Gate for other people\'s weddings.',
    'Somebody left a jar of grain on the Seed Stair for luck. It\'s on the register as jar, gift, unknown.',
  ] },
  { tags: ['seedrows', 'evening'], lines: [
    'Tea dance after harvest. Lift your partner. They won\'t mind. They\'ll be stiff.',
    'Thirty-six in a hundred for lawn. Sixty-one for the plots. We say it gently and often.',
  ] },
  { tags: ['seedrows', 'evening', 'elders'], lines: [
    'Somebody in Carillon got married with my barley. I\'ll never know who. Best thing I ever grew.',
    'Sixty harvests on these knees. They creak in emmer and they sing in rye.',
  ] },

  // ---- the Given-Back (sections 3.6 and 10): the High decks the bakers turned down
  { tags: ['givenback'], lines: [
    'The guild offered it to a man of ninety-three. He said he\'d think about it. He thought about it for four minutes, between loads.',
    'I taught seventy years. Never baked a loaf. I live in a baker\'s flat, and the baker\'s very welcome to visit.',
    'Half a g. I can lift my grandson. I could not lift him at the rim when he was two.',
    'They call it the Given-Back. We call it upstairs.',
    'My wife was a baker. She took the flat for me. She still goes down at two. I make the tea when she comes up.',
    'Ninety-eight and I won a draw. First thing I ever won. I\'d entered every one since I was ninety.',
  ] },
  { tags: ['givenback', 'morning', 'elders'], lines: [
    'Four decks to the plots, at half a g. I do it in eight minutes. I used to do it in four. I used to be eighty.',
    ['Bread cart\'s late.', 'It\'s Thursday. The baker was talking to Pell.'],
    'Our hour on the floor is Tuesday at five. The plots at dawn cost nothing but getting up, and we\'re up.',
    'The four bakers on our stair go down at two. We hear the lift. We\'re up as well. We\'re ninety-five.',
  ] },
  { tags: ['givenback', 'morning'], lines: [
    'He was a baker. He took the flat for her. He still goes down at two and she has the tea ready at nine.',
    'Breakfast from six here. Half past four is for the young and the bakers.',
  ] },
  { tags: ['givenback', 'midday', 'elders'], lines: [
    'Second draw. I\'d entered every one for eight years. They give you a cake.',
    'Who keeps the stair lamps lit, the block or the plots? Court on Thursday. Again.',
  ] },
  { tags: ['givenback', 'evening', 'elders'], lines: [
    ['Lift me.', 'At your age? At half a g, at any age.'],
    'Two square metres of light, and a tomato vine. I pay for it every day and look at it every hour.',
    'We sing the reapers\' song a tone lower than the reapers, for our knees.',
  ] },
  { tags: ['givenback', 'evening'], lines: [
    'Reading aloud for a room, two hours a week. The tenant must not read in a baker\'s voice.',
  ] },

  // ---- anywhere in the city (section 10's "any" lines)
  { tags: ['city', 'morning'], lines: [
    ['Up to the plots?', 'Down to the ovens. At this hour? This is the hour.'],
    ['Lamps up.', 'Already? Half past four. Every day for six hundred years. You\'d think we\'d notice.'],
    ['Heel of the raft loaf?', 'That\'s Pell\'s, love. This is oven 4. It tastes of oven 4.'],
    'You\'ve been away. You\'ve got the face.',
  ] },
  { tags: ['city', 'morning', 'kids'], lines: [
    ['Is that a wanderer?', 'That\'s my cousin. She\'s been to fifty-one places. She told me. Twice.'],
    ['Axis flies true, spin sinks, anti floats.', 'And bread? Bread goes in a cloth.'],
  ] },
  { tags: ['city', 'midday'], lines: [
    ['Pell\'s?', 'Deck 17. Ovenside. You can\'t miss it. Follow the wanderers.'],
    ['Have you eaten?', 'Bread. That\'s not eating. That\'s Spelt.'],
    'Bakers\' hour, this. Go on, the steam\'s for them till two.',
    ['Where\'ve you been for a year?', 'Everywhere. And? The baths are warmer here.'],
  ] },
  { tags: ['city', 'evening'], lines: [
    ['Nine o\'clock. Bed.', 'It\'s still light in the court. It\'s lamps. Bed.'],
    ['Home this week, the Kalnins boy.', 'From where? Quill Row. He\'s brought a crock and a beard.'],
    ['Spelt\'s lamps are up at half past four. I\'ve told every drum on the far side.', 'What did they say? Why.'],
    ['Choir\'s at eight.', 'We\'ve eleven. We\'ve eleven and Ingo.'],
    'Cellars shut at eight. Everybody\'s in bed by nine. The gin knows it.',
  ] },
  { tags: ['city', 'evening', 'kids'], lines: [
    ['What will you do now you\'re home?', 'I don\'t know. My sister said that. Then she went again.'],
  ] },
  { tags: ['city', 'night'], lines: [
    'Night price from one, and the bakers\' whites on at three in the afternoon. This room never sleeps either.',
    ['Who\'s that up at one? A baker. Who\'s that still up at one?', 'The Late Clock. And that one\'s the Keel. Go to sleep.'],
  ] },

  // ---- the station ring: homecomings in the dark, the night crews going home, guests from everywhere
  { tags: ['station'], lines: [
    ['Capsule from Herb Row.', 'Whose is it? Larkgarth\'s. Look, the table\'s here with lamps.'],
    ['Spoon. Through the Gate. Then the library. Then the mother.', 'I know. Everybody knows. I still say it.'],
    'Where did you sleep last? Then you\'re on guest-right. Three nights, and the Mill table\'s free.',
    'Lamps up at half past four. Yes. We know. That\'s chalked on the pier, and it\'s signed.',
    'Home today, two thousand six hundred and fifty-eight. Watch it. It ticks when somebody signs.',
    'Broth and a crust. You dip it.',
    'If you\'ve a spoon, Pell\'s is on deck 17. The Gate reads it first.',
  ] },
  { tags: ['station', 'morning'], lines: [
    'Hand lamps off one at a time as the ring comes up. That\'s how a homecoming ends.',
    'The night crews are off the platforms and going home with loaves. Somebody\'s just come home the other way.',
    ['Why is everyone standing on the platform in the dark with lamps?', 'Somebody\'s coming home. Stand back and look. Everybody does.'],
    'Since Two says twenty-two million loaves. It\'s not five o\'clock.',
    'They don\'t say welcome. They say there you are. It means the same, and longer.',
  ] },
  { tags: ['station', 'night'], lines: [
    'Ten minutes to lamps. Light yours now, so it\'s the first thing they see.',
    'Twenty-four lamps signed out of one card room. That\'s a big table.',
  ] },

  // ---- the Hollow: the trial plots at harvest
  { tags: ['hollow'], lines: [
    'Sleeve on, cut low, lay it in your arm, pass it back.',
    'Your back\'ll tell you it\'s half a g. Your knees won\'t.',
    'This lot\'s going to a naming in Squall. Somebody\'s baby gets a handful of what you just cut.',
    'Grain falls, chaff floats. At half a g they both take their time.',
    'Two hundred and ninety-six blocks of somebody\'s rows. Look up. Somebody\'s reaping over your head.',
    'A field, not a park. The lawn people want a third of it. Thirty-six in a hundred. They lost.',
    'Count down the rows from the stake. Seventh row is the seventh child.',
  ] },
  { tags: ['hollow', 'morning'], lines: [
    ['Reaping\'s round past the lake by Thursday.', 'And done on the far side? Done on the far side. Look up.'],
    'Plot turn, blocks thirteen to eighteen. Volunteers sign at the post. Knee pads in the box.',
    'Full noon at seven. Hat.',
    'Somebody\'s started the song. Low. Keep it low, it\'s a long strip.',
    'Children floating ears of grain down the rill. Dead straight. Nothing pulls them sideways along the axis.',
  ] },
  { tags: ['hollow', 'morning', 'kids'], lines: [
    'Seventh row. That\'s mine. I counted twice.',
    'Wenonah says my row\'s straighter than the one before. Don\'t tell anybody she said.',
  ] },
  { tags: ['hollow', 'midday'], lines: [
    'Reapers rest under the first apple. The apples are for weddings. Rest anyway.',
    'Spoons in, heels out. The crates go down at noon.',
    'Where have you slept? That\'s what the queue at the bakehouse door asks. Everybody answers.',
  ] },
  { tags: ['hollow', 'evening'], lines: [
    'Path lamps on. Floor shuts at eight and the machines come out to water.',
    'The reaping line from across the drum looks like a stitch. A gold one.',
  ] },

  // ---- places a later builder zones (section 10's lines by kind of place; each is also on its region above)
  { tags: ['spelt-crockhall', 'morning'], lines: [
    ['Feed it, then school.', 'It\'s not hungry. It\'s a starter. It\'s always hungry.'],
    'That crock\'s older than me, and I\'m a hundred and two.',
    ['Proof table\'s got the new edition on it.', 'Somebody\'s pencilled no beside every comma.'],
    'He was a baker. He took the flat for her. He still goes down at two and she has the tea ready at nine.',
    'Home this week, are you. Sit at the end. They\'ll stand. Let them.',
  ] },
  { tags: ['spelt-crockhall', 'midday'], lines: [
    ['Have you eaten?', 'Bread. That\'s not eating. That\'s Spelt.'],
    'Lid on. Broth\'s free. Bread\'s on the board.',
  ] },
  { tags: ['spelt-hatch', 'morning'], lines: [
    ['Two night loaves and a bun for the little one.', 'Little one\'s twelve. Still little.'],
    ['Yesterday\'s heels, please.', 'Five of them? It\'s a big family and they all prefer yesterday\'s.'],
    ['Heel of the raft loaf?', 'That\'s Pell\'s, love. This is oven 4. It tastes of oven 4.'],
    'Morning. Loaf?',
    'Last three. Take two, leave one for the Kovalenkos.',
  ] },
  { tags: ['spelt-nightbake', 'night'], lines: [
    ['Oven six is sulking.', 'Ovens don\'t sulk. Then explain oven six.'],
    'Ten ovens, three decks each, thirty loaves a deck. Do the sums and go to bed.',
  ] },
  { tags: ['spelt-nightbake', 'morning'], lines: [
    ['First load out.', 'Knock it. Hollow. Rack it. Cloth. Next.'],
    'We don\'t make the raft loaf. Pell makes the raft loaf. We make breakfast.',
  ] },
  { tags: ['spelt-ovenhall'], lines: [
    'Crews at the front, they eat fast.',
    'Oven four\'s free. Book it on the slate. Don\'t open the door to look.',
    'Hollow. Good. Ugly, but hollow.',
  ] },
  { tags: ['spelt-cardroom', 'evening'], lines: [
    ['Kite Row. Eleven seconds by light.', 'Read it again. I\'ve heard it four times. Read it to me, then.'],
    ['Where has she slept?', 'Everywhere. Read the next one.'],
  ] },
  { tags: ['spelt-printworks'], lines: [
    ['This sheet\'s been five books.', 'Which five? It doesn\'t say. It\'s very discreet.'],
    ['Pell\'s spoon cards, two thousand. At cost.', 'He\'ll pay in loaves. We\'re all very well fed for a press.'],
    'Five kays new, a book this size. So we lend them and remake them.',
  ] },
  { tags: ['spelt-paperworks', 'evening', 'kids'], lines: [
    ['Can I have a pencil?', 'A stub. A whole one is for when you\'ve something to say.'],
  ] },
  { tags: ['spelt-latehall', 'night'], lines: [
    ['Second sitting\'s the Keel crew.', 'Save them the end table. They\'ve been staring at pumps since three.'],
    ['The band\'s bakers. They\'ve been up since Friday.', 'They\'re very good. They\'re very tired. It helps.'],
    'We eat when the rest of Spelt\'s asleep. It\'s very peaceful.',
  ] },
  { tags: ['spelt-seedroom', 'midday', 'kids'], lines: [
    ['Ninety-one sprouted.', 'Count again. Ninety-two. Count again. Ninety-one.'],
  ] },
  { tags: ['spelt-stakes', 'morning'], lines: [
    ['Sleeve on that sickle.', 'It\'s blunt. It\'s not blunt. Sleeve on.'],
    'Pads, love. The plots are kind but the ground\'s hard.',
  ] },
  { tags: ['spelt-proving'], lines: [
    'Finger test. In, out, count two. If it fills back by two, it\'s ready.',
    'Both doors shut. The warmth is the loop\'s and costs nothing. Letting it out costs everybody.',
  ] },
  { tags: ['spelt-dayrest'], lines: [
    'Shh.',
    'Bunk four. Clogs in the rack.',
  ] },

  // ---- the landmarks (section 6): heard where their builders zone them
  { tags: ['spelt-bakehouse'], lines: [
    'Wanderers. Leave a spoon. Take a heel for the road.',
    'Sixty raft loaves and three thousand of the other. The crews come for the three thousand.',
    'Half the spoons are lies. That one\'s the truest lie in the room.',
    'Through the Gate first. Then the strain library. Then the mother.',
  ] },
  { tags: ['spelt-bakehouse', 'morning'], lines: [
    ['Morning.', 'Night. Is it? It is for me.'],
    'Cloth over every loaf. The air takes the heat off it before you\'re round the corner.',
  ] },
  { tags: ['spelt-blend'], lines: [
    'The chutes lean a metre and a half spinward. It is not the fitters.',
    'Sixty-nine thousand bakeries, and every one has its flour by two. Late: nought.',
    'Half the spoons are lies. We read the half.',
  ] },
  { tags: ['spelt-press'], lines: [
    'That sheet was a book of maps. Now it\'s poems. It\'s had a full life.',
    'Herb Row thinks we\'re the bread drum. Herb Row reads our books in bed.',
  ] },
  { tags: ['spelt-press-return'], lines: [
    ['Read the first page aloud and it\'s yours.', 'It\'s a book of tide tables. Then read them nicely.'],
    'Reprieved.',
  ] },
  { tags: ['spelt-loaf', 'morning'], lines: [
    'Sleeve on, cut low, lay it in your arm, pass it back.',
    'This lot\'s going to a naming in Squall. Somebody\'s baby gets a handful of what you just cut.',
  ] },
  { tags: ['spelt-seeds'], lines: [
    'It\'s a library you can eat, if you\'re very patient and very hungry.',
    'Learning to stop: walk, walk, plant both feet, lean back. Again.',
    'Every jar\'s twenty children\'s rows. We keep them twelve years, then the jar goes back to the plots.',
  ] },
];
