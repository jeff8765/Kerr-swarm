// Carillon's places, people and things (content/drums/carillon.md, sections 3 to 9). Shapes as in ARCHITECTURE.md,
// "Content data". The city-* records are the kinds of place every block has, in Carillon's words; the carillon-*
// records are ready for the builders after the first: each region's centre, each new lot kind's zone, each landmark.
// area: 'city' for the generated city; a landmark's area is its region id, so chatter tagged with it is heard there.

const P = (name, sign, area, kind, sub, blurb, keeper) => Object.assign({ name, sign, area, kind, sub, blurb }, keeper ? { keeper } : {});

export const PLACES = {
  // ---- the kinds of place every block has
  'city-avenue': P('an avenue', '', 'city', 'avenue', 'Carillon · runs spinward',
    'A block’s avenue, curving up ahead and behind. A felt baffle hangs across it every few metres, and the echo changes as you walk under one.'),
  'city-street': P('a street', '', 'city', 'street', 'Carillon · runs along the axis',
    'A block’s street, level as far as you can see, terrazzo underfoot. Footsteps ring on it and die on the felt runner down the middle.'),
  'city-court': P('a block court', '', 'city', 'atrium', 'Carillon',
    'The atrium where a block’s avenue and street cross, lit like an overcast day until seven. On choir night its ceiling is warmed to bronze for the hour of the practice.'),
  'city-hall': P('a hall', '', 'city', 'hall', 'Carillon · hall',
    'A block’s hall, laid like choir stalls: two sides facing across a clear middle, so that the room talks across itself. Lids hang numbered on the wall at one end.'),
  'city-shop': P('a shop', '', 'city', 'shop', 'Carillon',
    'One of a block’s shops, kept by someone who lives within a hundred metres of it. There is felt inside the door.'),
  'city-room': P('a block room', '', 'city', 'room', 'Carillon',
    'One of the rooms a block keeps for itself: a clinic, a part room, an ear room, a laundry, an office.'),
  'city-lobby': P('a lift core', 'CABS', 'city', 'lobby', 'Carillon · cabs and stairs',
    'A lift core’s lobby, one every hundred metres. The cab chimes when it comes, and the stair has a felt runner worn to the weave.'),
  'city-special': P('a block place', '', 'city', 'room', 'Carillon',
    'The large room a block is known for: a practice tower, a quiet house, a copy house, a school, a bath house.'),

  // ---- each region's centre (lot keys 'centre.facing', 'centre.arc', 'centre.lending'; the listening decks keep the plain hall)
  'carillon-hall-facing': P('a facing hall', '', 'city', 'hall', 'Carillon · peal, felt and ringside blocks',
    'Two tiers of benches down each long side, facing across a clear middle where the trolleys run. A choir step at one end, the lid wall at the other, and an answer slate at each end of the middle.'),
  'carillon-hall-arc': P('an arc hall', '', 'city', 'hall', 'Carillon · the hand quarters',
    'Tables in a long U open to the court, everyone seated on the outside facing in, so that every pair of hands can be seen from every seat. Servers work inside the U.'),
  'carillon-hall-lending': P('a lending hall', '', 'city', 'hall', 'Carillon · the lending quarters',
    'The block’s hall and its lending house in one room: facing stalls along the court, three-metre shelves of ladders, pots and lamps along the wall, one hatch for lids and one for loans.'),
  'carillon-long-table': P('a long table', '', 'city', 'hall', 'Carillon · the listening decks',
    'One long table, unchanged. The old say this is how all halls were before the facing tables came in.'),

  // ---- the new lot kinds (section 5), one zone record each
  'carillon-ringwell': P('a practice tower', 'RINGWELL', 'city', 'room', 'Carillon · six bells, half-muffled',
    'A ringing floor under a frame of six bells, every wheel swinging along the axis. Ropes come down through a guide ring to sallies at chest height; there is a dumb bell for learners.'),
  'carillon-quiethouse': P('a quiet house', 'QUIET HOUSE', 'city', 'room', 'Carillon · rooms by the hour',
    'A felt corridor with double doors at each end, and rooms of three by four metres off it, felt hung on battens well off the stone. Shoes outside a door mean someone is asleep.'),
  'carillon-copyhouse': P('a copy house', 'COPY HOUSE', 'city', 'room', 'Carillon · parts copied by hand and lent',
    'Two rows of slanted desks under lamps, a wall of shallow drawers by piece and voice, a return counter with a basket, and a crate of sheets too tired to lend.'),
  'carillon-spinball': P('a spinball court', 'SPINBALL', 'city', 'sport', 'Carillon · the league',
    'A court thirty metres along the axis, two terraces of standing room, the league table and a broth hatch. A pass round the drum curves; the best players throw it that way on purpose.'),
  'carillon-bellshelf': P('a bell shelf', 'BELL SHELF', 'city', 'room', 'Carillon · a bell for every child',
    'Shelves floor to ceiling, a hand bell in each cubby with a card of two names: the child’s and the one whose share it carries. A felt-topped table runs along the axis for ringing.'),
  'carillon-answers': P('an answer room', 'ANSWER ROOM', 'city', 'room', 'Carillon · the pieces sent and the answers',
    'A long felt room of listening booths, a bench for playing to a group, and a written wall with the words of every answer for those who cannot hear them.'),
  'carillon-lending': P('a lending house', 'LENDING', 'city', 'shop', 'Carillon · anything a household needs twice a year',
    'Shelves by weight, a counter, a stamp, and the lending board: what is out, what is late, and on the back, named with love, what is lost.'),
  'carillon-room-hands': P('a hand room', 'HAND ROOM', 'city', 'room', 'Carillon · forty signs, then four hundred',
    'Chairs in a half circle facing a bright plain wall, a mirror down one side, a slate of the week’s signs and a chart of the forty choir hands every child learns at school.'),
  'carillon-room-ears': P('an ear room', 'EAR ROOM', 'city', 'room', 'Carillon · hearing measured, plugs moulded',
    'A booth with a felt door, a bench of plug moulds, a shelf of ear trumpets to lend, and a chart of who hears what.'),
  'carillon-room-aunts': P('an aunts’ room', 'AUNTS’ ROOM', 'city', 'room', 'Carillon · where a child’s table meets',
    'A big table, a toy box and a slate of who is fetching whom.'),
  'carillon-shop-quiet': P('a felt and plug shop', '', 'city', 'shop', 'Carillon · felt for doors, plugs for ears',
    'Bolts of felt on rollers, a cutting table, door felts on hooks and a take-back bin for old felt bound for the mill.'),
  'carillon-shop-broth': P('a broth stall', '', 'city', 'shop', 'Carillon · pepper broth, lidded',
    'A pot held on the loop, a counter and cups with lids. The choirs’ favourite before a long piece.'),
  'carillon-shop-sallies': P('a rope shop', '', 'city', 'shop', 'Carillon · ropes spliced, sallies rewoven',
    'A long bench along the axis for laying rope out, spools, and sallies striped indigo and cream. Most of what is sold is washing line.'),
  'carillon-shop-lids': P('a lid mender', '', 'city', 'shop', 'Carillon · lids remade, cups rimmed',
    'A bench, a bin of clay, a press for rims and a wall of odd lids looking for their cups.'),
  'carillon-foursteps': P('the four steps', '', 'city', 'atrium', 'Carillon · a court middle',
    'A ring of four low curved steps, each with a voice cut into it: TREBLE, ALTO, TENOR, BASS. Anyone may start a round on one; whoever is about takes the next.'),
  'carillon-bellpost': P('the bell post', '', 'city', 'atrium', 'Carillon · a court middle',
    'A small bronze bell on a post, swinging fore and aft, with a violet lamp beside it. Rung once for every birth in the block; for a death the clapper is wrapped in felt and the lamp left lit for a week.'),

  // ---- the landmarks (section 6); built by later builders
  'carillon-peal': P('the Belfry, Peal Court', 'THE BELFRY', 'carillon-peal', 'hall', 'Carillon · Peal Court · decks 229 to 236 · 0.70 g',
    'A square well eight decks tall with a gallery on every deck and twelve bronze bells at the top, hung fore and aft and rung full circle from the floor. Choir Street runs up to its arch.'),
  'carillon-gloves': P('the glove choir of Rounds', 'THE GLOVE CHOIR', 'carillon-gloves', 'hall', 'Carillon · Rounds · deck 210 · 0.72 g',
    'A theatre of 208 seats raked down through two decks, hung with felt and lit violet, where sixty pairs of white gloves sing in hands.'),
  'carillon-choirs': P('the choir bowl', 'THE CHOIR BOWL', 'carillon-choirs', 'lawn', 'Carillon · the Hollow floor · 0.5 g',
    'A round floor forty metres across, thirty ranks for singers and four lawn terraces for listeners. From its foot the Reach runs down to Coda Lake.'),
  'carillon-window': P('the Windows', 'THE WINDOWS', 'carillon-window', 'hall', 'Carillon · behind the back wall',
    'Seven galleries beyond the radiators, glazed with a metre and a half of water, where every eight-year-old goes once with the grown-up they chose, to see the River.'),
  'carillon-felt': P('the Felt Mill', 'THE FELT MILL', 'carillon-felt', 'works', 'Carillon · the Keel · decks 5 to 9 · 0.99 g',
    'Where the drum’s quiet is made: old felt carded back to fibre, pressed in hot water off the loop and hung to dry down 420 metres of hall. Fewer than one hand in thirty sings.'),
  'carillon-tenth': P('the Quiet Tenth', 'THE QUIET TENTH', 'carillon-tenth', 'terrace', 'Carillon · the front wall · a tenth of a g',
    'A terrace right round the front end wall, a tenth of a g, with fern steps, a long bench and a letter arbour. No singing, humming, whistling, bells or music of any kind.'),
};

