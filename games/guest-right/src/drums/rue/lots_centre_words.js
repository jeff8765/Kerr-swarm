// What the player reads and hears in Rue's centres (content/drums/rue.md, sections 3, 4, 5 and 10). {braces} are filled
// from the block: {block}, {hall}, {cook}, {first}, {dish}, {Dish}, {line}.

// ---- the Mill hall ------------------------------------------------------------------------------------------------
export const MILL_KEEPER = {
  any: [
    'Eat first. Then read the board, if you must.',
    'The Mill table is everybody\'s. Guests included. Especially guests.',
    'Nobody under thirty admits they eat here. Look at them all.',
    'Lids back on the rack, please, face down. The lids remember.',
  ],
  fallows: [
    'Sit at the near tables. The far bays have had their benches up since the stop.',
    'I\'m not asking when. I\'m asking whether you\'ve eaten.',
    'Wednesday the urn stays on till the last name. Nobody sits alone with a card.',
    'The cots at the far end are to lend. If you know anyone drawn, send them here.',
    'Room four\'s got a wanderer in it, they say. If that\'s you, you eat here like anyone.',
  ],
  middlings: [
    'Choir\'s on Thursday. They practise in the far bay and we pretend to enjoy it.',
    'Block meeting Monday, ten minutes. It will be twelve.',
    'Nothing to report. That is the best kind of hall.',
    'Tidemark lost again. Do not mention it near the far table.',
    'The Count\'s a number. The jook is a fact. Have the jook.',
  ],
  stillwater: [
    'The far bay is for reading. Eat this end, read that end, talk outside.',
    'Tea at the door is 0.02 a pot. The quiet is free.',
    'Nobody asks here. Not when, not why. Sit anywhere.',
    'Spoons down gently. They carry, in this room.',
  ],
  handsels: [
    'Tea first, supper second, and the dance through the wall on Mondays and Thursdays.',
    'Mind the step. Everyone does, at half a g.',
    'The cake is Thursday\'s. It improves.',
    'Sit in the settles. They hold you up. That is what they are for.',
    'We voted for children and got them. They are downstairs, being loud. Have some tea.',
  ],
};
export const MILL_FIRST = {
  any: [['Have you eaten?', 'Then take a tray from the trolley. Today it is {dish}. {line}', 'No ticket and no kays. It is the Mill table: from the commons, for the block and for anyone the block has in it.'],
    ['You\'re the guest. The card says so, and so does your face.', 'Today it is {dish}. {line}', 'Sit with whoever is at the near tables. Rue sits with its own, sixteen to a table. Today you are its own.'],
    ['Tray, bowl, lid. In that order.', 'Today it is {dish}. {line}', 'Mill starch, Vat protein, Garden greens, everything under a lid. Nothing to pay.']],
  stillwater: [['(quietly) Tray from the trolley. Lid stays on to the table.', 'Today it is {dish}. {line}', 'Free, like the quiet.']],
  handsels: [['Tea or supper? Both, then.', 'Today it is {dish}. {line}', 'The urn is on, it has always been on. Free, as it was before the Count and will be after.']],
};
export const MILL_AGAIN = ['Back again. Tray\'s on the trolley. Lid back on the rack after.', 'Seconds are allowed. Thirds are frowned on, in this drum, for reasons.', 'Same as before: {dish}. It has not changed since you went.', 'Help yourself. The hatch is not a ceremony.'];
export const MILL_LID = [
  'Steam goes sideways off the bowl. Lid back on: in this air it is warm in ten seconds and cold in a minute.',
  'Under the lid, {dish}. It smells of black vinegar and the loop.',
  'The lid is numbered inside in somebody\'s paint, and the rack has a gap where it lives.',
  'You lift it and the steam leans a finger\'s width spinward before it rises.',
];
export const MILL_URN = {
  any: ['The urn has been on since before the Count: {urn} days, the card on it says, and counting.', 'Tea from the urn, free. The cups are on the shelf above, every one different, every one mended.'],
  fallows: ['Tea from the urn. A card: "Wednesday: the urn stays on till the last name."', 'The urn is warm to the touch. A child has drawn a face on its card. The face looks patient.'],
  middlings: ['Tea from the urn. A card: "Block meeting Monday. Ten minutes. Bring your own cup."', 'The urn ticks as it keeps warm. Somebody has written the league table on the back of its card.'],
  stillwater: ['A pot of tea from the urn, 0.02 at the door. The pots are felt-cosied so the lids do not rattle.', 'Tea, and a card: "Pour slowly. It is the loudest thing in the room."'],
  handsels: ['Tea from the big urn, and a slice of whatever is under the cover. The urn is older than the Count and a little younger than most of the room.', 'Tea. The cups have saucers here. Nobody else in Rue bothers with saucers.'],
};
export const MILL_PAR = ['The block\'s guess in the par book, chalked by the door: year {y}, day {d}.', 'Under it in smaller hands: {others}.', 'At the foot: "Guests may guess for nothing on the guest slate. Residents only for kays."'];
export const MILL_DRAW = [
  'Draw night. The urn stays on till the last name. Nobody need sit alone with a card.',
  'The names reached every board in Rue by noon. People read the board and then read their tea.',
  'A couple by the board have a yellow card face down between their cups. Nobody comments.',
];
export const MILL_SHUT = ['The hatch shutter is down. Chalked on it: "Breakfast from seven. The urn is on. Help yourself to a cup."', 'Benches up on the tables, the floor swept, one lamp in three. The urn is still on. It is always on.'];
export const FALLOWS_COTS = [
  ['A card on the covers: "Cots, prams and a high chair, all mended, free to anyone with a licence. Flat 4-112. We had three. You know how it was."', 'Every cot has a luggage label: to lend.'],
  ['Prams under dust sheets, a high chair, a box of small clothes. A label: "To lend. Drawn couples first. Sorrel returns them clean."', 'The near pram has been chalked on: "Pim\'s, once. Too small for Pim now."'],
  ['The far bay holds the cots nobody needs this year, stacked and covered.', 'A card: "If you have a licence, take one. If you have a licence and a cake, take two."'],
];
export const MIDDLE_LEAGUE = ['Sluicegate', 'Plumbline', 'Even Keel', 'Registry Walk', 'Tidemark', 'Washday', 'Common Lock', 'Weirbank', 'Fair Shares'];
export const MIDDLINGS_CHOIR = [
  ['Music stands in a horseshoe, chairs behind them, a pitch pipe on a string.', 'The slate: "Choir, Thursdays. New members welcome. Old members also welcome back, especially the one who could hold a note."'],
  ['The choir corner: twelve chairs, three stands, a box of copies held together with clips.', 'Somebody has chalked a bass clef on the slate and drawn a sad face beside it. The basses are at the rink.'],
];
export const STILL_READING = [
  ['Reading tables at the far end, felt on top, a lamp to each pair of chairs.', 'A card: "Reading tables: no talk, no Count, no par book. Tea at the door, 0.02 a pot."'],
  ['Two people reading at the far tables, a page turning now and then, and nothing else.', 'A card propped against a lamp: "Shh." Under it, smaller: "We know you were about to."'],
];
export const HANDSEL_CAKE = [
  ['A cake under a mesh cover on a stand. The slate beside it: "Seed cake, Thursday\'s. Mock apple, every day. One slice each, then ask."', 'The cover has been mended with rose thread.'],
  ['The cake slate: "Today: seed cake. Tomorrow: seed cake, firmer."', 'A card: "Tea dance, Mondays and Thursdays, four to seven. Partners lift. Do not lift the band."'],
];
export const MILL_TABLE = {
  any: ['You sit at the end of a short table of sixteen. Somebody slides the salt crock along without looking up.', 'A table of sixteen, set across the room. The people at it know each other, and nod you in.'],
  fallows: ['A family at the far end of the table share out a bowl between three. The youngest is about eight, which in Rue is very young.', 'The woman next to you has a yellow card in her top pocket. She asks whether you have eaten, and nothing else.'],
  middlings: ['Two teachers at the table are marking the same essay, from opposite ends.', 'Someone is explaining the Middle League table to someone who did not ask.'],
  stillwater: ['Nobody at the table speaks. A woman passes you the vinegar with a small nod.', 'The table is half empty, and the half that is full is reading.'],
  handsels: ['An old man next to you is doing the par book sums on a napkin. "Year twenty-two, day three hundred," he says. "Every week."', 'The settle holds you up. The woman opposite says she handed down in year three and has not regretted the lift once.'],
};

