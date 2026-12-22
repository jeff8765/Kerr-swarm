// Kittiwake's overheard lines (shape as in src/content/chatter.js; matching in src/sim/people.js chatterFor).
// A line is a string; an exchange is [first speaker, second speaker]. The design's lines are copied as given; where it
// gives a three-part exchange, the first two parts are joined so the punchline stays with the second speaker.
//
// Tags: a region's id (common, shed, league, loft, terrace) is heard anywhere in a block of that region. The
// Day-sleeper quarters' id is 'night', which the chatter takes for the hour, so their lines carry the region's tag
// 'daysleeper' instead. Place ids ('kittiwake-looms', 'kittiwake-bench' ...) are heard in that place; 'city' anywhere in
// the generated city; 'station', 'hollow'. Any one place tag matching is enough, so region lines carry only the region.
export const CHATTER = [
  // ---- the station ring
  { tags: ['station', 'morning'], lines: [
    'Strip of jay bar today. Tie it on your bag, everybody does.',
    ['Guests always ask about flying first.', 'And then the laundry.'],
    'Lid on. The strip\'s yours. People tie them on their bags. You\'ll see.',
    ['Are those your only shoes?', 'Then look after them. Everything here is hired against your shoes.'],
  ] },
  { tags: ['station'], lines: [
    'Every tenth quay lamp is red. You count them coming in whether you mean to or not.',
    ['Turns since Booking Day, nine hundred million.', 'And most of us were not in any of them.'],
    'Look at the Turn Board, then look at the Ledger. Then look at the queue for the laundry cabs.',
    'Class Nights: both counts on the board. They take it down if it shows only one.',
    ['Deck 27, the Long Shed.', 'Follow the noise, they said.'],
    'Bulb back to the counter, love. They count them.',
  ] },

  // ---- the Hollow
  { tags: ['hollow', 'midday', 'kids'], lines: [
    ['Which anti do I roll?', 'The anti.'],
    'You land, then you roll anti. Anti. The other anti.',
  ] },
  { tags: ['hollow', 'midday'], lines: [
    'Don\'t walk on the cloth. It\'s thirty metres round. Walk round it.',
    'Forty strips of kingfisher on Green 3. You can see them from the far bank, they say.',
    ['Is that somebody landing up there?', 'Somebody\'s child. In a ring. Rolling the wrong way.'],
  ] },
  { tags: ['hollow', 'evening'], lines: [
    'Wait on the Waiting Lawn. They come down when they come down.',
    'Band opens at twenty-five to six. Look up and you\'ll see the net go out.',
  ] },
  { tags: ['hollow'], lines: [
    'Our turn, finally. Eight weeks since the last one, and it\'s bright at noon.',
    ['Hat?', 'Hat. It\'s bright at noon.'],
    'They pay the yards nothing for the drying. Full sun does it inside the hour.',
  ] },

  // ---- anywhere in the city
  { tags: ['city', 'evening'], lines: [
    'Allowance is at four hundred and twelve kilos and there\'s a second lathe on the slate again.',
    ['Class Nights: did you sign?', 'I signed the other one to keep it fair.'],
  ] },
  { tags: ['city', 'evening', 'kids'], lines: [
    ['I\'m your uncle, not your aunt.', 'Big aunt is for anyone who can\'t fly yet.'],
  ] },
  { tags: ['city', 'morning', 'elders'], lines: [
    ['Kittiwake children can\'t walk straight.', 'Mine walks fine. Flies like a wardrobe.'],
    ['Inner lane, tea in a bulb.', 'And the young ones go round us like water.'],
  ] },
  { tags: ['city', 'night'], lines: [
    'Rose ribbon on that door. Talk about the final tomorrow.',
  ] },
  { tags: ['city', 'morning'], lines: [
    'Hold the bulb level, the cab leans on the bends.',
    ['Night shift\'s out.', 'Mind your shoulders, they walk like they\'re still at the loom.'],
  ] },
  { tags: ['city'], lines: [
    'Aim wide, then. Mind the stair.',
    ['Been up this year?', 'I meant to. Then it was Booking Day again.'],
    'The court took nine minutes. Somebody brought a clock.',
  ] },
  { tags: ['city', 'day1'], lines: [
    'Class Nights closes tomorrow at eight. Read at nine, every turn desk.',
    'Small band at the bench tonight. It\'s Friday.',
  ] },
  { tags: ['city', 'day2', 'evening'], lines: [
    ['Count\'s at nine.', 'Every turn desk, every board. Both columns.'],
    'Four hundred thousand off this morning. You can feel the lofts holding their breath.',
  ] },
  { tags: ['city', 'day3'], lines: [
    'Final\'s at three. Long Shed Eleven and Heavyside. Bring a scarf.',
    'Our turn in the Hollow today. Then the washing.',
  ] },

  // ---- the bench
  { tags: ['kittiwake-bench', 'kittiwake-bench-shed', 'kittiwake-bench-league', 'kittiwake-bench-night', 'kittiwake-bench-terrace'], lines: [
    ['The bench soup\'s green today. Which green?', 'The green one.'],
    'The fabricator\'s doing a cradle hinge. Then a toy, nature not stated.',
    'Sign the slate for the lathe. Under a kilogram, after two.',
    ['Second lathe?', 'Lost by thirty-five. A recount was asked for and refused.'],
  ] },

  // ---- Common quarters (section 3, then section 10)
  { tags: ['common'], lines: [
    ['Have you got the night rate on?', 'I am not paying day kays for your spinball socks.'],
    ['She\'s eight. She can carry the shoes.', 'She can lose the shoes.'],
    ['I signed against. Then for, by mistake. They\'ve counted me twice.', 'Then you\'re both.'],
    'The court took nine minutes. Somebody brought a clock.',
    ['Your lining\'s showing.', 'It\'s meant to show.'],
    ['The bench soup\'s the green one today. Which green?', 'The green one.'],
    ['Second drum\'s sticking again.', 'It\'s eighty-six. Let it stick.'],
    ['I\'ll swap you my Hollow morning for two hours of ironing.', 'Done. You iron badly, I\'ve seen.'],
    ['He\'s through another pair. That\'s four since Booking Day.', 'Feet, mostly.'],
  ] },
  { tags: ['common', 'morning'], lines: [
    ['Soup\'s the green one.', 'It\'s always the green one on a Friday.'],
  ] },
  { tags: ['common', 'morning', 'elders'], lines: [
    'Kingfisher doors again. Three hundred years and nobody\'s suggested robin.',
  ] },
  { tags: ['common', 'evening', 'kids'], lines: [
    ['It lands in the ring every time.', 'Because it\'s the drum, not you.'],
  ] },
  { tags: ['common', 'evening'], lines: [
    ['Did you go up this year?', 'I meant to. Then it was Booking Day again.'],
  ] },
  { tags: ['common', 'night', 'elders'], lines: [
    ['Our Siri goes up Thursdays.', 'Mine goes up whenever she\'s asked not to.'],
  ] },
  { tags: ['common', 'midday', 'kids'], lines: [
    ['What\'s the fabricator doing?', 'A toy. Nature not stated.'],
  ] },

  // ---- Shed quarters
  { tags: ['shed'], lines: [
    ['Four looms and a stool. I\'ve had the same stool thirty years.', 'It\'s had you.'],
    ['Hear the shuttle on 18? Like a cough.', 'Tackler\'s under it.'],
    ['My grandson says I should go up once.', 'Once is how it starts.'],
    'Supper tin, labelled, left shelf. I don\'t know what more I can do.',
    ['What are we on this week?', 'Linings. It\'s always linings.'],
    ['Who\'s got the tin with the blue lid?', 'Everyone\'s got the tin with the blue lid.'],
    ['Goldfinch again. Nobody ever buys the grey.', 'We make so much of it, though.'],
    ['Match it to plate 41.', 'Plate 41 is a drawing of a bird. I\'m matching it to the cloth that matches the drawing.'],
  ] },
  { tags: ['shed', 'morning'], lines: [
    'Supper tins on the left, breakfast tins on the right, and nobody\'s honest about which is which.',
    ['Night shift\'s out.', 'Mind your shoulders, they walk like they\'re still at the loom.'],
  ] },
  { tags: ['shed', 'evening', 'elders'], lines: [
    'Three hundred and ninety-six times round this deck. I\'m going for four hundred before my knees decide.',
  ] },
  { tags: ['shed', 'midday', 'kids'], lines: [
    ['Don\'t stand under the drip.', 'I\'m standing anti of it. I\'m fine.'],
  ] },
  { tags: ['shed', 'evening'], lines: [
    'Darts at the change. Rank 40 owes me a game and a half.',
  ] },
  // the Long Shed itself
  { tags: ['kittiwake-looms', 'night'], lines: [
    ['Rank 18\'s coughing.', 'Fergal\'s under it.'],
    ['Is it four yet.', 'Ten past two. So don\'t.'],
    ['My lad says the cloth looks different from up there.', 'Different how? He didn\'t say. Flyers never say.'],
  ] },
  { tags: ['kittiwake-looms'], lines: [
    'No flying talk before four. It\'s on the slate.',
    'Tea at the change. The biscuits are rank 30\'s, so don\'t tell rank 31.',
    'Some of us like the floor. Speak for yourself, rank 51.',
  ] },

  // ---- League quarters
  { tags: ['league'], lines: [
    'Did you see that? Anti from halfway, and it floated in like a leaf.',
    ['He throws spinward every time, and it sinks every time.', 'He knows. He likes it low.'],
    'Flying\'s lovely. Nobody\'s ever won anything at it.',
    ['Heavyside by three, I\'d say.', 'You\'d say that at any score.'],
    'Bones day\'s Thursday. They\'ll weigh her and give her a sticker.',
    'My sister went up in the hall and came back saying aim wide about everything. I\'d asked for the salt.',
    'Heavyside are top and they\'ve had the Shield since the cot I\'m sitting on was made.',
  ] },
  { tags: ['league', 'evening'], lines: [
    'Lob it anti. Anti. You\'re throwing like it\'s the axis.',
  ] },
  { tags: ['league', 'morning'], lines: [
    ['Studs or soles?', 'Both, and before Sunday.'],
    ['Two broths, one for the coach, and he says no salt.', 'It\'s all salt. It\'s broth.'],
  ] },
  { tags: ['league', 'evening', 'kids'], lines: [
    ['Heavy side\'s ours. You stand anti.', 'I always stand anti.'],
    ['Spinball\'s just flying for cowards.', 'Say that to the heavy stand.'],
  ] },
  { tags: ['league', 'night'], lines: [
    ['Third again.', 'Third is a place. Third has a slate.'],
  ] },
  { tags: ['league', 'midday', 'elders'], lines: [
    'In my day we threw along the axis and were grateful.',
  ] },
  { tags: ['kittiwake-league', 'kittiwake-spinhall'], lines: [
    'Home on the heavy side, visitors anti. Neutrals stand at the end and say nothing.',
    ['Long Shed finals: fourteen. Won: three.', 'Enjoyed: fourteen.'],
  ] },

  // ---- Loft quarters
  { tags: ['loft'], lines: [
    ['Seventy degrees wide and she still hit the net.', 'She aimed at the hoop. Everybody aims at the hoop once.'],
    'Wrist to hip, sixty-one. She\'s grown two since Booking Day.',
    ['Have you signed?', 'Twice. Once for me, once for my daughter, who is six and very clear about it.'],
    'My mother\'s never been up. She says the floor\'s been very good to her.',
    ['It\'s only a bulb on the stair. It\'s got a lid on.', 'It\'s still on the stair.'],
    ['Is it the cutter\'s day off?', 'It\'s her day off and she\'s cutting anyway.'],
    ['Lining turned for five. It\'s the grey that\'s worn, not the robin.', 'The robin never wears. Nobody sees it.'],
  ] },
  { tags: ['loft', 'midday'], lines: [
    ['On the frame?', 'Where else. Wrist to hip, arms out, lie flat.'],
  ] },
  { tags: ['loft', 'evening'], lines: [
    ['Rail\'s half empty.', 'Band\'s open. Everybody\'s up.'],
    ['Ten million names and it\'s on the card.', 'Four hundred thousand off. We\'ll do it by Saturday.'],
  ] },
  { tags: ['loft', 'morning', 'kids'], lines: [
    ['Over and back.', 'I am going over and back. You\'re going over and sideways.'],
  ] },
  { tags: ['loft', 'night', 'elders'], lines: [
    ['Netside writes its boards before it\'s had its tea.', 'Netside writes its boards instead of tea.'],
  ] },
  { tags: ['loft', 'morning'], lines: [
    'Sleeves on the stair. Mind the wrists, they catch.',
  ] },

  // ---- Day-sleeper quarters (tagged by the region's tag 'daysleeper': see the note at the top)
  { tags: ['daysleeper'], lines: [
    ['Morning? It\'s four in the afternoon.', 'It\'s my morning.'],
    'Band shuts at 06:25, net in by 06:50, bed by half seven if the cab\'s quick.',
    ['Do you fly on your nights off?', 'On my nights off I lie very flat.'],
    ['Is the bakery open?', 'It\'s open for us. They bake for the crews first.'],
    ['Who\'s knocking?', 'Nobody. It\'s the shutters.'],
    'Seventeen years holding the line with a red lamp. I have seen a great many feet.',
  ] },
  { tags: ['daysleeper', 'night'], lines: [
    'Broth, two, lids on, it\'s the long walk to the wall.',
    ['Somebody\'s drifting at the 75.', 'Ulrike\'s got them. She\'s got a voice for it.'],
  ] },
  { tags: ['daysleeper', 'morning'], lines: [
    'Everybody else going to work, us going to bed. Feels like cheating every time.',
  ] },
  { tags: ['daysleeper', 'evening'], lines: [
    ['Morning? It\'s four in the afternoon.', 'Morning.'],
    ['Panel 2,207, one hole the size of a child. No child.', 'No child. Write it down.'],
  ] },
  { tags: ['daysleeper', 'midday'], lines: [
    ['Ribbon on the door. Quiet on the stair.', 'I\'m always quiet on the stair.'],
  ] },
  { tags: ['kittiwake-netloft'], lines: [
    'Knock on the table, not the curtain. Two asleep behind it.',
    'Tea when asked. Ask quietly.',
  ] },

  // ---- Terrace quarters
  { tags: ['terrace'], lines: [
    'I flew eighty years. Then one morning I thought, I know what it looks like.',
    'Half a g. I get out of a chair in one go up here. Down there it took two.',
    ['Your grandson\'s in the hall again.', 'He teaches. They pay him in turns. He\'s very rich in turns.'],
    ['Did the letter come?', 'It\'s on its way. Light is slow when you\'re waiting.'],
    'Light under her door again. Tomatoes, I\'d say.',
    ['I am not having the Class Nights conversation.', 'Good. Neither am I.'],
  ] },
  { tags: ['terrace', 'midday', 'elders'], lines: [
    ['Twenty-two pairs this week.', 'I did nineteen and a hem nobody will ever see.'],
    'Fourteen tomatoes this year. I am not saying who had the fourth.',
  ] },
  { tags: ['terrace', 'midday'], lines: [
    ['The urn\'s a hundred and twelve.', 'Tastes it.'],
  ] },
  { tags: ['terrace', 'evening', 'elders'], lines: [
    ['You tell me every evening you flew eighty years.', 'It was eighty years every evening.'],
  ] },
  { tags: ['terrace', 'morning', 'elders'], lines: [
    'Thread the needle standing. At half a g you can.',
  ] },
  { tags: ['terrace', 'night', 'elders'], lines: [
    ['My granddaughter\'s on a raft two light-years off and she says she flies there too.', 'Everybody says that.'],
  ] },
];
