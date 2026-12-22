// special.house: what a house says (content/drums/tansy.md, sections 3.4, 5 and 10). Every line a player reads in every
// block has at least four alternatives, picked by the lot's seed; region lines differ by where the house stands.

// The first word of a house's name ("<FIRST> House"): the design's naming halves, and the things houses were refounded
// round. Clock is Clock House at home and Library is Library House on Library Walk: neither is used here.
export const HOUSE_FIRST = ['Cord', 'Bell', 'Lamp', 'Ribbon', 'Seal', 'Folio', 'Quire', 'Stencil', 'Index', 'Vellum', 'Carbon', 'Rubric', 'Gauge', 'Truss',
  'Crown', 'Calyx', 'Cooper', 'Stave', 'Hoop', 'Valve', 'Tracing', 'Label', 'Lading', 'Manifest', 'Codex', 'Cipher', 'Phial', 'Flask', 'Gantry', 'Mother',
  'Key', 'Badge', 'Bench', 'Spare', 'Kept', 'Round', 'Long', 'Glide', 'Margin', 'Second'];

// The guest desk's card (section 5), the same everywhere, and the steward's lines.
export const DESK_CARD = ['Guests: three nights on guest-right.', 'Your room is on the drum.', 'Supper at 18:30 on the house.', 'Breakfast at any Mill table.'];
export const STEWARD = [
  'Guest, or calling? Either way, sign the book. Two copies. The blue one\'s yours.',
  'If you\'re one of ours, your key\'s on the board. If you\'re one of somebody else\'s, sit down anyway.',
  'Rooms are on the drum. Supper\'s on the house. The lamp in every room is turned down. Turn it up.',
  'We\'ve {free} free tonight. If you need one and you\'ve a card from the Houses\' Desk, it\'s yours.',
  'Members go up the stair. Guests go down the corridor. Everybody comes to supper.',
  'Ring the rope if the desk is empty. Someone always comes. It\'s what the rope is for.',
];
export const STEWARD_NIGHT = [
  'The steward is asleep in the chair behind the desk, a blanket over her knees and the callers\' book open under one hand.',
  'Nobody at the desk. A card on it: "Ring the rope. Somebody sleeps near enough to hear."',
  'The night steward looks up from a slip book, nods at the corridor, and goes back to it.',
  'A lamp on the desk, turned low. A key board. The house asleep above you, ninety people breathing through felt.',
];
// the bell rope at the door: who comes, by region
export const BELL_COMES = {
  houses: ['The bell goes somewhere above the lobby. A member leans over the gallery rail: "Coming." She does not come; the steward does.', 'Far up, the bell. Then slippers on the stair, and the steward with a napkin still over one shoulder.'],
  stacks: ['The bell, once, very quietly: the clapper is wrapped in felt. A keeper comes out of the corridor in a carbon coat, cold from the vaults.', 'The bell is muffled in felt, by vote. Somebody comes anyway, with a pencil behind each ear.'],
  holdings: ['The bell, and a child runs to the desk first: "Are you a guest. Where from." Then the steward, apologising for the child, not meaning it.', 'The bell. A member\'s grandson, who is not a member, answers the door as if he were.'],
  stayers: ['The bell, and from the armchairs in the lobby three people say "Desk," at once, and none of them get up.', 'The bell. An old man with a gold ribbon on his lapel comes to the desk and says he is not the steward but he will do.'],
  lines: ['The bell. Somebody on the gallery hisses "Nights," and points at a door with a card on it. The steward comes on tiptoe.', 'The bell, and a member in line whites comes out of the corridor still lacing her boots.'],
  faircopy: ['The bell. A long pause. The steward comes slowly and reads your face twice.', 'The bell. Somebody on the gallery calls down, "Read it back," out of habit.'],
  packing: ['The bell. A member with seal tape round one wrist comes to the desk at a jog.', 'The bell, and a trader from another drum, lodging here, answers it because he was nearest.'],
};
// the callers' book at the desk
export const BOOK = [
  'A ruled book with a carbon under every page: callers and guests sign, members do not. The house knows its members.',
  'The callers\' book, two copies bound together, the second on blue. Every line has a name, a day and where from.',
  'A book open at today. Lines in many hands. One says only "the man about the boiler".',
  'The callers\' book. The pencil is on a string, and the string has been mended in red.',
];
export const BOOK_AGAIN = ['Your line is in the white, in your own hand: {line}', 'The steward has ticked your line, as she ticks every line, twice.', 'Under your line somebody has written, small: "welcome". Under that, in another hand: "welcome".', 'Your line, and the blue under it gone with you.'];

