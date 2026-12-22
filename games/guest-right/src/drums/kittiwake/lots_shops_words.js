// What Kittiwake's shops say (shop.bulbs, shop.cobbler, shop.seconds): prices, hours and customs from
// content/drums/kittiwake.md, sections 3, 5 and 10. Lines a player reads in every block have four or more alternatives,
// and every region a kind stands in has its own.

// ---------------------------------------------------------------------------------------------------------------
// Broth in bulbs
// ---------------------------------------------------------------------------------------------------------------
// opening hours by region: [from, to] on the drum's clock
export const BULB_HOURS = { common: [6.5, 23], loft: [6.5, 23], league: [6.5, 22.5], shed: [3.5, 23.5], night: [16, 10], terrace: [7, 21] };
export const BULB_ASK = [
  ['Broth, light and salty, lid on. Drink it walking. It does not spill on a stair, and it does not spill in a cab on the bends.', 'The rack sits on the loop pipe at sixty-five degrees. The lid does the rest.'],
  ['In this air an open cup goes cold four times as fast. So everything here has a lid, and the lid clicks, so you know.', 'Bring the bulb back to any rack in the block. They are all the same bulbs. Nobody minds whose rack.'],
  ['Kittiwake drinks broth the way the flying-hall gate does: from a bulb, standing up, on the way to something.', 'At the gate they hand them out to flyers. Here they hand them out to people going up the stairs.'],
  ['Half my trade is people on the stairs and in the cabs. The other half is people who say they will sit down and do not.', 'The ledge is there for the ones who do.'],
  ['Broth is twelve hundredths of a kay to the block. To a guest it is nothing. Guest-right covers a bulb as it covers a bowl.', 'I keep a tally of the guests. Not to charge them. I like to know where they came from.'],
];
export const BULB_REGION = {
  common: ['The green one goes first on a Friday. Nobody knows which green. I make it and I do not know.', 'Prams in the morning, the school at half past three, and the laundry crowd after one, on the night rate, with a bulb each.', 'The block court takes a rack of bulbs on Thursday at seven. The court takes as long as the broth stays hot. With lids, that is a long time.', 'Hold the bulb level in the cab. The cab leans on the bends and the lid only does so much.'],
  shed: ['The changes are at four and ten, morning and night. Half the shed comes through that door in the ten minutes either side, and every bulb on the rack goes.', 'Supper tins on the left shelf, labelled. Bulbs on the right. Nobody is honest about which tin is theirs.', 'The third tap is whatever the Long Shed\'s canteen is having. I ask a doffer on the way in. They always know.', 'Weavers drink it at the loom with the lid on. A shuttle crosses in a sixth of a second and nobody wants broth in the warp.'],
  league: ['Two broths, one for the coach, and he says no salt. It is all salt. It is broth.', 'Match nights I fill the rack twice. The heavy stand drinks more than the anti stand. I have counted.', 'The eleven take a crate of bulbs to every away game and bring back a crate of somebody else\'s.', 'After a win they want gin. After a loss they want broth. I keep broth.'],
  loft: ['This is how the gate does it at the front hall: a bulb, lid on, before you go up and after you come down.', 'The flyers come through at half past five, before the band opens. Then it is quiet till the core shuts and they come back hungry.', 'No broth on the cords, the teachers say. So they drink it on the stair and leave the bulb on the step.', 'Who left a bulb on the stair? It has a lid on. It is still on the stair.'],
  night: ['Broth, two, lids on, it is the long walk to the wall. That is the first thing anyone says through that door at five in the afternoon.', 'We open at four in the afternoon, which is morning here, and shut at ten in the morning, which is bedtime.', 'The net crews take a crate up to the front wall at twenty past five. The crate comes back with the morning cab, and some of the lids.', 'Morning. It is four in the afternoon, I know. It is still morning.'],
  terrace: ['Up here they want two handles on a bulb and a bench to drink it on. I give them both. Half a g, and the hands are a hundred years old.', 'At half a g a full bulb weighs half what it does at the rim. My customers say it is the only thing that has got lighter.', 'Milk tea from the urn, in a bulb, for the remakers. They drink it at the bench with the hems.', 'Fourteen seconds to the Hollow by lift. Some of them take a bulb down for their turn and bring it back cold.'],
};
export const BULB_CARD = [
  'The card over the rack, in blue ink: "Lids on. In this air an open cup goes cold four times as fast." Underneath, smaller: "Heliox. Ask anyone."',
  'The card over the rack: "Lids on. In this air an open cup goes cold four times as fast." Somebody has added, in pencil, "five, at the Hollow gate in the morning."',
  'The card over the rack: "Lids on. In this air an open cup goes cold four times as fast." Under it, a drawing of a cup with steam lines and a cross through the steam.',
  'The card over the rack: "Lids on. In this air an open cup goes cold four times as fast. It also does not spill in a cab, at the axis, or on the stair."',
];
export const BULB_TAPS = {
  common: ['the bench\'s soup of the day', 'whatever the herb tubs gave this morning', 'the green one again'],
  shed: ['whatever the Long Shed\'s canteen is having', 'shift broth, darker', 'the change special'],
  league: ['no salt, for the coach (it is still salt)', 'half-time broth, double', 'the heavy stand\'s'],
  loft: ['the hall gate\'s own', 'light and salty, twice', 'broth for after the band'],
  night: ['jook water, for the crews', 'the long walk to the wall', 'breakfast broth'],
  terrace: ['milk tea from the urn', 'broth with the salt kept back', 'the remakers\' tea'],
};
export const BULB_CLOSED = {
  common: ['The rack is cold and the lids are stacked. A card on the counter: "Back at half past six. Bulbs back in the slot."'],
  loft: ['Shut. The lids are stacked by colour. A card says half past six, and under it: "Band at twenty-five to six, if you are going up."'],
  league: ['Shut for the night. A ball in a string net hangs from the counter. The card says half past six.'],
  shed: ['The only hour this shop is shut. The card says half past three, before the change. Supper tins are on the left shelf anyway.'],
  night: ['Shutters half down. A rose ribbon on the bell: asleep. The card says four in the afternoon. "Bulbs back through the slot. Quietly."', 'Dim on purpose. The rack is off, the lids are stacked, and a card on the shutter says "Open at four. People are asleep."'],
  terrace: ['Shut. The bench outside the door has a cushion on it and a cane in the stand. The card says seven.'],
};
export const BULB_RETURN = [
  'You click the lid shut and set the bulb in the slot. The keeper chalks one more on the rack: back.',
  'Into the returns rack, lid on, the way the card asks. A chalk mark goes up beside the count.',
  'You put the bulb back. The keeper does not look, and moves the chalk on by one.',
  'The bulb goes in the slot with the others. One more back. The other few still know who they are.',
];

