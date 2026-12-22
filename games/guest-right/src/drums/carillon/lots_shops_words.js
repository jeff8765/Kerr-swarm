// Words for Carillon's broth stalls and felt shops (content/drums/carillon.md, sections 3, 5 and 10). Every list a player
// reads in every block has at least four alternatives; region lists are keyed by region id.

// ---------------------------------------------------------------------------------------------------------------
// shop.broth: pepper broth, 0.25, lidded
// ---------------------------------------------------------------------------------------------------------------
export const BROTH_HOURS = { peal: [7, 23], hands: [7, 21], lending: [7, 20], ringside: [0, 24], felt: [9, 21], listening: [8, 19] };
// what the keeper says first: lines from the design and around them
export const BROTH_ASK = [
  ['Lid on. In this air an open cup goes cold several times faster than you think.', 'So the lid stays on until it reaches your mouth, and then it goes back on.'],
  ['Before a long piece, a cup. After a long piece, two.', 'That is the whole of my trade, and it has kept this pot hot for thirty years.'],
  ['Black pepper, ginger, vat stock held since the morning. That is all there is in it.', 'The singers say it opens the throat. The rest of us say it is warm.'],
  ['A quarter of a kay. You pay for the pepper and for my hour, spread thin across a lot of cups.', 'Bring the cup back to any stall. They are all the same cups.'],
  ['People ask if it helps you sing. It helps you stand about in a court for an hour waiting to sing.', 'Which is most of singing.'],
];
export const BROTH_REGION = {
  peal: [
    'Thursdays I make three pots. The ringers take one before seven and the neighbours take two after ten.',
    'You thank the neighbours every Thursday. A cup of this is how a ringer does it without saying anything.',
    'The tenor ringer has had the same cup for forty years. Number 9. Nobody else is allowed it.',
    'Teodor sent the broth back for pepper, you know. At a naming. Rude and right.',
    'Part room is short of basses again. I put an extra spoon of pepper in for anyone with a chest.',
  ],
  hands: [
    'Point at the pot. Hold up fingers for cups. That is how everyone orders here, hearing or not.',
    'Press the lamp if I have my back to you. I will not hear you knock, and nor will half the street.',
    'We feel the Thursday bells through the floor. The pot shivers. The broth does not mind.',
    'Your hands are full. Put the cup down and tell me again.',
    'Forty signs at school and BROTH is not one of them. It should be. It is this one: a cup at the mouth, and blow.',
  ],
  lending: [
    'Half cups for anyone under ten. Whole cups for anyone who says they are ten.',
    'Spinball at half past three, and every one of them in here at four, steaming.',
    'The block choir comes in on Tuesdays after practice. Not very good, very thirsty.',
    'The lending hall sends its big pot here when the cook is short. It always comes back clean, which is how I know it was the cook who borrowed it.',
    'Our team came ninth of nine on the deck. I gave them all a cup anyway. Ninth is a place.',
  ],
  ringside: [
    'Open all hours. The shift changes at six, two and ten, and I change with it.',
    'Night shift drinks it with extra pepper. Day sleepers drink it with the lid on and their eyes shut.',
    'I heard last night\'s answer from Selkie at this hatch, at four minutes past three. Tell the bowl. They will hate that.',
    'The broth is rich and peppery for the singers. The Felt Mill drinks it because it is hot and the shift is long.',
    'Two stalls on this street and the same pot behind both. The loop does not care which of us you like.',
  ],
  felt: [
    'Quietly, please. There are day sleepers over the stall until four.',
    'I keep the lids lined with felt so they do not clink. Nobody asked me to. Everyone noticed.',
    'Nine O\'Clock side, this street. They drink it at a quarter to nine and go home.',
    'Warm milk with pepper and sugar is a singer\'s drink, and a sleeper\'s. I sell more of it here than broth.',
  ],
  listening: [
    'Lift the lid slowly. Half a g, and the steam takes its time.',
    'The elders\' choir takes a cup each after the afternoon and says it is for the voice. It is for the cup.',
    'Speak up, love. Or point. Pointing is fine.',
    'I have poured for this deck for sixty years. Some of them I poured for when they were singing. Now I pour for them listening.',
  ],
};
export const BROTH_CLOSED = {
  peal: ['The pot is lidded and cold, which on this street means it is very late. Back at seven.', 'Shut. A card on the hook: "Back at seven. Thursday: three pots."', 'The shutter is half down and the pot is covered in a felt.', 'A note in chalk: "Gone to bed. The ringers have had theirs."'],
  hands: ['Shut. The lamp-push is taped over with a card: "Back at seven. Do not press. It flashes in an empty room."', 'The pot is covered and the stools are up on the ledge.', 'A slate on the counter: "Closed. Supper is at the arc hall."', 'Dark, but the violet lamp over the door is on, as every door in this quarter keeps one.'],
  lending: ['Shut. Lunch tins in a row on the ledge, left for the morning.', 'A card on the door: "Back at seven. Spinball cups after school."', 'The pot is lidded and the child\'s step is pushed under the counter.', 'Closed. Somebody has chalked "SORRY" under the opening hours and the keeper has chalked "FINE" under that.'],
  ringside: ['The pot is turned down for a minute while the keeper washes cups. Back in a moment.', 'Shift change. The keeper is counting cups back from the platform.', 'Everything is open. The keeper has gone round the corner for pepper.', 'The hatch is propped, the pot steaming. A card: "Back in five. Help yourself and pay the tin."'],
  felt: ['Shut, softly. A sign on the handle: "Sleeping until four."', 'The pot is lidded, the lamps are down. Back at nine.', 'Closed. Shoes outside the side door: the keeper is asleep upstairs.', 'A card: "Back at nine. Warm milk from nine and a quarter."'],
  listening: ['Shut. The bench outside has a cushion on it for whoever passes.', 'Closed until eight. Last week\'s programme is on the counter.', 'The pot is lidded and the keeper is at the tea dance.', 'A card in large letters: "Back at eight. Ring the bell if you must. Gently."'],
};
// the card over the lids
export const BROTH_CARD = [
  'A card over the lid tray: "Lid on. An open cup goes cold four times as fast here. That is the air, not the cook."',
  'Chalked over the lids: "Lids home. Any lid to any stall."',
  'A card, in three hands: "Lid on." Under it, "It is on." Under that, "It is on crooked."',
  'A printed card, faded: "Heliox carries heat off a cup about four times as fast as old air. A lid is the difference."',
];
// the pot: what it costs to keep it hot (finds free-heat)
export const BROTH_POT = [
  ['The pot costs nothing to keep hot. The loop under the floor is sixty-five degrees, waste heat from below, and this pot is hung on it.', 'You pay for the pepper and my hour. The heat came free.'],
  ['Ask the loop. It runs at sixty-five degrees under every stall in the drum, off the works below, and nobody pays for it.', 'If I had to heat this pot by the hour I would charge you a kay a cup.'],
  ['Free. The red wheel lets the loop in, the other pipe lets it out, and the broth sits at a little under sixty-five all day.', 'The pepper is dear. The heat is not.'],
  ['The heat is the drum\'s waste, sixty-five degrees, piped past every kitchen. The Felt Mill wets its felt in the same water.', 'Pepper, stock, my time. That is the quarter of a kay.'],
];
export const BROTH_RETURN = ['Back on the rack. Thank you.', 'Any cup to any stall. This one has been to every stall in the street.', 'Rinsed, racked, out again in an hour.', 'The keeper chalks one more on the slate by the rack.'];
export const BROTH_NOTICE = {
  peal: [['AFTER PRACTICE', 'pepper broth', 'ringers first', 'neighbours second'], ['PART ROOM', 'basses short again', 'bring a friend', 'with a chest'], ['THURSDAY', 'three pots', 'cups carried', 'to the 39'], ['PEAL COURT RINGERS', 'practice 7 to 10', 'thank you for', 'your patience']],
  hands: [['POINT', 'one finger: a cup', 'two: two cups', 'wave: the bill'], ['THURSDAYS', 'bells from seven', 'sit on the stone', 'you will see'], ['DEAF CLUB', 'Fridays after supper', 'cards', 'hearing welcome'], ['FORTY SIGNS', 'Tuesdays', 'in the hand room', 'patience not included']],
  lending: [['SCHOOL LEAGUE', 'Schoolside 7', 'Pram Hill 6', 'us 2'], ['HALF CUPS', 'under ten', '0.12', 'ten is ten'], ['BLOCK CHOIR', 'Tuesdays 19:30', 'not very good', 'come anyway'], ['LOST', 'a satchel', 'one spinball', 'two wrong sums']],
  ringside: [['NIGHT CUP', 'extra pepper', 'from midnight', 'for the shift'], ['THE LONG ANSWER', 'in at 03:04', 'heard at this hatch', 'by eleven'], ['FELT MILL', 'hands wanted', 'lamp-night', 'a hot loop'], ['SHIFTS', '06:00', '14:00', '22:00']],
  felt: [['QUIET', 'day sleepers above', 'eight till four', 'lids are felted'], ['NINE O\'CLOCK', 'we ask again', 'next Booking Day', 'last time 39'], ['WARM MILK', 'pepper and sugar', 'a singer\'s drink', 'and a sleeper\'s'], ['READING ALOUD', 'Thursdays at eight', 'the still room', 'softly']],
  listening: [['ELDERS\' CHOIR', 'afternoons', 'slowly', 'sopranos may sit'], ['TEA DANCE', 'Thursdays', 'half a g', 'partners lent'], ['THE EAR ROOM', 'Mondays', 'plugs free', 'patience fitted'], ['PROGRAMMES', 'in the box', 'read them', 'slowly']],
};
// the third thing on the menu, by region
export const BROTH_THIRD = {
  peal: { id: 'thursday', name: 'A Thursday cup, carried', price: 0.25, desc: 'Paid here, carried by a ringer to a house that voted against the bells. It is not an apology.', line: 'I will put it on the tray. A ringer will take it up after ten. Everyone knows what it is.' },
  hands: { id: 'ginger', name: 'Ginger broth', price: 0.25, desc: 'The same pot with more ginger. Pointed at more than any other.', line: '(signed) Ginger. Good choice. Lid on.' },
  lending: { id: 'half', name: 'Half a cup', price: 0.12, desc: 'For anyone under ten, and anyone who asks politely.', line: 'Half a cup. You are under ten. I can tell from here.' },
  ringside: { id: 'night', name: 'Night cup, extra pepper', price: 0.25, desc: 'For the lamp-night shift, and anyone awake with them.', line: 'Extra pepper. You will be awake until the answer comes in.' },
  felt: { id: 'milk', name: 'Warm milk with pepper and sugar', price: 0.3, desc: 'Vat milk, a pinch of pepper, a spoon of sugar: a singer\'s drink, and a sleeper\'s.', line: 'For the singer in you, or the sleeper. Lid on.' },
  listening: { id: 'milk', name: 'Warm milk with pepper and sugar', price: 0.3, desc: 'Vat milk, a pinch of pepper, a spoon of sugar. The elders\' choir swears by it.', line: 'Hold it with both hands. Half a g, but still.' },
};
export const BROTH_THURSDAY = [
  'A tray by the door with cups on it, each with a paper tag: house numbers, fourth terrace, sixth terrace. After the block court the ringers carry them up.',
  'The tray of Thursday cups: twenty-four tags in a ringer\'s hand. "Flat 9. Flat 6. Flat 31." The numbers of the houses that voted to end at nine.',
  'Cups lined up on a tray, tagged with flat numbers. A card: "Thursday cups. Carried after the court. Not an apology."',
  'Thirty cups on the tray and a list beside it. Somebody has written "and Flat 9 twice, they were very cross" at the bottom.',
];

