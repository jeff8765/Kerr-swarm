// Gloaming's people, places and sayings (shapes as in ARCHITECTURE.md "Content data"), from content/drums/gloaming.md.
// CAST is section 9's six, the two who stand beside them, the guest desk's clerk and the home block's cook; PLACES are
// the kinds of place every block has, in Gloaming's voice, plus a record for each region's centre, each new lot kind,
// the station, the home block, the Hollow and the five landmarks, so later builders have their ids (KEYS.md).
// Nobody tells a fresh eye anything about a dusk: no record here says how Ude's or Sefa's ends.

export const CAST = {
  sefa: {
    name: 'Sefa Arunde', short: 'Sefa', age: 24, role: 'lamp-painter, Studio Eleven',
    line: 'Paints light all afternoon and grades toast all morning on the Toasting Floor\'s shade bench. Her first dusk is Thursday, the cheap night. Ottoline Marsh is her great-grandmother.',
    look: { build: 'slight', height: 1.58, skin: '#8a5a3c', hair: '#1a1410', hairStyle: 'cropped', top: '#121a24', lining: '#e8c46a', bottom: '#b88a5c', accent: 'kerchief' },
    voice: { pitch: 1.06, speed: 1.04, timbre: 'clear' },
    home: null, from: 'Duskside', work: 'gloaming-toast-shade',
  },
  hesk: {
    name: 'Hesk', short: 'Hesk', age: 30, role: 'dusk-painter, Studio Four',
    line: 'About thirty and very sure of himself. Ends on green, every time, and has never cut a minute from anything. Tonight is his.',
    look: { build: 'slight', height: 1.88, skin: '#c79a74', hair: '#2b2320', hairStyle: 'long', top: '#2a3452', lining: '#8fd3b6', bottom: '#121a24', accent: 'spectacles' },
    voice: { pitch: 0.94, speed: 1.0, timbre: 'clear' },
    home: null, from: 'Duskside', work: 'gloaming-rehearsal',
  },
  ottoline: {
    name: 'Ottoline Marsh', short: 'Ottoline', age: 103, role: 'dancer at the Gilt Room',
    line: 'Dances the leaping waltz at the Gilt Room every afternoon from four to seven, every other beat in the air. Went up to the dusk most evenings from six to sixty, and then she had seen them.',
    look: { build: 'elder', height: 1.45, skin: '#e3c2a8', hair: '#f4f1ec', hairStyle: 'bun', top: '#5e4775', lining: '#eef3f1', bottom: '#5e4775', accent: 'shawl' },
    voice: { pitch: 1.1, speed: 0.92, timbre: 'bright' },
    home: 'gloaming-ottoline-flat', work: 'gloaming-tea',
  },
  teodor: {
    name: 'Teodor Valk', short: 'Teodor', age: 98, role: "Ottoline's partner",
    line: 'Ottoline\'s partner at the tea dance. Lifts her over his head at half a g, and rests between dances, which is when she asks somebody else.',
    look: { build: 'elder', height: 1.74, skin: '#d8b49a', hair: '#e8e4dc', hairStyle: 'short', top: '#eef3f1', lining: '#5e4775', bottom: '#2a3452' },
    voice: { pitch: 0.86, speed: 0.88, timbre: 'warm' },
    home: null, from: 'Sticks and Frames', work: 'gloaming-tea',
  },
  bram: {
    name: 'Bram Teague', short: 'Bram', age: 47, role: 'baker in Early Rise',
    line: 'Up at four, bread at five, plain dawn at seven, bed at nine. Carries the Six-Thirty motion\'s slate round his quarter. Nothing against the dusk; it is the clock he minds.',
    look: { build: 'broad', height: 1.83, skin: '#5a3a2a', hair: '#1c1816', hairStyle: 'short', top: '#dfe5e8', lining: '#eef3f1', bottom: '#868c94', apron: '#eef3f1', accent: 'apron' },
    voice: { pitch: 0.84, speed: 0.96, timbre: 'warm' },
    home: null, from: 'Early Rise', work: 'gloaming-earlyrise-firstlight',
  },
  kofi: {
    name: 'Kofi Mendel', short: 'Kofi', age: 58, role: 'the Long Step crew',
    line: 'Runs the Long Step at the great fair by the Second Bowl, with his back to nine thousand dusks. Knows them by the faces: green, they go white; gold, they go soft.',
    look: { build: 'medium', height: 1.8, skin: '#3b2418', hair: '#2a2420', hairStyle: 'short', top: '#d1473b', lining: '#e8c46a', bottom: '#2a3452', apron: '#b88a5c', accent: 'apron' },
    voice: { pitch: 0.82, speed: 1.02, timbre: 'gravel' },
    home: null, from: 'Gimcrack', work: 'gloaming-bowl-longstep',
  },
  dalia: {
    name: 'Dalia Osei', short: 'Dalia', age: 36, role: "keeper of Hollylea's laundry",
    line: 'Keeps Hollylea\'s laundry and lives next door on the third terrace with Ama and Joss. Has been up to perhaps forty dusks. Is not against it; is against hearing about it.',
    look: { build: 'medium', height: 1.68, skin: '#a06a48', hair: '#241a14', hairStyle: 'tied', top: '#d48a8f', lining: '#b3a3c8', bottom: '#9a90a0', accent: 'shawl' },
    voice: { pitch: 1.02, speed: 1.06, timbre: 'warm' },
    home: 'gloaming-hollylea-next', work: 'gloaming-hollylea-laundry',
  },
  ama: {
    name: 'Ama Osei', short: 'Ama', age: 6, role: "Dalia's daughter",
    line: 'Six. Sleeps under a plain ceiling and wants to know whose green it is when it isn\'t.',
    look: { build: 'child', height: 1.14, skin: '#a06a48', hair: '#241a14', hairStyle: 'tied', top: '#b3a3c8', lining: '#d48a8f', bottom: '#2a3452' },
    voice: { pitch: 1.5, speed: 1.12, timbre: 'bright' },
    home: 'gloaming-hollylea-next', from: 'Hollylea', work: null,
  },
  joss: {
    name: 'Joss Osei', short: 'Joss', age: 9, role: "Dalia's son",
    line: 'Nine. Wants to go up to the dusk when he is eleven, and is counting.',
    look: { build: 'child', height: 1.33, skin: '#a06a48', hair: '#241a14', hairStyle: 'cropped', top: '#d48a8f', lining: '#8fd3b6', bottom: '#2a3452' },
    voice: { pitch: 1.36, speed: 1.14, timbre: 'bright' },
    home: 'gloaming-hollylea-next', from: 'Hollylea', work: null,
  },
  liesl: {
    name: 'Liesl Takahashi', short: 'Liesl', age: 52, role: 'clerk of the Guest Rail',
    line: 'Keeps the Guest Rail desk at the station ring in a sea-green cardigan: a cord, a flat, a lamp chit, and for anyone who has never seen a painted dusk, the fresh eye card.',
    look: { build: 'medium', height: 1.62, skin: '#d6b494', hair: '#3a3430', hairStyle: 'bun', top: '#8fd3b6', lining: '#2a3452', bottom: '#2a3452', accent: 'spectacles' },
    voice: { pitch: 1.04, speed: 1.0, timbre: 'clear' },
    home: null, from: 'a Railside block near the ring', work: 'gloaming-guestrail',
  },
  matteo: {
    name: 'Matteo Ferrand', short: 'Matteo', age: 44, role: "Hollylea's voice for follow",
    line: 'Speaks for follow at Hollylea\'s block court. No children, and a very good seat on tier twelve, as Dalia will tell you.',
    look: { build: 'medium', height: 1.76, skin: '#c8a080', hair: '#3a2a20', hairStyle: 'short', top: '#2a3452', lining: '#8fd3b6', bottom: '#121a24', accent: 'satchel' },
    voice: { pitch: 0.96, speed: 1.08, timbre: 'bright' },
    home: null, from: 'Hollylea', work: null,
  },
  rosalind: {
    name: 'Rosalind Coelho', short: 'Rosalind', age: 55, role: "cook of Hollylea's supper hall",
    line: 'Cooks three sittings a night in Hollylea\'s supper hall. The second, she says, is the good one: the children have gone up.',
    look: { build: 'broad', height: 1.64, skin: '#b07a58', hair: '#2a1c14', hairStyle: 'scarf', top: '#d48a8f', lining: '#eef3f1', bottom: '#2a3452', apron: '#eef3f1', accent: 'apron' },
    voice: { pitch: 1.0, speed: 1.04, timbre: 'warm' },
    home: null, from: 'Hollylea', work: 'gloaming-hollylea-hall',
  },
};

