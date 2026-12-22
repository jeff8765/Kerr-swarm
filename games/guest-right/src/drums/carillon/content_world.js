// Carillon's things found, customs and loading lines (content/drums/carillon.md, section 10). Shapes as in
// src/content/discoveries.js, customs.js and tips.js. `place` is a place id (content_places.js, or the shared ones).
// 'bright-voices' and 'long-flute' share the base's ids, so Carillon says them in its own words.

const D = (title, text, where, place, hint) => ({ title, text, where, place, hint });

export const DISCOVERIES = {
  'bright-voices': D('Voices keep their pitch', 'In heliox a voice sounds brighter and thinner but sings the same notes. Only pipes and horns of a fixed length go up, about 1.8 times.', 'a flute shop in ringside', 'city-shop', 'The flutes here are very long.'),
  'long-flute': D('A flute is 1.2 metres long', 'To play the old notes in air where sound runs at about 617 metres a second, a pipe has to be about 1.8 times as long.', 'the ringside busker', 'city-avenue', 'It can’t get round the corner.'),
  'carillon-lids': D('Lids', 'An open cup in the drum’s light, dry air goes cold several times faster than you think, so every hall cup and bowl has a lid.', 'the lid wall at any facing hall', 'carillon-hall-facing', 'Count the pegs.'),
  'ledger-tick': D('The Ledger’s tick', 'About 1,630,000 are born and as many die each year in Carillon, so the People figure turns over every 19 seconds or so.', 'the board at Station Ring Two', 'station', 'Watch the last figure.'),
  'gap-kept': D('The gap kept', 'Carillon counted for under three years, about 520 years ago, and voted to keep its 2.4% Margin rather than fill it.', 'the brass plate at Station Ring Two', 'station', 'Where the old board hung.'),
  'hour-price': D('The price of an hour', 'Carillon spends about 35% of its wallets on each other’s time, so an hour is about 5 kWh, and a hall meal about 2.6.', 'the guest desk’s card', 'station', 'Ask what a cook’s day costs.'),
  'cup-lands-back': D('A dropped cup lands back', 'A cup knocked off a 0.75 m table at deck 16 lands 1.1 cm towards anti, because the floor runs on while it falls.', 'the Treacleloft hall', 'city-hall', 'Knock your lid off. Gently.'),
  'spinward-heavier': D('Spinward is heavier', 'Walking 1.5 metres a second spinward at deck 16 you weigh 1.8% more; anti, 1.8% less.', 'Wicker Sweep', 'city-avenue', 'Walk both ways with a full tray.'),
  'slow-bell': D('The slow bell', 'A bell is a pendulum. At the Belfry’s 0.688 g it swings 1.21 times slower, so a full peal of 5,040 changes takes 4 hours 33 against 3 hours 46 in old air.', 'the ringers’ board', 'carillon-peal', 'Read the board in Peal Court.'),
  'fore-and-aft': D('Fore and aft', 'A bell swung round the drum would gain and lose about a tenth of its weight each stroke, so every frame in Carillon swings along the axis.', 'a practice tower’s door', 'carillon-ringwell', 'Do not ask them to turn them.'),
  'felt-off-wall': D('Felt hangs off the wall', 'Felt soaks a 250 Hz note best a quarter wave off the wall: 0.62 m in heliox, 0.34 m in old air. So a quiet room is narrower inside than out.', 'a quiet house', 'carillon-quiethouse', 'Knock on the wall. Reach for it.'),
  'same-felt': D('Same felt', 'A new door felt costs 40 kWh in new fibre; remade from an old one, 0.6. So nearly every felt in the drum is old felt.', 'the Felt Mill’s returns dock', 'carillon-felt', 'Old felt in.'),
  'free-heat': D('Free heat', 'The 65 degree loop is waste heat from below, so a pot of broth held hot or a press of wet felt costs nothing to warm.', 'any broth stall', 'carillon-shop-broth', 'Ask what the pot costs.'),
  'gap-grows': D('The gap grows', 'Selkie is going away at about 42 AU a year, so the weekly answer comes 13 minutes later each week: 7 hours 47 minutes now.', 'the Sent and Answered board', 'station', 'Compare this week with last.'),
  'fingers-then-grain': D('Two fingers, then a grain', 'At its Passing Selkie was 2.9 degrees across at 2 AU; at about 28 AU it is 0.2 degrees, a grain of rice at arm’s length.', 'the Windows', 'carillon-window', 'Ask the guide where to look.'),
  'thirty-three': D('Thirty-three minutes', 'At 2 AU light takes 16.6 minutes each way, so a piece sung to Selkie in the Passing was answered 33 minutes later at the soonest.', 'the conductor’s stand in the bowl', 'carillon-choirs', 'Thirty-three is not a round number.'),
  'floor-echo': D('Echo across the floor', 'A call from the bowl’s rim crosses 3 km of Hollow and comes back in 9.7 seconds.', 'the echo stone', 'carillon-choirs', 'Shout, then wait.'),
  'hop-spinward': D('A hop lands spinward', 'On the Quiet Tenth, at a tenth of a g, a hop at 1 metre a second comes down 8 cm spinward of where it left.', 'the Nap Lawn', 'carillon-tenth', 'Jump. Look at your feet.'),
  'late-from-top': D('Late from the top', 'From the Quiet Tenth the bowl’s sound arrives 3.2 seconds after its lamps go up.', 'the Tenth’s rail on a Gap evening', 'carillon-tenth', 'Count.'),
  'seventy-five': D('Seventy-five a round', 'Seven galleries, nine rounds, seventy-five children each: 4,725 seats a day for about 4,500 eight-year-olds.', 'the Windows’ rounds board', 'carillon-window', 'Where every eight-year-old goes.'),
  'lent-sheets': D('Lent sheets', 'A choir sheet is about 5 g and new paper about 25 kWh a kilogram, so the copy houses lend every sheet and want it back.', 'a copy house counter', 'carillon-copyhouse', 'Lost twelve. Named on the back.'),
  'light-for-hands': D('Light for hands', 'Lighting a hand quarter’s streets 250 lux brighter costs a block about 50 kWh a day, 0.017 kWh a head, and is voted every year.', 'a hand room', 'carillon-room-hands', 'These streets are brighter than yours.'),
  'named-for-dead': D('Children named for the dead', 'A child carries the share of somebody who died and is named for them; the dead’s family brings a gift, in Carillon a hand bell.', 'a bell shelf', 'carillon-bellshelf', 'Read two names on one card.'),
  'mass-dear': D('Light is cheap, mass is dear', 'New mass costs about 25 kWh a kilogram and an apple from the Hollow 4.4 kWh, so things are kept, mended and handed back.', 'the Long Orchard', 'hollow', 'Ask the price of an apple.'),
};

