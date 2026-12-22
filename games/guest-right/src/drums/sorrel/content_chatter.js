// Sorrel's overheard lines (shape as in src/content/chatter.js; matching in src/sim/people.js chatterFor).
// A line is a string; an exchange is [first speaker, second speaker]. The design's sixty (section 10) and each region's
// six (section 3) are copied as given; where it gives a three-part exchange, the first two parts are joined so the
// punchline stays with the second speaker. Fixes: line 40's "He'd" is "She'd" (the notice gives Alder Mott as "her");
// line 15's "Ring Two manners" stays, since Station Ring Two is where Sorrel caught them.
//
// Tags: a region's id (arcades, bonedecks, doorsteps, crewrows, benches, hazels, ups) is heard anywhere in a block of
// that region. Place ids are heard in that place ('city-hall' is any generated Mill hall until the lidhall lot is built);
// 'city' anywhere in the generated city; 'station', 'hollow'. Any one place tag matching is enough; an hour tag
// (morning, midday, evening, night) or kids / elders narrows it.
const HALLS = ['city-hall', 'sorrel-lidhall', 'sorrel-lidhall-day', 'sorrel-lidhall-doorsteps', 'sorrel-lidhall-crew', 'sorrel-lidhall-canteen',
  'sorrel-lidhall-quiet', 'sorrel-lidhall-tea', 'sorrel-tidesteps-hall'];
const STREETS = ['city-avenue', 'city-street'];