// area: 'station', 'city', 'hollow', or a landmark's id (so its talk can be tagged by it). kind as the people sim reads it.
export const PLACES = {
  // ---- the kinds of place every generated block has (src/content/base.js ids, said Gloaming's way)
  'city-avenue': {
    name: 'an avenue', sign: '', area: 'city', kind: 'avenue', sub: 'Gloaming · runs spinward',
    blurb: "A block's avenue, running spinward and curving up ahead of you. Cups and lids, a toaster's trays, the chime of a laundry, and in the evening a fairground band a long way off.",
  },
  'city-street': {
    name: 'a street', sign: '', area: 'city', kind: 'street', sub: 'Gloaming · runs along the axis',
    blurb: "A block's street, running along the axis, level as far as you can see. A folded cushion on a hook by a door, a bread bag on a handle, shoes in descending sizes.",
  },
  'city-court': {
    name: 'a block court', sign: '', area: 'city', kind: 'atrium', sub: 'Gloaming',
    blurb: "Where a block's avenue and street cross, open through its decks under a luminous ceiling. From five the ceiling either plays tonight's dusk at a third of its brightness or dims evenly in plain white, as the block last voted.",
  },
  'city-hall': {
    name: 'a supper hall', sign: '', area: 'city', kind: 'hall', sub: 'Gloaming · the Mill table is free',
    blurb: "The hall at the front of a block's court: the Mill table hot under lids and free to anyone, a paid cook's supper beside it, families at tables of eight. In Railside it is a box room, in the Ballrooms a ballroom.",
  },
  'city-shop': {
    name: 'a shop', sign: '', area: 'city', kind: 'shop', sub: 'Gloaming',
    blurb: "One of a block's shops, kept by somebody who lives within a hundred metres of it. Somewhere near there is always a toaster.",
  },
  'city-room': {
    name: 'a block room', sign: '', area: 'city', kind: 'room', sub: 'Gloaming',
    blurb: 'One of the rooms a block keeps for itself: a clinic, a laundry, an office, and the Return Desk, where the evening draw is chalked and the ceiling vote is kept.',
  },
  'city-lobby': {
    name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby', sub: 'Gloaming · cabs and stairs',
    blurb: "A lift core's lobby, one every hundred metres. A cab from any of them goes to any other, and one core in four rises through the Hollow's floor as a pavilion.",
  },
  'city-special': {
    name: 'a block place', sign: '', area: 'city', kind: 'room', sub: 'Gloaming',
    blurb: 'The large room a block is known for: a school, a bath house, a tent loft, a first light room, a proof hall, a card room, a tea dance.',
  },

  // ---- the station ring (section 8)
  station: {
    name: 'the glide platform', sign: 'STATION RING TWO', area: 'station', kind: 'platform', sub: 'Gloaming · deck 1 · the rim',
    blurb: "The rim deck at a full g. Glide trains to Squall behind glass, round capsule ports in the piers for the slow line, and down the middle the Dusk Board, late gold on green end under a hood lamp.",
  },
  'station-lobby': {
    name: 'the cab lobby', sign: 'CABS', area: 'station', kind: 'lobby', sub: 'the station ring · cab berths',
    blurb: 'The cab berths behind the platform. Hollylea is straight up: Settlemere, deck eighteen.',
  },
  'gloaming-duskboard': {
    name: 'the Dusk Board', sign: "TONIGHT'S DUSK", area: 'station', kind: 'hall', sub: 'the station ring · every 40 m',
    blurb: "In place of a ledger, Gloaming hangs the Dusk Board: tonight's painter, how it ends, the seats, the lawns, the guests' rail, the Return so far, and the drum's numbers. The painter's name goes up by noon.",
  },
  'gloaming-guestrail': {
    name: 'the Guest Rail', sign: 'GUESTS · THREE NIGHTS', area: 'station', kind: 'desk', sub: 'the station ring · the second pier', keeper: 'liesl',
    blurb: 'A desk by the second pier. A sea-green cord for the guests\' rail, a card with the flat, a lamp chit, and for anyone who has never seen a painted dusk, a white card for the shoulder.',
  },
  'gloaming-counter': {
    name: 'the ring counter', sign: 'RING COUNTER', area: 'station', kind: 'counter', sub: 'the station ring · the first pier',
    blurb: 'A booth in green end and toast. The free cup is the Mill broth with a curl of toasted starch on top, and a sticky rice ball in a paper twist. The curl goes soft in a minute.',
  },

  // ---- the home block (section 8)
  'gloaming-hollylea-hall': {
    name: 'the Hollylea supper hall', sign: 'HOLLYLEA · SUPPER', area: 'city', kind: 'hall', sub: 'Hollylea · Kettle Sweep · three sittings', keeper: 'rosalind',
    blurb: 'Bays of three tables of eight, the hatch in the middle bay, lid racks either side. Sittings at half past five, six and half past six. Sit with somebody\'s family; they will ask where you slept.',
  },
  'gloaming-flat': {
    name: 'flat 18·3, Hollylea', sign: '18·3', area: 'city', kind: 'flat', sub: 'Hollylea · deck 18 · a Margin flat',
    blurb: "One room and a kitchen nook on the court's third terrace: a bed with a lent lilac quilt mended in rose, a lamp, a hook, a chair, a window on the court, and a felt blind with a card pinned to it.",
  },
  'gloaming-hollylea-next': {
    name: 'next door, 18·4', sign: '18·4', area: 'city', kind: 'flat', sub: 'Hollylea · deck 18', keeper: 'dalia',
    blurb: 'Dalia Osei\'s flat, with Ama and Joss. A towel on a hook, a tub of mint, shoes in three sizes, and a height chart chalked on the stair wall outside.',
  },
  'gloaming-hollylea-laundry': {
    name: 'the Hollylea laundry', sign: 'LAUNDRY', area: 'city', kind: 'room', sub: 'Hollylea · cheapest from one', keeper: 'dalia',
    blurb: 'Drums along one wall, racks along the other, a chime when a load is done. Machine 4 eats socks. It has been reported for nine years.',
  },

  // ---- each region's centre (section 5)
  'gloaming-supperhall': {
    name: 'a supper hall', sign: 'SUPPER', area: 'city', kind: 'hall', sub: 'Suppers, Mornings, Fairyards, Studios · the Mill table free',
    blurb: 'The free Mill table under lids and a cook\'s supper beside it, at tables of eight. Three sittings in the Suppers; breakfast from five in the Mornings; supper at half eleven for the fair crews; a wall of lit proofs in the Studios. Over the court door, a follow strip.',
  },
  'gloaming-boxroom': {
    name: 'a box room', sign: 'BOX ROOM', area: 'city', kind: 'hall', sub: 'Railside · boxes, the seat pool, the Scorebook',
    blurb: 'Everything a block needs to go up to the dusk: dusk boxes in named pigeonholes, the seat pool\'s bid slate, the Dusk Board under its hood lamp, and the Scorebook open on its lectern. On other evenings, tables of six.',
  },
  'gloaming-ballroom': {
    name: 'a ballroom', sign: 'TEA DANCE', area: 'city', kind: 'hall', sub: 'the Ballrooms · 16:00 to 19:00',
    blurb: "A sprung plank floor down the middle, a band's dais and a caller's box at one end, the tea bar at the other, and brass studs a hand apart along the spinward edge: the give it back marks.",
  },

  // ---- the new lot kinds (section 5): zones a later builder gives these place ids
  'gloaming-tentloft': {
    name: 'a tent loft', sign: 'TENT LOFT', area: 'city', kind: 'room', sub: 'the Fairyards · the fair hands\' morning, 10:00 to 15:00',
    blurb: 'Cutting tables twenty metres long under stripes of tent cloth, a row of sewing machines, a hanging rail six and a half metres up, lamp strings on test, and the drop bay with its cross drawn anti of the hook.',
  },
  'gloaming-firstlight': {
    name: 'a first light room', sign: 'FIRST LIGHT', area: 'city', kind: 'room', sub: 'the Mornings · up from 05:00, off at 07:00',
    blurb: 'A near-square room whose whole ceiling comes up from dark to overcast white between five and six, over long tables of breakfast. Plain white on purpose: the Mornings were offered a painted one and said no.',
  },
  'gloaming-proofhall': {
    name: 'a proof hall', sign: 'PROOF HALL', area: 'city', kind: 'room', sub: 'the Studios · green pins only',
    blurb: 'Lit panels two metres tall and twelve long in rows, each a whole dusk from five to eight at a minute every 6.7 cm, a pin rack at the door, benches between the rows and old proofs rolled on the back wall.',
  },
  'gloaming-scoreroom': {
    name: 'a scoreroom', sign: 'THE SCOREBOOK', area: 'city', kind: 'room', sub: 'Railside · the scorers come down at 20:30',
    blurb: 'A long table of open ledgers, the League Board of painters on the end wall, scorebooks by year along the sides in mended cloth, and a rack of stopwatches. Silence is timed from the last of the line to the first voice.',
  },
  'gloaming-cardroom': {
    name: 'a card room', sign: 'WHIST', area: 'city', kind: 'room', sub: 'the Ballrooms · 14:00 to 22:00 · quiet, please',
    blurb: 'Eight square tables of four on carpet, every table laid along the axis and the dealer on an axis side, a tea urn, felt on one wall. Quiet, please. This is not dancing.',
  },
  'gloaming-sugarroom': {
    name: 'a sugar room', sign: 'SUGAR ROOM', area: 'city', kind: 'room', sub: 'the Fairyards · crates by 15:30',
    blurb: 'Four spinning heads in small bowls under hoods, a curl tumbler, a packing table and crates stencilled for the fairgrounds. Sugar sets four times as fast in this air; the bowls are a quarter the size.',
  },
  'gloaming-returndesk': {
    name: 'a Return Desk', sign: 'RETURN DESK', area: 'city', kind: 'room', sub: 'every block · the draw, the Return, the vote',
    blurb: "The block's own machinery: tonight's evening draw for the lawns by flat, the Return of the seat rents on the side wall, the Follow or Plain vote slate, a bench and a box for slips.",
  },
  'gloaming-lamplibrary': {
    name: 'a lamp library', sign: 'LAMP LIBRARY', area: 'city', kind: 'room', sub: 'hand lamps lent free · back by midnight',
    blurb: 'Racks of hand lamps on charging pegs with green and red tells, a mending bench, a drawer of gels by colour and a loans slate. Lift it when the line has gone, not before.',
  },
  'gloaming-dusknursery': {
    name: 'a dusk nursery', sign: 'DUSK NURSERY', area: 'city', kind: 'room', sub: '16:00 to 23:30 · collected asleep',
    blurb: 'A low room: a play mat and a toy roundabout, a supper table, a bath room, then a felt curtain and cots in rows. Supper at six, bath at seven, bed at eight. Dusk: not here.',
  },
  'gloaming-toaster': {
    name: 'a toaster', sign: 'CURLS', area: 'city', kind: 'shop', sub: 'curls by the bag · toasted buns · toasted tea',
    blurb: 'A counter, a small toaster oven glowing orange behind it, a loop shelf where the sheets wait warm, trays of curls and a shade card on the wall. Eat it now: in this air it is cold in a minute.',
  },
  'gloaming-slides': {
    name: 'a slide shop', sign: 'SLIDES · GELS', area: 'city', kind: 'shop', sub: 'colour weighs nothing · glass does',
    blurb: "A long glass counter lit from beneath with slides from bruise to cold white, gel books on a rack and a light table at the back. Most asked for this week: green, sold out.",
  },
  'gloaming-blinds': {
    name: 'a blinds shop', sign: 'BLINDS', area: 'city', kind: 'shop', sub: 'blackout cloth · felt · masks · ear wool',
    blurb: 'Rolls of dark felt, masks on hooks by size, a box of ear wool and a fitting cupboard, dark inside, with a stool. Sound runs fast in this air and bare rooms ring. Felt is the answer.',
  },

  // ---- court middles (section 5)
  'gloaming-lamptree': {
    name: 'a lamp tree', sign: 'HANG IT LIT', area: 'city', kind: 'atrium', sub: 'Railside and the Studios',
    blurb: 'An iron tree five metres tall with sixty hooks. By day it holds the lamp library\'s spares; after the dusk people hang their own lamps on it still lit, and by nine it is a tree of a hundred small lights.',
  },
  'gloaming-dancefloor': {
    name: 'a court dance floor', sign: 'GIVE IT BACK', area: 'city', kind: 'atrium', sub: 'the Ballrooms · a round sprung floor',
    blurb: 'A round sprung floor fourteen metres across in a ring of benches, with a line of brass studs running anti from its spinward rim: one stud every eighth bar.',
  },
  'gloaming-roundabout': {
    name: 'a court roundabout', sign: 'UNDER-EIGHTS', area: 'city', kind: 'atrium', sub: 'the Suppers and the Fairyards',
    blurb: 'A hand-pushed roundabout four metres across in a ring of sand, the fairgrounds\' little cousin. Under-eights ride. Over-eights may push.',
  },

  // ---- the Hollow (section 7)
  hollow: {
    name: 'the Hollow', sign: 'THE HOLLOW', area: 'hollow', kind: 'hollow', sub: 'Gloaming · plain dawn 07:00 · noon 10:00 to 17:00',
    blurb: 'A floor laid out for watching a dusk go out from both ends: four long water mirrors along the axis, each running into a round basin in a bowl of lawn steps, flower stripes, twenty fairgrounds, and the woods dark at the ends.',
  },
  'gloaming-mirror': {
    name: 'a mirror', sign: '', area: 'hollow', kind: 'hollow', sub: 'the Hollow · 68 m wide · 0.3 m deep',
    blurb: 'A reach of still water over a black floor, kept still so it holds the far bank and the line. Paddle before ten; after ten it must be let alone.',
  },
  'gloaming-lawns': {
    name: 'the lawns', sign: 'THE DUSK IS THE DRAW\'S', area: 'hollow', kind: 'hollow', sub: 'the Hollow · by the evening draw from 17:00',
    blurb: 'Mown lawns between the mirrors where the evening draw puts a million and a quarter people for the dusk. By day they go to the decks by rotation; a slate in every lift pavilion says whose turn it is.',
  },
  'gloaming-guestsrail': {
    name: "the guests' rail", sign: "GUESTS' RAIL · FREE", area: 'hollow', kind: 'terrace', sub: 'the back wall · tier 2 · 0.47 g',
    blurb: 'A terrace right round the back wall ninety-five metres above the floor, with a rail at its edge where guests stand free at dusk, four deep. It fills by half past four. A counter lends hand lamps and sells curls.',
  },

  // ---- the landmarks (section 6): the design's ids are the areas; parts are for the builders who make them
  'gloaming-rehearsal': {
    name: 'the rehearsal drum', sign: 'THE REHEARSAL DRUM', area: 'gloaming-rehearsal', kind: 'hall', sub: 'Duskside · decks 290 to 294 · Ring Six',
    blurb: "A hall five decks tall with Gloaming's Hollow in it at one to two hundred: fifteen metres across, its back cap swung open, painted inside as the Hollow is planted, a lit wire down its axis for the line.",
  },
  'gloaming-rehearsal-arcade': {
    name: "the Painters' Arcade", sign: "PAINTERS' ARCADE", area: 'gloaming-rehearsal', kind: 'street', sub: 'Duskside · deck 290',
    blurb: 'Studios known by their numbers, lit proofs in their windows, a tea stall, a slate shop, and a name board at the rehearsal drum\'s door. Studio Two\'s card: No dawns. Dawns are easy.',
  },
  'gloaming-rehearsal-gantry': {
    name: 'the gantry', sign: '', area: 'gloaming-rehearsal', kind: 'hall', sub: 'the rehearsal drum · 6 m up',
    blurb: 'A steel walk along one side of the hall with a tongue out over the open cap, and the score rail of 180 cards along it, one for each minute of tonight\'s dusk.',
  },
  'gloaming-rehearsal-plank': {
    name: 'the lowest line', sign: '', area: 'gloaming-rehearsal', kind: 'hall', sub: 'the rehearsal drum · inside the model',
    blurb: 'A plank walk along the bottom of the model with a cushion on it, where a fresh eye sits a run. A person on it stands 340 metres tall in here. Mind the fairgrounds.',
  },
  'gloaming-tea': {
    name: 'the Gilt Room', sign: 'THE GILT ROOM', area: 'gloaming-tea', kind: 'hall', sub: 'decks 355 and 356 · Ring Four · 0.53 g',
    blurb: 'A ballroom two decks tall with no windows, where two hundred dancers near ninety-five leap a waltz from four to seven while the dusk is played 84 metres overhead. Between us we have seen seven million dusks.',
  },
  'gloaming-tea-cloakroom': {
    name: 'the cloakroom corridor', sign: 'CLOAKS 0.01', area: 'gloaming-tea', kind: 'street', sub: 'the Gilt Room',
    blurb: "Sticks and frames parked, a shelf of outdoor shoes, and the bill: tonight's dusk, from five, and a card under it, (We shall not be going.)",
  },
  'gloaming-tea-bidroom': {
    name: 'the Bid Room', sign: 'BID ROOM', area: 'gloaming-tea', kind: 'hall', sub: 'upstairs · deck 357 · 08:00 to 13:00',
    blurb: "A long counter, a board of tonight's seats by tier, two young clerks from Railside, and a hammer that strikes a chime. Two earned seats a night are not sold. All rents returned, equally, on Booking Day.",
  },
  'gloaming-dusk': {
    name: 'the Third', sign: 'TIER 10 · THE THIRD · 0.34 G', area: 'gloaming-dusk', kind: 'terrace', sub: 'the front wall · tier 10 to the Quarter',
    blurb: "The front end wall's tenth tier and the paying seats raked behind it up to the Quarter: the whole Hollow laid out from its end, the painter's desk by the rail behind a rope.",
  },
  'gloaming-dusk-desk': {
    name: "the painter's desk", sign: 'DO NOT SPEAK TO THE DESK', area: 'gloaming-dusk', kind: 'terrace', sub: 'the Third · by the rail',
    blurb: 'A slanted board of coloured slides and keys in two banks under a hooded lamp, a slate with the minute, behind a rope. Three hours, played once.',
  },
  'gloaming-dusk-earned': {
    name: 'the earned seats', sign: 'EARNED', area: 'gloaming-dusk', kind: 'terrace', sub: 'the Third · tier 10, row 1, seats 1 and 2',
    blurb: 'The first two seats of the front row, carded EARNED: kept every night for those who helped make it. Ask the painter.',
  },
  'gloaming-toast': {
    name: 'the Toasting Floor', sign: 'THE TOASTING FLOOR', area: 'gloaming-toast', kind: 'hall', sub: 'the Keel · decks 8 to 11 · under the station ring',
    blurb: 'A hall 220 metres long where six belts of pale starch run spinward under orange bars, cream to late gold to toast, the floor rising ahead until the far ends stand eight metres higher, and the curl tower at the end.',
  },
  'gloaming-toast-shade': {
    name: 'the shade bench', sign: 'PLAIN · PALE · LATE GOLD · TOAST', area: 'gloaming-toast', kind: 'hall', sub: 'the Toasting Floor · 05:00 to 13:00', keeper: 'sefa',
    blurb: 'Where graders hold trays against a colour card and call a shade. Graders have the best eyes in Gloaming. Better than the painters. Do not tell the painters.',
  },
  'gloaming-toast-tower': {
    name: 'the curl tower', sign: 'EVERYTHING FALLS ANTI', area: 'gloaming-toast', kind: 'hall', sub: 'the Toasting Floor · 12 m',
    blurb: 'Broken curls fall twelve metres in a slow gold curtain into bins that stand anti of the chute.',
  },
  'gloaming-bowl': {
    name: 'the Second Bowl', sign: 'THE SECOND BOWL', area: 'gloaming-bowl', kind: 'hollow', sub: 'the Hollow floor · 0.5 g · the middle, a quarter round',
    blurb: "Twelve lawn steps down to a round basin 96 metres across, the Second Mirror's two reaches entering through channels with footbridges, and 3 km overhead the Fourth Bowl hanging upside down with its own crowd.",
  },
  'gloaming-bowl-fair': {
    name: 'the great fair', sign: 'FAIR · 17:00 TO 23:00', area: 'gloaming-bowl', kind: 'hollow', sub: 'the Second Bowl · 20 degrees spinward',
    blurb: 'A ring of tents 214 metres in radius round a striped pavilion, stalls of curls, spun sugar, gels and hand lamps, reels after the roar till eleven.',
  },
  'gloaming-bowl-longstep': {
    name: 'the Long Step', sign: 'THE LONG STEP · 12 M · 2.2 S', area: 'gloaming-bowl', kind: 'hollow', sub: 'the great fair · its anti side', keeper: 'kofi',
    blurb: "A tower twelve metres tall with a board at the top and a deep net below, its cross painted a metre anti of plumb. You land a metre anti of where you left, on the cross. 0.05 a step, crew's choice of music.",
  },

  // ---- the cast's other places (section 9)
  'gloaming-earlyrise-firstlight': {
    name: 'the first light room, Early Rise', sign: 'FIRST LIGHT', area: 'city', kind: 'room', sub: 'Early Rise · the Mornings', keeper: 'bram',
    blurb: "Bram Teague's block's first light: broth on all night, bread since four, and the ceiling coming up white over an hour while nobody talks much.",
  },
  'gloaming-ottoline-flat': {
    name: "Ottoline's flat", sign: '361·8', area: 'city', kind: 'flat', sub: 'Sticks and Frames · deck 361 · the Ballrooms', keeper: 'ottoline',
    blurb: 'Dancing shoes on a shelf, a dance card pinned by the door with this week\'s partners, and a pot of something in blossom under a small lamp of her own.',
  },
  'gloaming-gimcrack-loft': {
    name: 'the Gimcrack tent loft', sign: 'TENT LOFT', area: 'city', kind: 'room', sub: 'Gimcrack · the Fairyards · 10:00 to 13:00', keeper: 'kofi',
    blurb: "Kofi Mendel's mornings: the Long Step's net laid out on the cutting tables, rewoven for the fourth time since he started.",
  },
};

