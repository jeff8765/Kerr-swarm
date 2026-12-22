// Dulse's overheard lines (shape as in src/content/chatter.js; matching in src/sim/people.js chatterFor).
// A line is a string; an exchange is [first speaker, second speaker]. The design's lines (section 3 and section 10's
// sixty) are copied as given; where it gives three parts, the two that carry the joke are kept, and the rest are
// written in its voice.
//
// Tags: a region's id (windows, wallside, ownpot, tanks, landings, longtable) is heard anywhere in a block of that
// region; place ids (dulse-noodle, dulse-kelp, dulse-windows, dulse-shelf, dulse-beds) in that place once it is built;
// 'city' anywhere in the generated city; 'station', 'hollow'. Parts of the day (morning 5 to 11, midday 11 to 15,
// evening 15 to 22, night) and day1 (Tuesday) to day3 (Thursday) narrow a line further. 'any' is heard anywhere.
// Eighteen of section 10's sixty are about noodles or the walls; most of Dulse talks about supper.
export const CHATTER = [
  // ---- the station ring
  { tags: ['station'], lines: [
    'Don\'t bite it. Find the end.',
    ['They say keys. They write kays.', 'I\'m going to say both and see what happens.'],
    'Drink it here. Lid on, it\'s cold in four minutes in this air.',
    ['Is that one noodle in the cup?', 'From somebody\'s apprentice. They practise on the guests.'],
    'Thirty-six point nine seconds to Herb Row. The far side. Everybody reads the plate.',
    ['Guests tonight two hundred thousand.', 'And nine thousand of them cooking, it says. Lucky kitchens.'],
    'The People figure goes down by one and up by one about every twenty seconds. You can stand and watch it.',
    ['Straight up to the window courts?', 'Everybody goes to the window courts first. Then up the wall.'],
    'Cook\'s card, nine boxes. I filled two once and went home. I still have it.',
    'The quay lights are broth gold. You notice coming in and then you stop.',
  ] },
  { tags: ['station', 'morning'], lines: [
    'First cars of the day. The counter\'s already on its second urn.',
    ['Breakfast chit for the Third?', 'Six o\'clock, front wall, tier ten. You\'ve missed it. Tomorrow.'],
  ] },

  // ---- the window courts (section 3)
  { tags: ['windows'], lines: [
    ['I can see what you\'re having.', 'Then you can see it\'s toast.'],
    'Four noodle tables tonight. The same four. I could set the lamps by them.',
    'She draws hers on Tuesdays. Nobody minds. Everybody notices.',
    'We knocked two rooms through. We\'re rich now. We have a corner.',
    'The trombone\'s not bad. It\'s the hour that\'s bad.',
    'Sixty windows and I know fifty-one names. The other nine moved in on Booking Day and I\'m working on it.',
    ['Who\'s the dark window?', '4-02. Her father. Last week. I\'ll take soup.'],
    'It\'s not borrowing if they never ask for it back. It\'s moving.',
    'Night-price washing\'s four tenths. Day price, don\'t ask.',
    ['Curtains?', 'Three of us voted for. We know who. We wave at them anyway.'],
    'Bowl back to the stall. She counts. She always counts.',
    'Four by seven. You learn where everything goes or you learn to lose it.',
    ['Gallery four\'s waving again.', 'Wave once and get on with your supper.'],
    'The noodle\'s upstairs. We have toast.',
  ] },
  { tags: ['windows', 'evening'], lines: [
    ['I can see you\'ve got the good bowls out.', 'Mother\'s coming.'],
    'Twenty in a room for six. I counted. Twenty-one if you count the baby, and the court will.',
    'Is it seven yet. Is it seven yet. Is it seven yet.',
    'Four noodle tables tonight. Same four.',
    ['There it goes. Six o\'clock.', 'Eat through it. Everybody eats through it.'],
    'Sixty suppers and every one of them in sight. You stop looking. You never stop seeing.',
  ] },
  { tags: ['windows', 'morning'], lines: [
    ['Toast?', 'Toast.'],
    'Shoes outside 3-08 again. Either they\'re back or they never left.',
  ] },
  { tags: ['windows', 'night'], lines: [
    ['Table three. Yes, I booked.', 'Yes, I\'m nervous. No, don\'t tell anyone.'],
    'Every window dark but two. One\'s a baby. One\'s a book.',
  ] },
  { tags: ['windows', 'midday'], lines: [
    'No, the strand doesn\'t care that you\'re tired. Neither does the sum.',
    'Hall\'s full at noon and empty at supper. That\'s a window court for you.',
  ] },

  // ---- the wallside quarters
  { tags: ['wallside'], lines: [
    ['Nine folds is showing off.', 'Eight folds is lunch.'],
    'She pulled one noodle at my naming. My mother still has the bowl. Not the noodle. We ate the noodle.',
    'My boy wants to be a tutor. A tutor. I said good. I meant it, mostly.',
    ['Front wall or back?', 'Back. The steam\'s better and the gossip\'s worse.'],
    'You can tell a puller in the baths. One arm like a hawser.',
    ['Abelone\'s bowl is a show.', 'Then go up and do the show.'],
    'Four. Six. Eight. Gone. Sweep it up, start again.',
    'Moved up to tier 19 last year. Arms like a girl\'s again. A girl of seventy.',
    'My whole family pulls. I\'m going to be a lamp mender. Don\'t tell my nan.',
    ['Kelp broth or vat broth?', 'Ask me after the swing and I\'ll fight you.'],
    'Rest the dough. Rest yourself. In that order.',
    'Flour on the stair again. The second gallery\'s been at it since four.',
    ['Kitchen short tomorrow?', 'Back wall, tier fourteen. Two pullers. Cards stamped.'],
  ] },
  { tags: ['wallside', 'morning'], lines: [
    ['Eight folds.', 'Nine. It\'s five in the morning, have eight.'],
    'Lift\'s full of aprons at half past four. You can smell the flour from the stair.',
    'You can always tell. One arm like a hawser.',
  ] },
  { tags: ['wallside', 'midday'], lines: [
    'I\'ve pulled noodles six hours and I\'m having rice.',
    'Eleven o\'clock and every pullroom in the quarter is eating something that is not a noodle.',
  ] },
  { tags: ['wallside', 'evening'], lines: [
    'You\'re fourteen. You can come and watch. You can\'t touch the rail till sixteen.',
    'Four. Six. Eight. Gone.',
    ['Is she coming to the debate?', 'Abelone? Abelone has been asked.'],
  ] },
  { tags: ['wallside', 'night'], lines: [
    'Moved up to tier nineteen last year. Arms like a girl\'s again. A girl of seventy.',
    'Somebody\'s pulling on gallery three again. It\'s very good. It\'s two in the morning.',
  ] },

  // ---- the own-pot quarters
  { tags: ['ownpot'], lines: [
    'The hall\'s lovely. The hall\'s for when your oven\'s broken.',
    'Four hundred people at one table. I\'d never hear what my daughter said.',
    'We pull at home on Sundays. Nine folds. The children get the broken ones and think they\'re the best.',
    'My grandfather voted the hall out. My father voted to keep it out. Nobody\'s asked me, and I\'d say the same.',
    ['Your pot smells better than ours.', 'It\'s the same pot. We had it Tuesday.'],
    'One noodle\'s beautiful. One noodle isn\'t supper for five.',
    'Hall fund lost again. We put the figures on the door. Very civil.',
    'We are not unfriendly. We are having supper.',
    ['Pot library\'s out of steamers.', 'The one with the dent is at the Iwus\'. It always is.'],
    'Read the slate on the door. If it says soup, knock. If it says Hall. Oven., do not.',
  ] },
  { tags: ['ownpot', 'evening'], lines: [
    'Supper. Agathe. Bjarne. Supper\'s not going to come and find you.',
    ['Leave one, take one. You\'ve taken three.', 'They were very small.'],
    'No, we\'re not going to the hall. The hall\'s for when the oven\'s broken.',
    ['Your pot smells better than ours.', 'It\'s the same pot. You had it Tuesday.'],
  ] },
  { tags: ['ownpot', 'night'], lines: [
    ['It\'s after ten.', 'It\'s soup.'],
    'Nothing through the walls after ten. That was a vote too.',
  ] },

  // ---- the tank quarters
  { tags: ['tanks'], lines: [
    'I make the broth. I\'ve never had the bowl. I had toast.',
    'Every bin in the Stacks stands crooked and every one of them is right.',
    'My dad cut kelp forty years. Went up once. Said the view was good and the broth was ours.',
    ['Bed at eight.', 'You\'re thirty.'],
    'Visitors want a noodle at the Stacks. I give them a frond. They hold it out at arm\'s length, every one.',
    'Green light all day in the court. My children think the rest of the drum looks ill.',
    ['My cousin says the noodle\'s better on the back wall.', 'Your cousin\'s never been in the Stacks.'],
    'That one leans. Seconds shelf. Somebody will love it.',
    'We know where the broth starts.',
    ['Greenwater nine, Lowglass four.', 'Greenwater has a deeper pool. Lowglass would like that known.'],
  ] },
  { tags: ['tanks', 'morning'], lines: [
    'That\'s breakfast. Now bed.',
    'Shh. Shh. Shh. Corridor\'s asleep.',
    'Breakfast from half past three. You get used to jook in the dark.',
  ] },
  { tags: ['tanks', 'night'], lines: [
    'Shh. Shh. Shh. Corridor\'s asleep.',
    'Cutters asleep on this corridor, eight till three. Walk like it.',
  ] },
  { tags: ['tanks', 'midday'], lines: [
    'It grew. It grew since this morning. Look at it.',
    ['Toast at a quarter past twelve?', 'Standing up. Best meal of the day.'],
  ] },
  { tags: ['tanks', 'evening'], lines: [
    'Supper at five. I\'m the only man on the raft who\'s had pudding by six.',
    'The cutters\' corridors go quiet at eight. The children don\'t.',
  ] },

  // ---- the Landings
  { tags: ['landings'], lines: [
    'I came for three nights. I was twenty. The flat was very good.',
    'My grandmother came off the slow line with one crock and a cough. The crock\'s still going.',
    ['Every drum thinks its broth is the best on its row.', 'Every drum is right.'],
    'They asked me which drum I\'m from. I said this one. It took me thirty years to say it without thinking.',
    'Three generations here and we call Herb Row the far side, like everyone.',
    'You can tell how long somebody\'s been in Dulse by their supper. New ones eat noodles. Old ones eat home.',
    'My nan came for three nights. I\'m the fourth night.',
    'Six stamps. I said three nights. That was in the spring.',
    'It\'s either "two spoons of salt" or "two old men". It\'s Kittiwake hand.',
    'They make a terrible fuss about one noodle. I say it with love.',
  ] },
  { tags: ['landings', 'evening'], lines: [
    'That\'s not how we did it. That\'s how my mother did it, which is worse.',
    'Seventy-four seconds there and seventy-four back. I\'ll wait. I\'ve waited thirty years.',
    ['Forty years here and you still cook home.', 'So do you.'],
    'Chairs out on the avenue tonight. Somebody\'s drum has a festival nobody else keeps.',
  ] },
  { tags: ['landings', 'evening', 'day3'], lines: [
    ['Who\'s leaving tomorrow?', 'Nobody. Nobody has ever left.'],
    'Fourth Night Club. Thursdays. Nobody has ever left.',
  ] },

  // ---- the long-table quarters
  { tags: ['longtable'], lines: [
    'The terraces are lovely. The hall is where we live.',
    'Four hundred at table and the cook knows two hundred by name. That\'s Dulse, whatever the walls say.',
    'I voted Homes. My mother\'s ninety-eight and she\'s on deck 40 with no window.',
    'Visitors go up the wall. Then they come down here and eat properly.',
    'Third sitting\'s the best. The cook sits with you.',
    'One noodle. Yes. Very good. Pass the bread.',
    'Four hundred and twelve pegs. Four hundred and eleven lids. Somebody\'s having soup at home.',
    ['Homes, next time.', 'Homes, next time. Pass the bread.'],
    'Second sitting\'s the talk. Third sitting\'s the cook.',
  ] },
  { tags: ['longtable', 'evening'], lines: [
    'Lids home after supper. I will count them. I will.',
    'Right. Who\'s not eaten. Me. Pass it.',
    ['What do I say?', 'You say their name and you give them the bowl.'],
    ['We were very loud.', 'We were.'],
  ] },
  { tags: ['longtable', 'day2', 'evening'], lines: [
    'Choir night. We are not very good. We are very loud.',
  ] },

  // ---- the landmarks (heard once they are built)
  { tags: ['dulse-noodle'], lines: [
    'Mum, I\'m counting. Thirty-eight. Thirty-nine. It\'s still going.',
    ['Where do you all go after eleven?', 'Bed.'],
    'Twice a year. Birthday and Booking Day. Lovely. Don\'t tell my hall.',
    'My strands break at about four metres. Hers don\'t break.',
    'Both walls. At once. Every week, and I still look.',
    'Tie your scraper on. A thing let go here lands on tier nine, ten metres anti.',
  ] },
  { tags: ['dulse-kelp'], lines: [
    'Tank fourteen\'s showing off again.',
    'Sixty. Sixty. Fifty-nine. Lid on. Sixty.',
    'The bins are not crooked. The drum turns.',
    ['Lose an apron?', 'Twelve kays. We say keys.'],
  ] },
  { tags: ['dulse-windows'], lines: [
    'Curtains at supper. For three, against fifty-six, dark one.',
    ['Spoon over the rail.', 'Look in the bed, out from the wall.'],
    'Seven o\'clock. Listen. That\'s them clapping because he stopped.',
  ] },
  { tags: ['dulse-shelf'], lines: [
    'A pot for ninety, please. And a ladder, apparently.',
    'Bay forty-two\'s not lost. It\'s at a wake. Leave it.',
    'Push it spinward and it weighs more. Push it anti and it weighs less.',
  ] },
  { tags: ['dulse-beds'], lines: [
    'Mint\'s taking over. Mint always takes over. Mint would take the wall if we let it.',
    'We grow for the walls. We eat on the lawn. Different thing.',
  ] },

  // ---- the Hollow
  { tags: ['hollow'], lines: [
    'I\'ve had this ticket since spring. I\'m going to sit here till half six.',
    ['Could you see a noodle from here?', 'Course not.'],
    'In the drum, at a walk. Anything faster and the kettles complain.',
    'Look up the axis. Both walls hung with strands, like the drum\'s been threaded.',
    ['Booked table?', 'The hall from deck 210. Sixty of us and a stack of claret lids.'],
    'The far floor\'s tables in their rows, like stitching.',
    'Our ticket came up. Eighty-eight days. I counted.',
  ] },
  { tags: ['hollow', 'evening'], lines: [
    'The kitchens light at five in the morning. At night it\'s the picnic lamps overhead.',
    'Evenings go to the blocks in turn. Tonight\'s ours till eleven.',
  ] },

  // ---- anywhere in the city
  { tags: ['city'], lines: [
    'Her 211, Him 209. He\'s been two down for nine years. It\'s how he likes it.',
    'A crack in gold. Your mother will think it\'s a new bowl. It\'s a better one.',
    'Today it is rice and three pickles. It is Thursday, and Thursday is rice.',
    ['Have you been up the wall?', 'Twice. Birthdays. It was very nice and I had to be up at five.'],
    'Nine suppers in a hundred have noodles in them. Ask anyone. Nobody believes it.',
    'Kays. Keys. Same money.',
    'The kettle wall\'s at sixty. It\'s always at sixty. That\'s what it\'s for.',
    ['Why one noodle?', 'Ask ten cooks, get ten answers. Ask Abelone, get breakfast.'],
    'Lid on. It goes cold four times as fast in this air.',
    'Thursday swing tonight. Even the window courts look up, and they never look up.',
    'Breakfast chit for my birthday. I swapped it for a Hollow day. Don\'t tell my nan.',
    'Bowls back by Sunday. Lids home after supper. Spoonful back with the pot. Dulse runs on bringing things back.',
  ] },
  { tags: ['city', 'day3'], lines: [
    'Rice. It\'s Thursday.',
    'Swing at seven. Both walls.',
  ] },
  { tags: ['city', 'evening'], lines: [
    'Today it is rice and three pickles. It is Thursday, and Thursday is rice.',
    ['Second sitting?', 'Third. The cook sits with you.'],
  ] },
  { tags: ['city', 'kids'], lines: [
    'I pulled three metres at the pullroom. Three. Then it broke.',
    'Could you see a noodle from the Hollow? I can.',
  ] },
  { tags: ['city', 'elders'], lines: [
    'Twice a year up the wall. Birthday and Booking Day. That\'s plenty at my age.',
    'I remember when this hall had three hundred and ninety lids. We\'re up to four hundred and twelve now.',
  ] },
];