// ---------------------------------------------------------------------------------------------------------------
// The cobbler
// ---------------------------------------------------------------------------------------------------------------
export const COBBLER_HOURS = { common: [8, 18], loft: [8, 19], league: [7, 20], shed: [4.5, 16], night: [15, 23.5] };
export const COBBLER_PRICES = 'Resole 4.5 · heel 1.8 · laces 0.2 · a tag sewn on 0.1 · new shoes: go to the second-hand shop first.';
export const COBBLER_SUM = 'The sum card under it: "A new sole is 120 grams: 3 kays of new, and half an hour of me at 3. Four and a half. New shoes are twenty."';
export const COBBLER_KEEPER = [
  ['Your shoes have been to more halls than you have.', 'Every hire counter in the drum keeps shoes as the deposit. So every shoe in Kittiwake has sat on a shelf somewhere while its owner flew.'],
  ['Shoes are the deposit for anything you hire here. Sleeves, a cord, a court\'s ball. So people look after their shoes better than their teeth.', 'I see the heels first. The heels tell me who stands in queues.'],
  ['A sole is a hundred and twenty grams of new. That is the dear part. My half hour is the cheap part.', 'Bring them before the heel goes through. After, it is a heel and a sole and a talk.'],
  ['Children carry their shoes tied together by the laces, because shoes are the deposit. Then they swing them. Then they lose one.', 'I sew loops on for the hire tags. A tenth of a kay. It saves a shoe a year.'],
  ['The hire tag ties to the left shoe. Always the left. Nobody remembers why, and everybody does it.', 'Lose your half of the tag and you go home in house shoes. I keep a box of house shoes for exactly that.'],
];
export const COBBLER_REGION = {
  common: ['Children\'s shoes, mostly. The shoe library sends me the worst pairs and I send them back nearly good.', 'Lost: one left shoe, child\'s, blue. It was the deposit. Half this street has said that sentence to me.', 'I sit at the bench on Thursdays as well. Four and a half a pair, sole and all, and the block court\'s tea.', 'The laundry crowd bring shoes at one in the morning, on the night rate, as if I had one.'],
  shed: ['Shed shoes go at the toe, from the treadle and the stool. Thirty years on the same stool and the shoes know it.', 'I open at half past four for the change. A weaver drops a pair on the way in and picks it up on the way out.', 'Cobbler away Thursday. Leave shoes in the rack with a tag, and your name on the tag. Last week three tags said "me".', 'Supper tin on the shelf, shoes on the rack. Some mornings I have to ask which is which.'],
  league: ['Studs or soles? Both, and before Sunday. That is every conversation in this shop in final week.', 'Boots. Boots and boots. The eleven wear through a pair a season at nearly a full g, and the children in half that.', 'Sleeves are not boots. Please do not play in sleeves. I have the notice in the window for a reason.', 'Heavy side, anti side. I can tell which stand you sit in from the wear on your heels. The heavy side leans.'],
  loft: ['Half my rack is the hire counter\'s. Shoes left as the deposit, and the tag came back without them, or the other way round.', 'Lost: hire tag, robin, number 2,206. Somebody has a pair of shoes they cannot get back. They are on my shelf, waiting.', 'Flyers come in socks, as often as not. Their shoes are on a shelf at Fin Yard.', 'Loft shoes wear on the ball of the foot. That is the push from the jetty, every lesson, for years.'],
  night: ['Quiet soles for the crews, so the stair does not wake the day sleepers. Rubber from the Mill, a little dear.', 'A rose ribbon on a shoe means the owner sleeps by day. I do those pairs last, quietly, and leave them by the door.', 'I open at three in the afternoon. The crews bring them in before the net goes out at twenty past five.', 'Seventeen years holding the line at the 75 with a red lamp, one of them said. Her heels had seen a great many feet.'],
};
export const COBBLER_RACK = [
  ['2,206', 'robin', 'Left at the front gate. Came back alone. Waiting.'],
  ['1,880', 'kingfisher', 'Left at Fin Yard. The owner lost the left half of the tag. Waiting, and so is the owner.'],
  ['3,117', 'goldfinch', 'A child\'s pair, from the cord hall. One shoe here. The other is somewhere in the net.'],
  ['914', 'robin', 'Resoled, heeled, laced. Paid. Never collected. Eleven weeks.'],
  ['4,412', 'jay bar', 'A guest tag, from the station. Guests leave their shoes for the first turn like anyone.'],
  ['2,750', 'kingfisher', 'Boots, spinball, studs worn flat on the heavy side only. Waiting for Sunday.'],
];
export const COBBLER_CLOSED = [
  'Shut. The lasts are in a row on the bench and the press is wound down. A card in the window gives the hours.',
  'Nobody at the bench. A box by the door: "Shoes in here with a tag. Name on the tag. Not \'me\'."',
  'The shutter is down to the counter. Through the gap, a rack of pairs tied by their laces, waiting.',
  'Shut. The lamp over the press is off and the tack tin has its lid on.',
];
export const COBBLER_MENU = [
  { id: 'laces', name: 'New laces', price: 0.2, desc: 'A pair of laces in a bird colour, long enough to tie the shoes together when you carry them.', line: 'There. Long enough to tie them together. You will be carrying them, here.' },
  { id: 'tag', name: 'A loop for a hire tag', price: 0.1, desc: 'A loop sewn inside the left shoe, for the tag the hire counters tie on.', line: 'Left shoe. The tag goes on the left. Everybody\'s does.' },
  { id: 'heel', name: 'A heel', price: 1.8, desc: 'The heel taken off and a new one pressed on. A quarter of an hour, in your socks.', line: 'Sit there in your socks. Nobody looks. Everybody here has sat in their socks at a hire counter.' },
  { id: 'resole', name: 'Resoled', price: 4.5, desc: 'A new sole, 120 grams of new, and half an hour of the cobbler at 3. New shoes would be 20.', line: 'Half an hour. Sit, have a bulb, watch the press. Four and a half, sole and all.' },
];

