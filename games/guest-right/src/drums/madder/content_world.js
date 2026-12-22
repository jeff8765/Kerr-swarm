// Madder: places, overheard talk, finds, customs, things and loading lines (shapes as in src/content/*.js), from
// content/drums/madder.md §3 to §10. Ids of Madder's own places are prefixed madder-; the city-* ids are the kinds of place
// every generated block has, said Madder's way. KEYS.md lists every id and which builder uses it.
//
// Home and the arrival station are Ring Two, so where the design says Ring 4 this says Ring Two. Madder keeps
// guest-right, the Ledger with its Margin, and lids; it has no long table to a block and no Long Flight.
import { CHATTER } from './content_chatter.js';
import { DISCOVERIES, CUSTOMS, ITEMS, TIPS } from './content_finds.js';

export const PLACES = {
  // ---- the kinds of place every block has
  'city-avenue': {
    name: 'an avenue', sign: '', area: 'city', kind: 'avenue', sub: 'Madder · runs spinward',
    blurb: 'A block\'s avenue, running spinward, so it curves up ahead of you and behind. Somebody\'s washing is always hung across it, and you stand spinward of anything wet.',
  },
  'city-street': {
    name: 'a street', sign: '', area: 'city', kind: 'street', sub: 'Madder · runs along the axis',
    blurb: 'A block\'s street along the axis, where the floor stays level, which is why the folding tables and the washing machines are all laid this way.',
  },
  'city-court': {
    name: 'a block court', sign: '', area: 'city', kind: 'atrium', sub: 'Madder',
    blurb: 'The atrium where a block\'s avenue and street cross: vats or washing lines or a rinse pool on the floor, and lengths hung from the terraces to dry.',
  },
  'city-hall': {
    name: 'a board room', sign: '', area: 'city', kind: 'hall', sub: 'Madder · the Mill table, free',
    blurb: 'The block\'s free Mill table, three meals a day under lids, and its board: born, died, guests tonight and the rate. Beside the board, two empty brass hooks where the block\'s Count used to hang.',
  },
  'city-shop': {
    name: 'a shop', sign: '', area: 'city', kind: 'shop', sub: 'Madder',
    blurb: 'One of a block\'s shops, kept by somebody who lives within a hundred metres of it and has red under their nails whatever they sell.',
  },
  'city-room': {
    name: 'a block room', sign: '', area: 'city', kind: 'room', sub: 'Madder',
    blurb: 'One of the rooms a block keeps for itself: a clinic with WALK IN on the door, a rate room, a whites room where nothing coloured goes, a choir room.',
  },
  'city-lobby': {
    name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby', sub: 'Madder · cabs and stairs',
    blurb: 'A lift core\'s lobby, one every hundred metres. The wash slots for the week are pinned by the cab doors, and so is somebody\'s lost sock.',
  },
  'city-special': {
    name: 'a block place', sign: '', area: 'city', kind: 'room', sub: 'Madder',
    blurb: 'The large room a block is known for: a wash house that fills at one in the morning, a root shed, a school with nine to a class.',
  },

  // ---- Madder's new kinds of lot (§5); each builder's zones use these as their place
  'madder-boardroom': {
    name: 'a board room', sign: 'BOARD ROOM', area: 'city', kind: 'hall', sub: 'Madder · the Mill table and the block board',
    blurb: 'Tables of twelve across the room, lid racks either side of the hatch, and at the court end the block board in cream tiles on crimson. Beside it, two empty hooks and a card.',
  },
  'madder-trialhall': {
    name: 'a trial hall', sign: 'TRIAL HALL', area: 'city', kind: 'hall', sub: 'Madder · one long table, on trial for a year',
    blurb: 'A block trying a cooked hall for a year: thirty-odd tables pushed end to end and shimmed with card, a cook on trial, and by the door a tally board that asks KEEP THE COOK?',
  },
  'madder-foldroom': {
    name: 'a fold room', sign: 'FOLD ROOM', area: 'city', kind: 'workshop', sub: 'Madder · lengths folded, tagged and packed',
    blurb: 'Two folding tables twenty metres long laid along the axis, racks of folded lengths by colour to the ceiling, and a Mill hatch at whichever end is clear.',
  },
  'madder-washhouse': {
    name: 'a wash house', sign: 'WASH HOUSE', area: 'city', kind: 'baths', sub: 'Madder · quiet all day, full at one',
    blurb: 'Machines in four ranks with every axle along the drum, benches down the aisles, a rate board over the door and the dyers\' rank at the far end under an indigo plate.',
  },
  'madder-rootshed': {
    name: 'a root shed', sign: 'ROOT SHED', area: 'city', kind: 'workshop', sub: 'Madder · washed, dried, chopped and ground',
    blurb: 'Five bays from the street inward: wash troughs, drying racks warm from the loop, chopping benches, two querns behind a felt curtain, and the sieve chute with its bin set a little anti.',
  },
  'madder-swatchhall': {
    name: 'a swatch hall', sign: 'SWATCH HALL', area: 'city', kind: 'market', sub: 'Madder · the colour exchange',
    blurb: 'Four hundred shade cards from floor to gallery, eight matching booths lit bright and cold, a lots board, a signing counter, and buyers from along the row arguing about names.',
  },
  'madder-steeproom': {
    name: 'a steep room', sign: 'STEEP ROOM', area: 'city', kind: 'workshop', sub: 'Madder · dye at home, sixty-five on the loop',
    blurb: 'Four tiled baths on the loop at waist height, each with a dial, a cold rinse sink, a drip rail over a sand tray, and a shelf of jars: alum, root powder, weld and chalk.',
  },
  'madder-pramhouse': {
    name: 'a pram house', sign: 'PRAM HOUSE', area: 'city', kind: 'workshop', sub: 'Madder · lent up the row, coming home',
    blurb: 'Rows of berths, a mending bench with wheels and hoods, and a card on a hook by every pram saying where it went during the stop and who it carried.',
  },
  'madder-rateroom': {
    name: 'a rate room', sign: 'RATE ROOM', area: 'city', kind: 'room', sub: 'Madder · the hour\'s price and the wash slots',
    blurb: 'A counter, a slot grid on slate, the block\'s meter dial and a rate board in weld on crimson that turns rate green at one in the morning.',
  },
  'madder-whites': {
    name: 'a whites room', sign: 'WHITES', area: 'city', kind: 'room', sub: 'Madder · nothing coloured past this line',
    blurb: 'Six machines, a sink, salt, Garden lemons in a locked box, and a wall of unbleached felt. Nobody talks.',
  },
  'madder-matcher': {
    name: 'a matcher', sign: 'MATCHER', area: 'city', kind: 'shop', sub: 'Madder · a thread matched while you wait',
    blurb: 'A counter, a small bright lamp, racks of hanks and a little steep pot on the loop tap. Reds in twenty minutes.',
  },
  'madder-rootstall': {
    name: 'a root stall', sign: 'ROOT', area: 'city', kind: 'shop', sub: 'Madder · root by the bundle, powder by the twist',
    blurb: 'Dried root in bundles, powder in paper twists, alum, weld, alkanet and chalk, for anybody dyeing at home.',
  },
  'madder-beetbroth': {
    name: 'a broth hatch', sign: 'BROTH', area: 'city', kind: 'shop', sub: 'Madder · open at five and again at half past midnight',
    blurb: 'Broth red with beet and a little sour, by the cup, with dumplings or a rice ball in a red leaf.',
  },

  // ---- the station ring (§8)
  station: {
    name: 'Station Ring Two', sign: 'STATION RING TWO', area: 'station', kind: 'platform', sub: 'Madder · deck 1 · the Keel · under the Ledger',
    blurb: 'Where the glide comes in: the platform, berths behind glass, galleries of cab doors, and down the middle the Ledger that went up a year ago, with an empty frame beside it waiting for Wednesday.',
  },
  'station-lobby': {
    name: 'the cab galleries', sign: 'CABS', area: 'station', kind: 'lobby', sub: 'Station Ring Two · cab doors',
    blurb: 'Cab berths off the lift core behind the platform, where one party at a time is carried up into the drum in a small room that leans.',
  },
  'madder-desk': {
    name: 'the First-Year Desk', sign: 'GUESTS', area: 'station', kind: 'desk', sub: 'Station Ring Two · beside the Ledger',
    blurb: 'A desk a year old, as proud of its guests as of anything: three nights in a first-year flat, an hour token for the Hollow, and a length of white to bring back any colour but white.',
  },
  'madder-ringcounter': {
    name: 'the Ring Counter', sign: 'RING COUNTER', area: 'station', kind: 'counter', sub: 'Station Ring Two · by the berths',
    blurb: 'Every arrival\'s broth, red with beet and a little sour, and a rice ball wrapped in a shiso leaf from the court beds.',
  },

  // ---- the home block (§8): the guest's flat
  'flat-guest': {
    name: 'flat 3-14', sign: '3-14', area: 'candlewick', kind: 'flat', sub: 'Twice Dipped · a first-year flat',
    blurb: 'A first-year flat the drum holds in its Margin, whose holder died without an heir. Their name is still on the door; the next holder will add theirs under it.',
  },

  // ---- the landmarks (§6)
  'madder-settling': {
    name: 'the Settling Hall', sign: 'SETTLING HALL', area: 'keel', kind: 'works', sub: 'Madder · the Keel · deck 8 · Ring Two',
    blurb: 'Eighteen glass-sided tanks of the drum\'s rinse water, a day to a tank, newest red-brown and oldest clear, and a wall of jars, one for every week for three hundred years.',
  },
  'madder-wash': {
    name: 'the Rootyard Wash House', sign: 'WASH HOUSE', area: 'city', kind: 'baths', sub: 'Madder · deck 22 · Rootyard · all night',
    blurb: 'One low room with three hundred machines in four ranks. Quiet all day; at one in the morning three hundred thumbs on buttons, and a green wave goes up the room.',
  },
  'madder-cradle': {
    name: 'the Dye House', sign: 'DYE HOUSE', area: 'city', kind: 'works', sub: 'Madder · decks 150 to 155 · Dye House',
    blurb: 'Every red at once: twelve steel vats on the floor and twenty rails of lengths under the lamps, and on the third terrace a cradle with twenty-seven brass tacks in its rail.',
  },
  'madder-blue': {
    name: 'the Blue House', sign: 'BLUE HOUSE', area: 'city', kind: 'works', sub: 'Madder · decks 340 to 345 · Woad Ridge',
    blurb: 'Eight indigo vats sunk in the court floor and airing rails four storeys up. A length comes out yellow-green and goes blue in the air in a minute. No red past this line.',
  },
  'madder-gardens': {
    name: 'the Ledger square', sign: 'THE LEDGER SQUARE', area: 'hollow', kind: 'green', sub: 'Madder · the Hollow · the lake shore',
    blurb: 'A paved square on the lake shore with a copy of the Ledger under bunting and the old Count board beside it, blank. The dye gardens go away both ways and come over the top.',
  },
  hollow: {
    name: 'the Hollow', sign: '', area: 'hollow', kind: 'lawn', sub: 'Madder · the dye gardens, the lake and the common',
    blurb: 'A lake right round the drum, dye gardens two thirds of the way round, drying grounds of crimson and rose by the water, and a common where nothing is dyed.',
  },
};

export const WORLD = { PLACES, CHATTER, DISCOVERIES, CUSTOMS, ITEMS, TIPS };