// guest rooms: who slept there, where from (never the player; any drum on the Row and beyond)
export const FROM = ['Sorrel', 'Kittiwake', 'Chervil', 'Rue', 'Lovage', 'Dulse', 'Sloe', 'Borage', 'Carillon', 'Gloaming', 'Madder', 'Ochre', 'Spelt', 'Squall', 'Yarrow'];
export const LAMP_NOTE = ['lamp: turned down by the last guest, as usual', 'lamp: down again. Why.', 'lamp: all the way down. We do not know why.', 'lamp: down, of course'];
export const ROOM_LOOK = [
  'Eleven square metres. A bed made tight, a hook, a chair, a jug with a lid from the hot tap, a lamp with a dimmer turned to nothing.',
  'A guest room: the bed under a blanket in the house\'s colour, the jug, the chair, and on the shelf a slip book with a carbon, for the card home.',
  'The room is the size of the bed and a person standing beside it. A card on the shelf: "Write your card home here. Keep the blue."',
  'A bed, a chair, a hook with a coat hanger and nothing on it, a lidded jug still warm. The lamp is down to a glow.',
];
export const LAMP_UP = [
  'You turn the dimmer. The room comes up to three hundred lux, cream walls and all, and looks like somewhere a person might sleep.',
  'The dimmer is stiff from being turned down. You turn it up. The slate on the door will say so.',
  'Up. The lamp fills the room. The steward, passing, says "Thank you," as if you had done it for her.',
  'You turn it all the way up. Now the next guest can turn it down.',
];
export const LAMP_AGAIN = ['The lamp is up. The slate on the door says so, in the steward\'s hand.', 'Still up. Nobody has turned it down since you were here.', 'Up, as you left it. Somebody has written "a guest read the notice" on the slate.', 'The lamp is up and the room is a room.'];

// the copy shelf (for the Spare)
export const SHELF = [
  'For the Spare: leave what you want kept, in two copies, with your name on both. Collected Mondays.',
  'Papers in pairs, tied with string, each with a name on both copies: letters, a recipe, a play in pencil, a child\'s drawing labelled twice.',
  'The shelf is three deep in papers by Sunday. On Monday the cart takes them to the copy room and the copy room sends them up the wall.',
  'Every bundle has a tag. Every tag has a name. One tag says "nobody in particular, kept anyway".',
];
export const LEAVE = [
  'You write a line on two sheets, your name on both, and leave them on the shelf. The steward gives you a receipt with a carbon.',
  'A note, twice, string round both. On Monday it goes up the wall to the Spare. The blue receipt is yours.',
  'You leave a page for the Spare: where you slept, and who cooked. Both copies signed. The shelf takes it with the rest.',
  'Two copies of a line about this house, tied and tagged. "Kept at both ends," the steward says. "Now you are, a bit."',
];

// the long table and the kept seats (section 5, `househall`, smaller here)
export const KEPT_WHY = ['away, married late', 'away, a season at the Spare', 'away, nursing a sister in Holdings', 'away, on a line year at forty, for a bet', 'away, gone to Sorrel for a wedding and stayed', 'away, back soon'];
export const KEPT_SEE = [
  'A plate, a folded napkin on the seat, and the chair pushed in square. Nobody sits there.',
  'The napkin on the kept seat has been ironed this week. Somebody does that.',
  'A chair with a cushion nobody sits on. The lamp over it is not lit.',
  'Kept. The brass plate polished. The chair facing the table, waiting.',
];
export const STOOL = [
  'You take a guest\'s stool at the table\'s end. The member beside you moves her elbow in, which is a welcome.',
  'A stool by the kitchen end. Lids come down the table hand to hand. Lids off when it reaches you.',
  'You sit on a stool among ninety-odd chairs. Somebody passes you a lid, then the dish under it.',
  'A stool, and a member across the table asks where you have slept, and nods as if you had answered well.',
];
export const COOK = [
  'Supper at half six. On the house. Don\'t come early, I\'ll put you to peeling.',
  'Sit closer. There are {members} of us and you.',
  'That chair\'s kept. Don\'t. It\'s not superstition, it\'s manners.',
  'Lids off when it reaches you. Not before.',
  'Where\'ve you slept. Then you\'ve not eaten. Sit.',
  'Draw Day we cook for four blocks. Tonight it\'s only us. It feels like a holiday.',
];