export const CHATTER = [
  // ---- the station ring and the inns
  { tags: ['station', 'morning'], lines: [
    'Peppery, they call it. Peppery is what we call it. Chervil calls it a crime.',
    'Lid on till you\'re on the platform, then lid back here. We count them.',
    ['Is that the board?', 'That\'s the Turns Board. Everything else is on the cab list.'],
  ] },
  { tags: ['station'], lines: [
    ['Three to a cab back from Chervil.', 'An hour pays twice there and it costs you your evening.'],
    'Gone up since Sunday, fifteen thousand. It\'s a good line to be on.',
    ['Is ours on the board?', 'Deck 141, the twenty-third. Twelve to six. The lawns will be full.'],
    'Lost four lids this year, all to Lovage. Not that I\'m counting. I am counting.',
    'Thursday evening. Everybody in Chervil comes home at once and so does half of Rue.',
  ] },
  { tags: ['sorrel-tablesinn', 'sorrel-chalkstair', 'sorrel-guestinn'], lines: [
    'Chalk\'s in the tin. Your name, your drum, nothing else.',
    ['Spell it properly.', 'The last Spelt didn\'t.'],
    'Supper at seven, under a lid. It comes up from the Mill hall.',
    'There\'s a Kittiwake asleep on the stair again. Step over. They don\'t mind.',
  ] },

  // ---- the Hollow
  { tags: ['hollow', 'morning'], lines: [
    'The elders are in. Look, all the way to the Robe House. Nobody hurries.',
    'Brush crews are up the ladders already. Bee doesn\'t sleep in blossom week.',
    'Robe, then broth, then talk. Lids on the cups.',
  ] },
  { tags: ['hollow'], lines: [
    'Six hours every eight weeks. Three-quarters of an hour a week, if you\'re fair about it.',
    'Spinward every stride\'s a tenth heavier on deck 201. Here it\'s three in a hundred. My knees can tell.',
    ['Swap you my dawn for your dusk.', 'I want to see the far bank go dark.'],
    'Kite Field\'s full. Somebody\'s Hour has brought every kite it owns.',
    'Waves come in slow and tall at half a g. You can watch one coming for a long time.',
  ] },
  { tags: ['hollow', 'evening'], lines: [
    'The lamps on the Lamp Walk are coming on. That\'s the back of the drum telling you it\'s time.',
    'Guest Tiers are full tonight. Three weddings on the Third. You can see the tables from here.',
  ] },
  // ---- the Arcades
  { tags: ['arcades'], lines: [
    ['Six times the court. Seven on Thursday. Unless the terraces turn out.', 'They never turn out. They\'re on the terraces.'],
    'We\'ll be old. Pass the lid.',
    'My gran\'s on the bench every morning. Third from the end. She says it\'s the second, she\'s counting the brass.',
    ['Trolley\'s slow.', 'The trolley\'s always slow. That\'s what it\'s for.'],
    ['Have some Nine. You look peaky. I am peaky.', 'Then have two.'],
    'Swapped our turn for a dusk. The children wanted to see the far bank go dark.',
    'He\'s relining it blue. Everybody\'s blue this year. Next year we\'ll all be sorry.',
    'My gran gave me her turn. I gave it to Mo. Mo gave it back. Now nobody knows whose it is.',
  ] },
  { tags: ['arcades', 'morning'], lines: [
    'Lid on. It\'ll be cold before you\'ve found a seat.',
    'The trolley\'s faster than walking anti, and slower than walking spin. Explain that.',
    'First two pears to the oldest and the newest. Newest is three days old. She can\'t eat it. Her mum will.',
  ] },
  { tags: ['arcades', 'midday'], lines: ['Ladle wants us at half twelve. She means twelve.'] },
  { tags: ['arcades', 'evening'], lines: ['We voted the pears again. Of course we did. They\'re older than the vote.'] },

  // ---- the Bone Decks
  { tags: ['bonedecks'], lines: [
    'Six hours in eight weeks, and ours fell on a dusk. She\'s nine. She\'s never seen the lake in the light.',
    ['Grandad\'s bringing his spare hours down on Sunday. He said that at Knotnight.', 'He means it at Knotnight.'],
    'Let out twice, handed down once, and he\'s grown out of them in a week.',
    'I signed the Morning. My mum swims every day. We don\'t do Sundays any more.',
    ['Bone day tomorrow. Is that the heavy one?', 'It\'s all heavy, love. Tomorrow\'s heavier.'],
    'Two kids, one room, one measuring wall, and a pencil.',
    'She\'s grown four centimetres and lost the bone for one. Rim days, then.',
    'I signed the Morning. I\'d sign it twice if they let you.',
    'Heron fourteen, Badger eleven. Badger will say the floor was tilted.',
  ] },
  { tags: ['bonedecks', 'kids'], lines: [
    ['Spin sinks, anti floats, axis flies true. Say it again.', 'Spin sinks...'],
    'Spin sinks, Kit. Spin SINKS. Throw it anti.',
  ] },
  { tags: ['bonedecks', 'morning'], lines: [
    'Bone day Thursday. I\'ve told her the clinic has toffee.',
    'Floor\'s warm. Socks on. Shoes on the mat. Baby on the floor.',
  ] },
  { tags: ['sorrel-barrel', 'sorrel-ballhall', 'sorrel-spinpitch'], lines: [
    'Axis flies true. Spin sinks. Anti floats.',
    'Small and throws anti, that\'s the one you want.',
    'Spinward\'s for showing off. It dives.',
    'That went in the Heavy Stand. That\'s a spin throw. Everyone does that first.',
  ] },

  // ---- the Doorsteps
  { tags: ['doorsteps'], lines: [
    ['In Lovage I\'d have bought it. Bought what?', 'The lake. An hour of it. With a bow on.'],
    'Two days in Chervil is four days here. And I come home and nobody makes me sit next to anybody.',
    'My great-gran came through the refuge desk. Two hundred years and we still bring the cake.',
    'There\'s no queue for going up. You just wait. My mother can\'t get over it. She\'s from Rue.',
    'Three to a cab, and I always get the woman with the flute case.',
    ['Gone down, she says. He\'s not gone down, he\'s at the station.', 'Don\'t say gone down. Say at the station.'],
    'In Lovage I\'d have had my lake by forty. I\'d have paid for it, mind.',
    'The Last Table had a whole kitchen today. The menders took the hinges before it touched the ground.',
  ] },
  { tags: ['doorsteps', 'evening'], lines: [
    ['Sit there.', 'That\'s Ring Two manners. You\'ll get used to it.'],
    'Three to a cab back from Chervil. An hour pays twice there and it costs you your evening.',
  ] },
  { tags: ['doorsteps', 'night'], lines: ['Two bottles home, duty free. Shh. Wave me off.'] },
  { tags: ['doorsteps', 'morning'], lines: ['Cake on the refuge desk, first thing. Gran made two. One\'s for the desk.'] },
  // ---- the Crew Rows
  { tags: ['crewrows'], lines: [
    'Out Monday. Back Monday. Six of us. The same six for eleven years.',
    'My gran was a back crew. Went up at ninety-two. Says the lake\'s lovely and the sled was lovelier.',
    'Both boots on the step. He\'s home.',
    'Dose queue. Say that to my face at the Bruise, with the old crews listening.',
    'Six bowls. Six spoons. One pot. If you\'re seven, somebody\'s on the lid.',
    'We sing loud because there\'s nothing to hear out there. Not a fan, not a lid. Nothing.',
    'Seven weeks on the panels. I want a bath and a lid on everything.',
    'One boot on the step means out. Don\'t knock. Don\'t water the plants, either, Ilka does it.',
    'Wheel drill tonight. Bring gloves, the second wheel bites.',
  ] },
  { tags: ['crewrows', 'morning'], lines: ['Six of us out, six of us back. Count them at the gate. Always count them.'] },
  { tags: ['crewrows', 'evening'], lines: [
    'The dose queue, they call it. I\'ll be on the Bench at ninety-two and they can call it what they like.',
    'Louder. They\'re out on the panels this week. They can\'t hear us, so sing it for them.',
  ] },

  // ---- the Benches
  { tags: ['benches'], lines: [
    'Older and better, that\'s the Hospital\'s line. Works on chairs.',
    'She asked for another year. Fourth time. She says the work\'s downstairs and the stairs are fine.',
    'A new sofa\'s forty-six days of a wallet. The remake\'s ten. And you sat on the old one at your gran\'s.',
    'Hem weight for the Third. A dress floats at a third of a g, love. You want it to come down when you do.',
    ['Lid\'s dented.', 'Lids are meant to be dented. You can tell it\'s been used.'],
    'Blue again this season. Last year blue. The year before, moss. I\'m putting my money on blue.',
    'Chair Hospital says three weeks. Older and better, they said. Older, anyway.',
    'We took Gran\'s sofa apart together. If we can do that we can do the rest.',
    'Lampwrights are on strike again. Not really. They\'re just slow.',
    'That\'s my lid. Number forty-one. The dent\'s from the Eleven Days, my dad says.',
  ] },
  { tags: ['sorrel-organ'], lines: [
    'Children at the front. Adults behind. Moth at the back, standing, voting.',
    'Asked for another year. They said yes. Means I can finish the pipes.',
    'People stop walking here. Please stop walking here.',
  ] },

  // ---- the Hazels
  { tags: ['hazels'], lines: [
    'We gave our turn to the Bone Decks again. They sent a cake. It was quite loud.',
    'They can keep their lamp-dawn on the lake. I have a wood. I go down at seven and there\'s a bench and nobody on it.',
    ['Shh. I\'m only turning a page.', 'Turn it softer.'],
    'Lovage says dim like it\'s a bad word.',
    'The bright court lost three hundred and ninety-one to two thousand. They ask every four years. They\'re very nice about it.',
    'My mother sits on the bench every morning. I\'ve never been. She tells me about it at supper, which is plenty.',
    'Wood two thousand one hundred and sixteen. Bright court three hundred and ninety-one. We read the result very quietly.',
    'Did you bring the long book or the short book.',
    'My turn\'s on the twenty-third. I\'ll spend it in the Back Wood. It\'s dim there too.',
  ] },
  { tags: ['hazels', 'evening'], lines: [
    'Past the second birch, voices down.',
    'I like a cloudy evening. I\'ve never seen a cloud.',
  ] },
  { tags: ['hazels', 'night'], lines: ['Felt on the stairs. You can walk down at midnight and nobody knows.'] },

  // ---- the Ups
  { tags: ['ups'], lines: [
    'Third from the anti end this morning. Mirela went down on Sunday. I\'d rather have stayed fourth.',
    'I don\'t swim, not at my age. I watch from the rail. Somebody has to say the dawn was plain.',
    'I gave my lamp-dawns to the girl who stayed till twelve with my shopping. That\'s what they\'re for.',
    'Light under every door but hers. She spends it on her grandson\'s flute lessons. Good for her.',
    'I signed the Morning. I was nine once. Don\'t tell the bench.',
    'Half a g. I can lift the kettle again, and him, if he behaves.',
    'Half a g. I can carry the shopping and him.',
    'Gone down this week. Alder Mott. She\'d have liked the cake.',
    'Lamp-dawn tomorrow, then the Note Room. Then a nap. Then lunch.',
    'I signed my hours to the boy who carries my bags. He doesn\'t swim. He goes and sits.',
    'Leave the Bench, it says. I\'m on the Bench. I\'m not leaving it.',
    'Thursday tea dance. He treads on me at point five. At one g he\'d break my foot.',
  ] },
  // ---- anywhere: halls, streets, shops
  { tags: HALLS, lines: [
    'Lids on, love. Talk after.',
    'The Nine\'s bitter on purpose. That\'s how you know it\'s the good stuff.',
    'She\'s on the Sill now. A hundred and fourteen. Windows on the Hollow. She waves.',
    'Nobody under thirty eats here. Look at them all, not eating here.',
    'Guests eat free. Everybody eats free. That\'s what a Mill hall is.',
    'The cuttings came in at seven. You\'re having coriander whether you like it or not.',
    ['Lids back face down on your number.', 'The lip\'s on the anti side. You\'ll find out why.'],
  ] },
  { tags: STREETS, lines: [
    'Gone up. Retired, I mean. Not the other thing.',
    'Owl, eight years old, Window round three, half past ten. Don\'t be late, they won\'t wait for you.',
    'The Morning lost. It\'ll win. The children get older and sign it themselves.',
    'The tide\'s going up. Listen. You can hear the tanks.',
    'Up is in, in Sorrel. In Lovage, up is rich. Don\'t mix the two up in a gin cellar.',
  ] },
  { tags: STREETS.concat(['morning']), lines: ['Spinward every stride\'s a tenth heavier. My knees knew that before I did.'] },
  { tags: STREETS.concat(['night']), lines: ['Half past four, the cabs wake. You can set the drum by it. My mum does.'] },
  { tags: ['city', 'night'], lines: ['Turn your lamp right down. Go on. Nobody does. Do it once.'] },
  { tags: ['sorrel-gincellar'], lines: [
    'It\'s gin, not a plan. Have some jook.',
    'Fortified, like our salt. Thiamine. It\'s in the salt and it\'s in the gin and that\'s why we\'re still here.',
    'Saturdays it\'s all Lovage. They whisper the price and buy two.',
  ] },
  { tags: ['sorrel-hourdish'], lines: [
    'Comb toffee\'s never had honey in it. Honey\'s something bees made. We had Bee instead.',
    'You\'re in Stag. You\'ll have the pudding. Everyone does.',
  ] },
  { tags: ['sorrel-hourboard'], lines: [
    ['Swap you my dawn for your dusk.', 'I want to see the far bank go dark.'],
    'Never sold. People try. They offer cake. Cake is not selling. Cake is cake.',
  ] },
];