// The people of the three nights (section 9). offstage until a later builder places them (home and work are null).
const C = (name, short, age, role, line, look, voice) => ({ name, short, age, role, line, look, voice, home: null, work: null, offstage: true });
export const CAST = {
  maren: C('Maren Vass', 'Maren', 52, 'Felt Mill tester',
    'Teodor Vass’s granddaughter, who tests felt in the Mill’s dead room on the lamp-night shift and has never sung or signed. She wants to learn the forty hands before Friday, so as not to be the worst in the gallery.',
    { build: 'broad', height: 1.68, skin: '#8d5b3e', hair: '#2a2420', hairStyle: 'cropped', top: '#3a393f', lining: '#bcb2a1', bottom: '#2e2d33', accent: 'kerchief' },
    { pitch: 0.92, speed: 1.1, timbre: 'dry' }),
  benedek: C('Benedek Brannock', 'Benedek', 71, 'captain of the Peal Court Ringers',
    'Captain of the Peal Court Ringers, who splices ropes at Sallies on Choir Street. He rang beside Teodor for forty-four years and counts everything.',
    { build: 'medium', height: 1.88, skin: '#e3b99a', hair: '#d8d4cc', hairStyle: 'tied', top: '#e8dfcb', lining: '#4a2b4e', bottom: '#3a393f', accent: 'apron' },
    { pitch: 0.85, speed: 0.85, timbre: 'warm' }),
  svetla: C('Svetla Kaminska', 'Svetla', 29, 'conducts the glove choir',
    'Deaf; conducts the glove choir of Rounds and teaches at the hand school in Open Palm. Short and exact, by slate or interpreter.',
    { build: 'slight', height: 1.62, skin: '#c68e63', hair: '#1c1714', hairStyle: 'tied', top: '#e8dfcb', lining: '#8e7ac6', bottom: '#50627a' },
    { pitch: 1.05, speed: 1.0, timbre: 'soft' }),
  hollis: C('Hollis Lindqvist', 'Hollis', 104, 'retired copyist',
    'A retired copyist on the Nine O’Clock committee, on the Long Bench of the Quiet Tenth most days. Copied Teodor’s peal boards for forty years and voted against his Thursdays for sixty.',
    { build: 'elder', height: 1.55, skin: '#f0d2c0', hair: '#eeeae4', hairStyle: 'short', top: '#bcb2a1', lining: '#c79891', bottom: '#4a494f', accent: 'shawl' },
    { pitch: 1.0, speed: 0.8, timbre: 'dry' }),
  dorota: C('Dorota Nwosu', 'Dorota', 47, 'cook of the Treacleloft hall',
    'Cook of Treacleloft’s lending hall for twenty-one years. Warm, runs her words together, and calls you by what you are eating.',
    { build: 'broad', height: 1.70, skin: '#5c3a28', hair: '#141010', hairStyle: 'scarf', top: '#e8dfcb', lining: '#e2ce6d', bottom: '#50627a', apron: '#50627a', accent: 'apron' },
    { pitch: 1.0, speed: 1.15, timbre: 'warm' }),
  mina: C('Mina Akinola', 'Mina', 8, 'goes to the Window on Friday',
    'Eight years old, going to the Windows on the first round on Friday with her aunt. She tests the guest on all forty signs and passes them, just.',
    { build: 'child', height: 1.27, skin: '#6b4430', hair: '#1a1414', hairStyle: 'tied', top: '#e2ce6d', lining: '#50627a', bottom: '#3a393f' },
    { pitch: 1.35, speed: 1.1, timbre: 'bright' }),
};

// Things the drum gives (game.inv.give).
export const ITEMS = {
  'ear-plugs': { name: 'Ear plugs', desc: 'A pair in a twist of paper from the guest desk. Everybody gets them. To refuse them is allowed and remembered.', icon: 'twist' },
  'hollow-ticket': { name: 'A Hollow ticket', desc: 'Punched: "Window · Friday · first round · guest seat 2". Most tickets draw an hour on the lawns. This one drew the Window.', icon: 'chit' },
  'forty-sheet': { name: 'The forty hands', desc: 'A lent sheet, copied by hand: the forty choir hands every Carillon child learns at school. Bring it back when they are in your hands instead.', icon: 'card' },
  lozenge: { name: 'A ginger lozenge', desc: 'In a twist of paper from the ring counter, for the throat, whether or not you sing.', icon: 'twist' },
  'hand-lamp': { name: 'A hand lamp', desc: 'Lent from the crate at the bowl’s rim. Held up for thirty-three minutes on a Gap evening, then back in the crate.', icon: 'lamp' },
  'grain-of-rice': { name: 'A grain of rice', desc: 'One grain off the ring counter’s rice ball, held up in the axle lobby after the Windows. It goes back on the rice ball.', icon: 'riceball' },
};