// Things found (section 10's twenty-four). place is the id a builder zones; where is its name.
export const DISCOVERIES = {
  'gloaming-noon-seven': { title: 'Noon for seven hours', text: 'Gloaming holds full noon from ten till five, an hour longer than most of the row, so its dusk can start at five. The extra hour costs each person about 0.036 kWh a day.', where: "a lift pavilion's slate", place: 'hollow', hint: 'Read a slate in the Hollow.' },
  'gloaming-rents-back': { title: 'The rents come back', text: 'Every kWh bid for a seat on the front wall is shared out equally on Booking Day: 2.85 a head last year, about two-thirds of an orchard apple.', where: 'a Return Desk', place: 'gloaming-returndesk', hint: 'Every block keeps one.' },
  'gloaming-drop-bay': { title: 'The drop bay', text: "A tent loft lets finished canvas fall 6.5 m down a bay to the packers. It takes 1.17 s and lands 29 cm anti, so the packers' cross is painted anti of the hook.", where: 'a Fairyards tent loft', place: 'gloaming-tentloft', hint: 'Stand where the packers stand.' },
  'gloaming-six-hundred-thousand': { title: 'Six hundred thousand seats', text: 'Seven tiers of the front wall, the Third to the Quarter, are 38,814 m of terrace. Eight raked rows at half a metre a seat make 621,024.', where: 'the Third', place: 'gloaming-dusk', hint: 'Count the rows.' },
  'gloaming-three-sittings': { title: 'Three sittings', text: 'A Suppers hall seats 168 and sits three times a night, half an hour apart from half past five, so 504 eat in one room in an evening. The first is for small children; the cook says the second is the good one.', where: 'a supper hall', place: 'gloaming-supperhall', hint: 'Go at six.' },
  'gloaming-edge-of-light': { title: 'The edge of the light', text: "In a dusk's last forty minutes the line goes out from both ends to the middle, its edges walking in at 0.59 m a second. Children walk with it.", where: "a Scorebook's flyleaf", place: 'gloaming-boxroom', hint: 'Find a Railside box room.' },
  'gloaming-one-to-two-hundred': { title: 'One to two hundred', text: "The rehearsal drum's model is 15 m across; its line gives the same light for a forty-thousandth of the power, so a dusk can be run nine times in an afternoon.", where: 'the rehearsal drum', place: 'gloaming-rehearsal', hint: "The Painters' Arcade, deck 290." },
  'gloaming-grain-of-rice': { title: 'A grain of rice', text: 'At one to two hundred a seated person is 4.7 mm by 2 mm. You, standing on the plank, are 340 m tall.', where: "the model's lowest line", place: 'gloaming-rehearsal-plank', hint: 'Sit a run.' },
  'gloaming-give-it-back': { title: 'Give it back', text: 'Every hop at half a g lands a little spinward, so couples dancing on the spot creep 24 to 52 m an hour, and step anti every eighth bar.', where: 'the Gilt Room', place: 'gloaming-tea', hint: 'Dance.' },
  'gloaming-twenty-two-kilos': { title: 'Twenty-two kilos', text: 'At deck 355 a woman of 42 kg is 22 kg to lift. A woman of a hundred and three goes over her partner\'s head.', where: 'the Gilt Room', place: 'gloaming-tea', hint: 'Watch the end of the floor.' },
  'gloaming-third-less-power': { title: 'A third less power', text: "The curl toaster warms its sheets from the loop's 65 °C shelf, not from a 22 °C room: 95 degrees of rise instead of 138.", where: 'a toaster shop, or the Toasting Floor', place: 'gloaming-toaster', hint: 'Ask why the shelf is warm.' },
  'gloaming-deal-along-axis': { title: 'Deal along the axis', text: 'A card skimmed spinward at deck 355 is a twenty-third heavier and lands short; skimmed anti it floats. Card tables are laid along the axis.', where: 'a card room', place: 'gloaming-cardroom', hint: 'The Ballrooms play whist at two.' },
  'gloaming-long-step': { title: 'The Long Step', text: 'A 12 m step at half a g takes 2.21 s, arrives at the speed of a 6 m fall at home, and lands 1.01 m anti, on the cross.', where: 'the great fair by the Second Bowl', place: 'gloaming-bowl-longstep', hint: 'Ask the crew.' },
  'gloaming-other-bowl': { title: 'The other bowl', text: "The mirrors lie a quarter of the way round from each other, so from the Second Bowl's lowest step the Fourth hangs straight overhead.", where: 'the Second Bowl', place: 'gloaming-bowl', hint: 'Lie down on step twelve.' },
  'gloaming-curls-fall-anti': { title: 'Curls fall anti', text: 'Broken curls dropped 12 m down the curl tower take 1.57 s and land 0.72 m anti, so the bins stand anti.', where: 'the Toasting Floor', place: 'gloaming-toast-tower', hint: 'Under the station ring.' },
  'gloaming-quarter-tunnel': { title: 'A quarter of the tunnel', text: "Heliox pulls heat about four times as fast as air, so the curls' cooling run is 30 m where the old air would want 120.", where: 'the Toasting Floor', place: 'gloaming-toast', hint: 'Read the plate on the cooling run.' },
  'gloaming-squalls-tonne': { title: "Squall's tonne", text: "Squall buys 1.2 t of Gloaming's curls a week and will not admit to it.", where: "the Toasting Floor's order board", place: 'gloaming-toast', hint: 'Read the order board.' },
  'gloaming-first-light': { title: 'First light', text: 'The Mornings light their own dawn from five: 102 kWh between a block of about 2,830, 0.036 each.', where: 'a Mornings block', place: 'gloaming-firstlight', hint: 'Be up before seven.' },
  'gloaming-roundabout-rule': { title: "The roundabout's rule", text: 'Under-eights ride and over-eights push, on every Gloaming roundabout. On deck 18 a full g pushes back.', where: 'a Suppers court', place: 'gloaming-roundabout', hint: 'Read the plate on the roundabout.' },
  'gloaming-follow-or-plain': { title: 'Follow or Plain', text: '58 blocks in 100 let their court ceiling play the dusk; 42 keep it plain. Colour costs nothing either way.', where: "a Return Desk's vote slate", place: 'gloaming-returndesk', hint: 'Ask at a Return Desk.' },
  'gloaming-eight-thousandths': { title: 'Eight thousandths of a kay', text: 'A hand lamp at 2 W for four hours uses 0.008 kWh. Three hundred lent in a night is 2.4 kWh between a block.', where: 'a lamp library', place: 'gloaming-lamplibrary', hint: 'Borrow a lamp.' },
  'gloaming-roundabout-bobs': { title: 'The roundabout bobs', text: 'A roundabout pushed to 2 m/s on deck 18 makes its riders 2.4% heavier on the spinward side and as much lighter on the anti.', where: 'a Suppers court', place: 'gloaming-roundabout', hint: 'Push.' },
  'gloaming-sugar-heliox': { title: 'Sugar in heliox', text: "The Fairyards' sugar rooms cool spun sugar four times as fast as the old air would, so the bowls are a quarter the size.", where: 'a sugar room', place: 'gloaming-sugarroom', hint: 'The Fairyards, before three.' },
  'gloaming-dawns-easy': { title: 'Dawns are easy', text: "Studio Two's card says so. 1,240,000 Mornings have signed a petition asking for one painted dawn a year, and have been given the same four words.", where: "the Painters' Arcade", place: 'gloaming-rehearsal-arcade', hint: 'Read the studio doors.' },
};