export const CUSTOMS = [
  { term: 'Sing it back', text: 'The drum’s motto, and how it answers a notice: whoever reads a board may chalk a reply under it, and a notice with no reply after a week is taken down as unloved. The slates in the halls do the same across the room all evening.' },
  { term: 'Lids home', text: 'Every lid has a numbered peg on its hall’s lid wall, and the wall is counted after supper. A lid missing three nights is chalked up by number; a lid returned is chalked up too.' },
  { term: 'The answering round', text: 'At every naming a round is sung against itself, each part a bar after the last, so the child’s name is heard several times at once. The dead’s family gives the child a hand bell, rung once.' },
  { term: 'The bell post', text: 'A court’s bell is rung once by the child’s table for every birth in the block. For a death the clapper is wrapped in felt and the violet lamp beside it is left lit for a week.' },
  { term: 'Same felt', text: 'Old felt goes back to the mill, and a door felt is expected to outlive its door. Giving someone new felt is a small rudeness: it says you think they cannot mend.' },
  { term: 'The Thursday cup', text: 'After a block court on the bells’ hours, the ringers bring a cup of broth to each house that voted against them. It is not an apology. Everyone knows what it is.' },
  { term: 'Shoes outside', text: 'A pair of shoes outside a door in a felt quarter or a quiet house means someone is asleep inside, at any hour. Children learn to walk past on their toes.' },
  { term: 'Plugs at the desk', text: 'Every guest is given ear plugs with their key. To refuse them is allowed and remembered.' },
  { term: 'The grain', text: 'Children back from the Windows hold up one grain of rice to their families in the axle lobby; before this year they held up two fingers. The grain goes back on the rice ball.' },
  { term: 'Lent things come back', text: 'Sheets, floats, blankets, hand lamps, gloves, ear trumpets: Carillon lends almost everything that can be carried, and a lending board names what is lost. Being named on the back of a board is a mild shame that lasts until the thing comes home.' },
  { term: 'Nobody is selling', text: 'The reply to Bell Row’s jibe that you cannot buy a quiet flat in Carillon at any price, written on a hundred boards and said with a straight face. A held place is a household’s for good, and a block’s quiet is voted for.' },
  { term: 'The long letter', text: 'On the Quiet Tenth’s Letter Arbour a letter is written once, in pencil, and read once by the person it is for; then it is kept or given back to be pulped. Copying one is the worst thing a copyist can do.' },
  { term: 'The forty hands', text: 'Every Carillon child learns forty signs at school, the choir hands, so that a choir can talk across a piece and a ringer across the bells. The hand rooms are where the forty become four hundred.' },
  { term: 'Nine O’Clock', text: 'The side that voted, 39 in a hundred, for choir rooms to shut at nine and not ten. They are not against singing, only against the hour after nine, and they ask again every few Booking Days.' },
  { term: 'Gap evening', text: 'Once a month since Selkie’s Passing, sixteen choirs drawn from the league sing from the choir bowl at 19:30, everyone holds a lamp up for thirty-three minutes, and the answer is played at 03:17 to whoever stays.' },
  { term: 'The Margin', text: 'The 2.4% of Carillon’s shares kept unused since a Count about 520 years ago, with the places that go with them held as guest flats, refuge and high flats lent by draw to elders with no place of their own.' },
  { term: 'The Ledger', text: 'The board at the station ring that posts shares, people, the Margin, places, the year’s births and deaths, guests, and the names. Carillon’s People figure moves about every nineteen seconds.' },
  { term: 'Selkie’s Passing', text: 'When the raft Selkie went by about eight months ago, Carillon sang to it for thirty-one evenings and it answered. It still answers the weekly piece, later each week, and from the Windows it is now the width of a grain of rice.' },
];

export const TIPS = [
  'W A S D to walk, Shift to run. Running spinward makes you a little heavier.',
  'E to use things and talk to people. Notices here expect a reply.',
  'J opens your journal: people, places, customs and the things you have found.',
  'M opens the map. Avenues run spinward; streets run along the axis.',
  'Carillon keeps its lamps until half past eleven. Its halls are still talking at ten.',
  'One person in seventeen sings in a choir that meets every week. Most of the rest have opinions about it.',
  'A door felt is 40 kWh new and 0.6 remade. Bring the old one back.',
  'Bells here hang fore and aft, so they swing along the axis and never round the drum.',
  'Lid on. An open cup goes cold several times faster than you think.',
  'Voices keep their pitch in heliox. Flutes do not.',
  'The quiet is made in the Keel, by people who mostly do not sing.',
  'Shoes outside a door: someone inside is asleep. Walk softly.',
  'The answer from Selkie arrives later every week, by about thirteen minutes.',
  'Hand quarters light their streets brighter, so that a hand can be read across them.',
  'Ninth in the spinball league is a place.',
  'On the Quiet Tenth you weigh a tenth, your tea pours slowly and nobody hums.',
];