// ---------------------------------------------------------------------------------------------------------------
// shop.quiet: felt for doors, plugs for ears
// ---------------------------------------------------------------------------------------------------------------
export const QUIET_HOURS = { peal: [9, 19], felt: [10, 20], ringside: [6, 22], listening: [9, 17], lending: [9, 19], hands: [9, 19] };
export const QUIET_ASK = [
  ['A new door felt is 1.6 kilograms. New fibre is twenty-five kays a kilo, so forty kays.', 'Remade from your old one, six tenths. Bring your old one.'],
  ['Plugs are free at the ear room. These are prettier.', 'And they come on a cord, so you lose both or neither.'],
  ['Felt for a door is forty kays new. Everyone brings the old felt back.', 'Old felt goes to the mill, comes back as your new felt, and nobody can tell.'],
  ['Three layers deep is what the quiet houses hang. Two will do for a bedroom. One for a door that only sulks.', 'I cut to the door. Measure it before you come, or bring it.'],
  ['People think quiet is bought. Quiet is hung, a quarter of a wavelength off the wall, and remade every thirty years.', 'You cannot buy a quiet flat in Carillon at any price. You can buy felt.'],
];
export const QUIET_REGION = {
  peal: [
    'Felt\'s up on the door. Thursday tomorrow. That is what I hear all Wednesday.',
    'Two door felts and the plugs with the little bells on. Those are for children, I tell them. They know what they are for.',
    'Felt inside the door, felt outside the door. The bells still find the cups.',
    'Thursday afternoons I cut while you wait. The queue goes out of the door and round the court.',
    'My mother sold felt on this street for fifty years and she never once complained about the bells. She was deaf by sixty, mind.',
  ],
  felt: [
    'Felt hung on 1,412 doors in this street. Doors without: six. We know which six.',
    'Double felts, inside and out. Most of this street keeps two.',
    'Softly, please. The shop over mine sleeps till four.',
    'Bring the old felt back and it is point six. New, it is forty. Everyone brings the old felt back.',
    'I sell the cards too. "Sleeping until four." "Sleeping until noon." "Asleep. Come back."',
  ],
  ringside: [
    'Plugs on a cord. Lose one and you lose both, that is the idea.',
    'Day sleeper cards for the handle, a kay for ten. "Knock with your knuckles, not the bell."',
    'Felt Mill hands buy their plugs here because they say the ear room\'s are too kind. They want them to hurt a bit going in.',
    'Half my felt comes in on the crate from the mill and goes straight out on somebody\'s door.',
    'Plugs in, cab called, home by nine, asleep by ten. I sell the plugs.',
  ],
  listening: [
    'Felt for chair feet. Half a g and a dropped chair still makes a noise, it just takes longer about it.',
    'Plugs on a cord, spectacles on a cord. My customers are more cord than anything.',
    'Knit covers for the plugs. Rose, oatmeal, bronze. Nobody needs them. Everybody has them.',
    'Some of them come in for plugs and some of them come in because they cannot hear anything any more and like the colours.',
  ],
  lending: [
    'Felt for the nursery door, mostly. A baby sleeps through anything. The parents do not.',
    'Plugs for wash night. The laundry drums are louder than any choir.',
    'Children\'s plugs with the little bells. You can find them in the toy box by the bell.',
    'The lending hall lends felt too. I sell to the people who want their own.',
  ],
  hands: [
    'We sell more felt for the floor than for the door here. A floor that rings is a floor nobody can feel.',
    'Plugs for the hearing neighbours, mostly. They complain about the bells. We like the Thursdays.',
    'Felt curtains in pale colours, so a hand reads against them.',
    'Cream felt, always. Rounds takes cream.',
  ],
};
export const QUIET_CLOSED = {
  peal: ['Shut. Bolts of felt in the window, rolled and labelled.', 'A card on the door: "Back at nine. Thursday: cutting while you wait."', 'Closed. A door felt is hung across the inside of the glass.', 'The keeper has gone. The take-back bin outside is full.'],
  felt: ['Shut, softly. "Sleeping until four" on the handle.', 'Closed. The lamps are down to almost nothing.', 'A card: "Back at ten. Knock softly. No, softer."', 'Closed. A pair of soft shoes by the door.'],
  ringside: ['Shut for the night. Back at six, before the shift.', 'A card: "Back at six. Plugs on the hook outside, take a pair, pay the tin."', 'Closed. A crate of returned felt for the mill by the door.', 'The shutter is down. "Day sleeper" cards in a box on the sill.'],
  listening: ['Shut. A bench outside, a cushion on it.', 'Closed until nine. Knit plug covers in the window.', 'A card in large letters: "Back at nine. Come in slowly."', 'Closed. The keeper is at the afternoon choir, listening.'],
  lending: ['Shut. A felt is airing over the rail by the door.', 'A card: "Back at nine. Wash-night plugs on the hook."', 'Closed. A pram parked by the door, empty.', 'The keeper has gone to collect a child.'],
  hands: ['Shut. The lamp-push is taped over.', 'A slate in the window: "Back at nine."', 'Closed. Cream felt in the window.', 'Dark, but for the violet lamp over the door.'],
};
export const QUIET_BIN = [
  'The take-back bin: "Old felt here. It goes to the mill on the twelfth and comes back as somebody\'s door."',
  'A card on the bin: "Same felt. Old felt in, new felt out. Do not be shy about the colour."',
  'The bin is chalked: "Taken back this week: ' + '{n}' + '. Sent to the mill: all of them."',
  'Over the bin: "Giving someone new felt is a small rudeness. Bring them their old felt remade."',
];
export const QUIET_NOTICE = {
  peal: [['THURSDAY', 'felts cut', 'while you wait', 'from two'], ['TO LET', 'a flat on Choir Street', 'not a quiet one', 'there are none'], ['PLUGS', 'with little bells', 'for children', 'and others'], ['SAME FELT', 'bring the old', 'point six', 'remade']],
  felt: [['THIS STREET', 'felt on 1,412 doors', 'without: 6', 'we know which six'], ['QUIET HOUSE', 'rooms by the hour', 'felt three deep', 'nothing that ticks'], ['LOST', 'one plug, left, grey', 'the right one', 'misses it'], ['BAFFLES', 'down on the twelfth', 'two loud days', 'sorry in advance']],
  ringside: [['DAY SLEEPERS', 'eight till four', 'knuckles', 'not the bell'], ['FELT MILL', 'old felt in', 'new felt out', 'same felt'], ['PLUGS', 'on a cord', 'lose one', 'lose both'], ['INN', 'plugs on the hook', 'trains till one', 'beds by the night']],
  listening: [['KNIT COVERS', 'rose · oatmeal', 'bronze', 'for your plugs'], ['CHAIR FEET', 'felt, cut to fit', 'half a g', 'still a noise'], ['THE EAR ROOM', 'plugs fitted free', 'these are', 'prettier'], ['THANK YOU', 'to whoever', 'turned the choir down', 'nobody did']],
  lending: [['WASH NIGHT', 'Wednesdays', 'plugs for the drums', 'not the choir'], ['NURSERY FELT', 'cut to the door', 'babies sleep', 'parents might'], ['SAME FELT', 'bring the old', 'point six', 'remade'], ['LENDING', 'felt lent too', 'at the hall', 'for a night']],
  hands: [['FLOOR FELT', 'so the floor', 'carries the bells', 'to your feet'], ['CREAM', 'Rounds takes cream', 'hands read', 'against it'], ['SAME FELT', 'bring the old', 'point six', 'remade'], ['HEARING GUESTS', 'press the lamp', 'it flashes', 'inside']],
};
export const QUIET_BELL = [
  ['The keeper rings a hand bell in the open, then holds three layers of felt round it and rings it again.', 'It is the same bell. The second time it sounds a long way off.'],
  ['A hand bell on the counter and a felt sleeve beside it. Bare, it rings across the shop. In the sleeve it is a knock in another room.', 'That is what you are buying.'],
  ['The keeper strikes the bell, then muffles it in a door felt and strikes it again.', '"Your neighbour hears the second one. That is the whole of my trade."'],
  ['Ring it bare. Then ring it behind the felt.', 'The felt takes the top off the note and leaves a hum, about what a choir sounds like through a good door.'],
];