// Terms for the journal (section 10's twelve customs, and the words a visitor needs). Two sentences at most.
export const CUSTOMS = [
  { term: 'The fresh eye', text: 'Before a first dusk, someone who has never seen a painted dusk sits the last run in the rehearsal drum and says where it drags. Nobody tells a fresh eye anything about any dusk, and the card at the shoulder says so.' },
  { term: 'The Return', text: "The rents from the front wall's seats are shared out equally on Booking Day. Railside claps it; everyone else spends it on the laundry." },
  { term: 'Show the mend', text: "A guest who breaks something in a Margin flat mends it in a colour that shows, and leaves it. Gloaming's guest quilts are more mend than quilt, and proud of it." },
  { term: 'Follow or Plain', text: 'Each block votes whether its court ceiling plays the dusk. The vote is never settled for long.' },
  { term: 'Early cards', text: 'A Mornings household hangs a white card on its door, EARLY, and the street goes quiet past it from nine. Fair crews coming home at midnight take their boots off at the corner.' },
  { term: 'Sugar on the step', text: 'A fair hand who was covered for at work leaves a twist of spun sugar on the step of whoever covered. A step with three twists on it means a very kind neighbour or a very bad week.' },
  { term: 'The birthday lift', text: 'At a hundredth birthday the Gilt Room lifts you over somebody\'s head, once round the floor, to the leaping waltz. You may decline. Nobody has.' },
  { term: 'The Scorebook', text: 'Railside times the silence from the last of the line to the first voice, and the length of the roar. Coughs do not count. Children do.' },
  { term: 'Give it back', text: 'At a half-g dance the caller calls it every eighth bar, and the couples dancing on the spot take one step anti.' },
  { term: 'A curl for the road', text: 'A guest leaving by the ring counter is given a paper twist of curls. Guests going to Squall are given two, one to admit to.' },
  { term: '"We shall not be going."', text: 'The card under every bill at the Gilt Room. In the Ballrooms it is how you decline anything, kindly and for good.' },
  { term: 'Pushing rights', text: 'Under-eights ride the court roundabout and over-eights push it; on your eighth birthday you are given your first push, and on your eightieth, your last ride.' },
  { term: 'The painted dusk', text: 'Three hours of colour on the sunline from five to eight, composed by a lamp-painter and played once, ending with the line going out from both ends toward the middle. Seats on the front wall go at auction; the lawns go by the evening draw; guests stand free at the back wall rail.' },
  { term: 'The evening draw', text: 'A lottery of places on the dusk lawns, chalked at every Return Desk by flat at noon. Swaps at the desk till three.' },
  { term: 'The first note', text: 'At five, in every block whose court follows the dusk, a single chime sounds from the ceiling. In a plain block the ceiling just begins to dim, in white.' },
  { term: 'The Dusk Board', text: "Gloaming's numbers and tonight's painter, late gold on green end under a hood lamp, at every station ring and in every Railside box room. The painter's name goes up by noon." },
  { term: 'The Six-Thirty motion', text: 'That the lamps come up at half past six with six hours of noon, as the rest of the row keeps them. The Mornings bring it every Booking Day: 38 for, 59 against, 3 blank, last time.' },
  { term: 'Riser flats', text: 'The only homes with windows on the Hollow, in the end walls. They go at a yearly auction, and the rents come back with the seats\'.' },
  { term: 'Kays', text: 'Kilowatt-hours, as Gloaming says them. A pot of tea is 0.02; a top seat for Hesk went for 41.' },
  { term: 'The Margin', text: "The 2.4% of Gloaming's shares kept unused since a Count overshot about two hundred and ten years ago: 4,800,000 places. They are guest flats, refuge and homes lent out." },
  { term: 'Guest-right', text: 'Gloaming lodges a stranger outright: three nights in a Margin flat, the Mill table free in every block, and the back wall rail at dusk on a sea-green cord. About 400,000 guests a night.' },
];