// the region's painting on the gallery front and its notice by the desk (section 3.4 and section 10's notices)
export const GALLERY_LINE = {
  houses: 'WE FEED THE ONES WHO WIN AND THE ONES WHO DON\'T',
  stacks: 'KEEP A COPY · KEEP THE COLD',
  holdings: 'A ROOM AND A HALL FOR LIFE',
  stayers: 'BY AGE, NEXT TIME',
  lines: 'NO VAT TALK AFTER THE BELL',
  faircopy: 'READ IT BACK',
  packing: 'TAG, COPY, SEAL, SUPPER',
};
export const REGION_NOTE = {
  houses: [['DRAW DAY KITCHEN', 'We cook for this quarter\'s blocks again.', 'Volunteers to the hall. Sign twice.', 'Nobody need go to the rail.'], ['ELECTIONS THIS YEAR: 2', 'Names to the hall by month\'s end.', 'Say why in one page. One.', 'We will read it twice.']],
  stacks: [['VAULT SHIFTS', 'Down 06:00 · 14:00 · 22:00', 'Up the same, eight hours later.', 'Quiet before ten. Keepers sleep.'], ['QUIET BEFORE TEN', 'Night keepers sleep on the gallery.', 'Write it down instead.', 'Keep a copy.']],
  holdings: [['THE REGISTER, THIS HOUSE', 'Members born to a place: most.', 'Chose a hall over a household: all.', 'Born outside: three. We counted.'], ['CHILDREN WELCOME', 'Visiting grandchildren may eat.', 'They may not sit in a kept seat.', 'They know. They do it anyway.']],
  stayers: [['PETITION · BY AGE', 'Table in the lobby, Tue to Thu.', 'Count read Thursday noon.', 'Guests may hold the pen.'], ['LAMPS AT 21:30', 'The elders voted.', 'The elders were asleep by 21:35.', 'Ring softly after.']],
  lines: [['NIGHTS ON THE GALLERY', 'Doors with a card are asleep.', 'Back by the shift, 06:00.', 'Whisper. In this air it carries.'], ['SHIFT SUPPER', 'Lates eat at 21:45, at the table end.', 'Lids on, the hands eat fast.', 'No vat talk after the bell.']],
  faircopy: [['CALLERS AT HOME', 'Pairs may call at the table after 20:00.', 'Not during supper.', 'Not loudly. Desk 20 is a will.'], ['HANDRAILS', 'Hold them on the stair.', 'Half a g, and your knees', 'have not been told.']],
  packing: [['FIRST GLIDE 05:12', 'Members on the glide eat at 04:30.', 'Kitchen leaves it under a lid.', 'Do not eat the stock.'], ['TRADERS LODGING', 'Season rooms on the corridor.', 'Pay the house in hours, not kays.', 'Sorrel\'s crates back by Friday.']],
};
// what the gallery's members are doing, by region and the hour band
export const GALLERY = {
  houses: ['Members going up and down the stair with cups. A door open on the gallery, somebody\'s radio of a voice reading aloud.', 'Ninety doors round three sides, each with a plate and a lamp. Most are shut. Two are open and talking to each other across the hall.'],
  stacks: ['The gallery is hushed. Doors with cards: "vault night", "vault day", "do not knock, cold". Keepers in carbon coats asleep at odd hours.', 'A keeper on the gallery reads at the rail under a lamp, spectacles on a cord, a vial rack card for a bookmark.'],
  holdings: ['A grandchild runs the gallery\'s length and is told to walk, and walks, and runs.', 'Members\' doors with family photographs pinned to them, two copies each.'],
  stayers: ['Armchairs on the gallery, actual armchairs, at the doors. Three generations of somebody\'s visitors in them.', 'A gold ribbon tied on half the gallery\'s door knockers: petition week.'],
  lines: ['Half the gallery\'s doors have a card: "ASLEEP · back 21:30". The other half have boots outside them with line numbers on the heels.', 'Line whites drying over the gallery rail. A notice under them says not to.'],
  faircopy: ['On the gallery a pair are calling the house minutes, one reading, one writing, at a little table by a door.', 'Canes hooked on the gallery rail. Everyone up there is over ninety and nobody hurries.'],
  packing: ['Crate-pine chairs at the gallery doors, made of crates. A roll of seal tape on every other door handle.', 'Traders\' doors on the gallery, labelled with where they are from and when they are going back.'],
};

// the hours: a short line for the HUD, by part of the day
export const SUBS = {
  supper: 'supper · lids off when it reaches you',
  day: 'guests welcome · ring the rope',
  morning: 'guests going out · members coming down',
  late: 'the lamps down · ring softly',
  night: 'asleep · the desk lamp on',
};