// ---- the cookhouse ------------------------------------------------------------------------------------------------
export const COOK_MENU_DAY = [['Blight-cheese toastie', 0.45], ['Crackling "steak"', 0.35], ['Mock apple pie', 0.30], ['Thin broth, very hot', 0.20]];
export const COOK_MENU_NIGHT = [['Thin broth, very hot', 0.20], ['Broth with a rice ball', 0.30], ['Crackling "steak"', 0.35], ['Toastie, once a shift', 0.45]];
export const COOK_LINES = {
  any: ['Fry once, for everybody.', 'Lid on. Walk it to your seat. Then lid off.', 'The crackle is the point. The steak was never the point.', 'Lovage says it\'s adequate. Lovage had four.'],
  kitchens: ['Herb Row comes here to eat, then goes home and says it\'s sad here. With crumbs down its front.', 'Cinnamon. Then more cinnamon. Then stop. That is the whole pie.', 'Sixty years we\'ve been cooking this. Ten, my gran says. Felt like sixty.', 'No Count talk at this counter. It is on every platform if you need it.'],
  shifts: ['Broth, very hot. And a rice ball. And a chair. That is the usual.', 'Morning. Or night. Same thing, love.', 'Line Five comes off at half four. Then we are busy for twenty minutes, then we are not.', 'Whisper going out. The street is asleep, and the street is us.'],
};
export const COOK_FRY = ['The basket goes down into oil that started warm off the loop. Everything that was ordered since the last fry goes in at once, and the room is loud with it for four minutes.', 'You join the fry. The cook drops the basket, and six people\'s orders crackle in the same oil.', 'The fry: one basket, one heat, a dozen orders. Nobody waits for their own.'];
export const COOK_SHUT = {
  kitchens: ['The shutters are down. Chalked on them: "Open 09:00 to 21:00. The fryers start from the loop at ten to nine. Come together and we fry once."', 'Shut for the night. The stools are up on the shelves and the hood is dark. A card: "Broth at the night counters in the Shifts, if you must."'],
  shifts: ['Shut by day. Slate shutters down, chalked: "ASLEEP till 21:00. Broth all night after that. Knock and we will remember your face."', 'The cookhouse sleeps from nine till nine. The stools are up, the hood is cold. Somebody has chalked "YES WE KNOW" on the shutter and somebody else has wiped it.'],
};
export const COOK_TABLE = {
  kitchens: ['A table of four from Sorrel, lids on, very polite and very hungry.', 'A cook on her break eats someone else\'s toastie with her eyes shut.', 'Two kitchen hands argue about cinnamon with the seriousness of a vote.'],
  shifts: ['A crew in overalls, still smelling of the vats, eat broth without a word between them.', 'A sorter asleep with her chin on her fist, her lid still on.', 'Four from the platform crew split a tray of rice balls and talk about the first train like weather.'],
};