// Things the player is given or carries (section 8 and the thread of section 9; ids for the story's builder).
export const ITEMS = {
  'gloaming-cord': { name: 'A sea-green guest cord', desc: "Worn at the wrist. It gets you to the guests' rail on the back wall at dusk, free, no draw.", icon: 'thread' },
  'gloaming-fresh-eye': { name: 'The fresh eye card', desc: 'White, to pin at the shoulder: FRESH EYE · DO NOT TELL. On its back: Studio Eleven · first dusk Thursday · last run Wednesday 14:00, the rehearsal drum · Sefa Arunde, on the shade bench at the Toasting Floor till one, under this ring.', icon: 'card' },
  'gloaming-flat-card': { name: 'A card with a flat on it', desc: 'Hollylea, in Settlemere. Deck 18, flat 18·3, a Margin flat on the third terrace. Cab from gallery two, and a cab list on the back.', icon: 'card' },
  'gloaming-lamp-chit': { name: 'A lamp chit', desc: 'Good for a hand lamp at any lamp library in Gloaming, back by midnight, charged or not.', icon: 'chit' },
  'gloaming-hand-lamp': { name: 'A hand lamp', desc: 'Two watts, four hours, eight thousandths of a kay. Lift it when the line has gone, not before. Before is rude.', icon: 'lamp' },
  'gloaming-broth': { name: 'Broth with a curl', desc: 'The Mill broth from the ring counter with a curl of toasted starch on top. The curl is for eating, not decoration, and soft in a minute.', icon: 'cup' },
  'gloaming-rice-ball': { name: 'A sticky rice ball', desc: 'In a paper twist, from the ring counter, free to every arrival.', icon: 'riceball' },
  'gloaming-curls': { name: 'A twist of curls', desc: 'Toasted starch, late gold, in a paper twist. Eat it now: in this air it is cold in a minute and soft in five.', icon: 'twist' },
  'gloaming-dusk-box': { name: 'A dusk box', desc: 'Two buns, a pot of soup, a slice of cheese and something sweet, under one lid. Three hours\' worth. Bring the box back.', icon: 'lid' },
  'gloaming-blind-card': { name: 'A card on the blind', desc: 'For the fresh eye. Pull it down at five if the court goes over to follow. Dalia, next door.', icon: 'slip' },
  'gloaming-red-peg': { name: 'A red peg', desc: "For marking a drag on the rehearsal drum's score rail. Red is for the fresh eye only. Everyone else uses chalk.", icon: 'token' },
  'gloaming-earned-seat': { name: 'An earned seat card', desc: 'EARNED · Tier 10 · Row 1 · Seat 1. Kept for those who helped make it.', icon: 'slip' },
};

// Loading-screen lines (section 10's twelve, then how to play).
export const TIPS = [
  'Gloaming paints its dusks. Its dawns it leaves plain, and a sixth of it gets up for those.',
  'Supper here has three sittings. The first is for small children; the second, the cook will tell you, is the good one.',
  'Curls go soft in a minute in this air. Eat first and talk after.',
  'On any evening, ninety-nine people in a hundred are not watching the dusk.',
  'At half a g in the Hollow, a 12 m step takes two seconds and lands you a metre anti.',
  'A ballroom on deck 355 lifts you half a metre a hop. The caller will tell you to give it back.',
  "Everything you drop lands anti: curls, tea, test bags, the occasional painter's slate.",
  'The Mornings get up at five and have the Hollow to themselves from seven till ten.',
  'Break something in a Margin flat and you mend it where it shows.',
  'Gloaming toasts its starch. Squall eats a tonne of it a week and will not say so.',
  'Weather Row says Gloaming would charge for the dark if it could. It returns the money, though.',
  'Earn the dusk.',
  'W A S D to walk, Shift to run. E to use things and talk to people.',
  'J opens your journal: people, places, customs and the things you have found.',
  'M opens the map. Avenues run spinward; streets run along the axis.',
  'Out is down. The middle is up.',
];