// ---------------------------------------------------------------------------------------------------------------
// Long Shed seconds
// ---------------------------------------------------------------------------------------------------------------
export const SECONDS_HOURS = { common: [8, 19], loft: [8.5, 19], shed: [5, 21] };
export const FAULTS = [
  'one broken pick a metre · will never show inside a coat',
  'a float every two metres · turn it to the wall',
  'a shade off at one selvedge · cut the cuffs from that side',
  'a thick place where the pirn changed · good for patches',
  'graded too far to brown · it was meant to be robin',
  'a missed end down the middle · two narrow linings, then',
  'reed marks · you will see them in the lamp and nowhere else',
];
export const SECONDS_PRICES = 'Seconds 2.5 a metre · good cloth, if we had it, 3.4 · offcuts by weight.';
export const SECONDS_SUM = [
  'A metre of cloth 0.9 m wide is about 135 grams, and 135 grams of new is 3.4 kays. The fault brings it down to 2.5, and no further, because it is still new cloth.',
  'Under the prices: "A loft will not cut a fault. A coat does not mind one." And the sum: 135 grams a metre, 25 kays a kilo of new, 3.4; less the fault, 2.5.',
  'In pencil beside the board: "Colour weighs nothing. Cloth does. That is the whole of the price."',
  'The keeper has chalked the sum for you: 0.135 kg a metre at 25 a kilo is 3.4. A fault is a fault, so 2.5. "No lower. It is still new mass."',
];
export const SECONDS_KEEPER = [
  ['Every coat in this street is lined from that bin. Nobody\'s coat says so.', 'Five metres in six of what the Long Shed weaves go into coats. The faults come here.'],
  ['The Draught blows every bolt of sleeve cloth before a loft will cut it. What fails comes down to me with a tag that says why.', 'A sleeve that leaks lifts less. A coat that leaks is a coat.'],
  ['Goldfinch, goldfinch, goldfinch. Nobody ever buys the grey. We make so much of it, though.', 'Children choose their first lining from the Pattern Book and are held to it for a year. So I sell a lot of goldfinch in the autumn.'],
  ['Offcuts by weight, on the scale. Cuffs, collars, patches, a lining for a doll\'s coat. Somebody always needs a hand\'s width of jay bar.', 'The children\'s seams carry a hand\'s width folded in, for growing. That hand\'s width is mine.'],
  ['Colour weighs nothing. Re-dyeing a coat is a tenth of a kay. New cloth is the dear part, so we waste none of it, faults and all.', 'That is why the outside is grey and the inside is anything you like.'],
];
export const SECONDS_REGION = {
  common: ['Children\'s things, mostly. A lining for a first coat, a patch for a knee, a hand\'s width folded into every seam.', 'Lost basket: somebody\'s grey coat with a robin lining. It is very nice. The robin was mine, from the bin.', 'The block court once argued an hour over a bolt of bullfinch rose for the nursery curtains. I gave it them at cost, and the cost is the price.', 'Patches that show, for knees. In Kittiwake a patch is meant to be seen.'],
  shed: ['Straight off the hoist, most of it. The Long Shed is down the corridor; the bolts come here before the tags are dry.', 'Seconds: kingfisher shot with a broken pick every metre. 2.5 a metre, against 3.4 for good. It will never show inside a coat.', 'Sweepstake, week three, one kay: guess the shed\'s metres. I am rank 12\'s cousin and I am not allowed to enter.', 'What are we on this week? Linings. It is always linings.'],
  loft: ['The cutters come down for linings when the good bolts run out. They will not cut a fault into a sleeve. Into a coat, yes.', 'Linings turned, upstairs, five kays. The lining they turn it with comes from here, at 2.5 a metre.', 'Grey from above, colour from underneath. Whoever looks up at a flyer sees the lining. Nobody looks up at a coat.', 'Half Netside\'s children have a robin graded lining this year. It was a good bolt and a bad fault.'],
};
export const SECONDS_TALLY = ['goldfinch', 'kingfisher', 'robin graded', 'jay bar', 'greenfinch'];
export const SECONDS_CLOSED = [
  'Shut. The bolts stand in their bins under a dust sheet, and the brass rule shines in the window.',
  'Nobody at the table. A card: "Back at eight. Offcuts in the basket by the door, help yourself."',
  'The shutter is down. Through the gap the bins show their colours, grey on top.',
  'Shut. The shears are hung on their hook and the scale is at nought.',
];