// ---- the book kitchen ---------------------------------------------------------------------------------------------
export const BOOK_KEEPER = [
  'Half an hour means half an hour. Ask Corin.',
  'Your pan, your scrub.',
  'Book Thursday early. Everyone cooks for their bunk-mate on Thursday.',
  'No, the pot is not yesterday\'s. It is the day before\'s. Better.',
  'Fill from the warm tap. The cold one is for washing up and for people who like paying.',
  'Hotplates by the half hour, 0.06 and the meter. The slate is the law. I am the slate\'s rag.',
];
export const BOOK_NAMES = ['Corin', 'Ama', 'Kemi and Yaw', 'Nnamdi', 'Bisi', 'Dario', 'Unni', 'Linnea', 'Ife', 'Tamsin', 'Oskar', 'Zeb', 'Priya', 'Mags', 'Juno', 'Tobi', 'Sefa', 'Rahel', 'Ines', 'Wren'];
export const BOOK_COOK = [
  'You fill a pan from the warm tap and set it on your plate. Three of you share the sink, and nobody speaks until the water boils.',
  'Noodles from your bag, greens from the shelf, a lid on the pan. The next booking is already standing behind you, politely holding a pan.',
  'You cook. Somebody at the next bay lends you salt without being asked. You lend them your lid without being asked. That is the book kitchen.',
];
export const BOOK_ROOM = [
  'Two lodgers at the next plate are cooking for their bunk-mates, who are asleep. They taste each other\'s and say nothing kind.',
  'Somebody is scrubbing a burnt pan at the far sink, slowly, as a penance.',
  'Six people eat standing up at the end of the long table, out of the pans, talking about rink time.',
  '"Half an hour means half an hour, Corin." Corin, at bay fourteen, is on his second half hour.',
];
