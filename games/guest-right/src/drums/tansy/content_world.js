// Tansy: places, people, finds, customs, things and loading lines (shapes as in ARCHITECTURE.md "Content data" and
// src/content/*.js), from content/drums/tansy.md §3 to §10. Ids of Tansy's own places are prefixed tansy-; the city-* ids
// are the kinds of place every generated block has, said Tansy's way. KEYS.md lists every id and who builds what.
//
// Tansy has no Margin, no Ledger and no long table to a block: guests sleep in the houses' guest rooms, and blocks eat at
// a free Mill table except in the Houses, where a person cooks. The hens are in the Henhouse on deck 16 and nowhere else.

export const PLACES = {
  // ---- the kinds of place every block has
  'city-avenue': {
    name: 'an avenue', sign: '', area: 'city', kind: 'avenue', sub: 'Tansy · runs spinward',
    blurb: 'A block\'s avenue, running spinward, so the floor climbs ahead of you and behind. A notice every few doors, in two copies.',
  },
  'city-street': {
    name: 'a street', sign: '', area: 'city', kind: 'street', sub: 'Tansy · runs along the axis',
    blurb: 'A block\'s street, along the axis, where the floor stays level and a dropped slip lands where it should.',
  },
  'city-court': {
    name: 'a block court', sign: '', area: 'city', kind: 'atrium', sub: 'Tansy',
    blurb: 'The atrium where a block\'s avenue and street cross, lit like an overcast day from half past six to half past six, with a strawberry bed or a reading step somewhere in it.',
  },
  'city-hall': {
    name: 'a hall', sign: '', area: 'city', kind: 'hall', sub: 'Tansy · the Mill table',
    blurb: 'The block\'s free Mill table, three meals a day under lids, and on its end wall the block\'s page of the Register or a copy of the Board. Guests eat here like anyone.',
  },
  'city-shop': {
    name: 'a shop', sign: '', area: 'city', kind: 'shop', sub: 'Tansy',
    blurb: 'One of a block\'s shops, kept by somebody who lives within a hundred metres of it, with a slate by the door and a slip book on the counter.',
  },
  'city-room': {
    name: 'a block room', sign: '', area: 'city', kind: 'room', sub: 'Tansy',
    blurb: 'One of the rooms a block keeps for itself: a clinic, a block office, a laundry, a swap room, a sequencer, line-year bunks.',
  },
  'city-lobby': {
    name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby', sub: 'Tansy · cabs and stairs',
    blurb: 'A lift core\'s lobby, every hundred metres, with a stair beside the cab berths and somebody\'s notice on the stair, twice.',
  },
  'city-special': {
    name: 'a block place', sign: '', area: 'city', kind: 'room', sub: 'Tansy',
    blurb: 'The large room a block is known for: a line company\'s hall, a house, a packhall, a school, the baths, a copy room.',
  },

  // ---- the centres a block's court may have at its front (§5)
  'tansy-registerhall': {
    name: 'a register hall', sign: 'REGISTER HALL', area: 'city', kind: 'hall', sub: 'Tansy · the Mill table · the Register',
    blurb: 'Bays of long tables across the room, a serving hatch with lid racks either side, and at the court end the register board: born, died, places passed, third by leave, placed. Readings at six.',
  },
  'tansy-boardhall': {
    name: 'a boardhall', sign: 'BOARDHALL', area: 'city', kind: 'hall', sub: 'Tansy · the Mill table · a copy of the Board',
    blurb: 'Long benches, a tea urn at each end, boot racks by the door, and along the back wall a copy of the Board: a light for every line, green while it runs, white while it regrows. Breakfast at the shift changes.',
  },
  'tansy-househall': {
    name: 'a house hall', sign: 'HOUSE HALL', area: 'city', kind: 'hall', sub: 'Tansy · supper at half past six',
    blurb: 'One table down the room, no two chairs alike, each with a brass plate, and two or three kept for members who are away. A person cooks. Guests sit on stools.',
  },
  'tansy-fairhall': {
    name: 'a fair hall', sign: 'FAIR HALL', area: 'city', kind: 'hall', sub: 'Tansy · the desks · the Mill table',
    blurb: 'A Mill table at the court end, and the rest of the hall two rows of desks built for two: a caller reads a line of a second copy aloud, a hand writes it and reads it back. At the far end, the disagreement board.',
  },

  // ---- the new kinds of lot (§5): the zone each one's builder gives it
  'tansy-guesthouse': {
    name: 'a house', sign: 'HOUSE', area: 'city', kind: 'hall', sub: 'Tansy · members, a hall, guest rooms',
    blurb: 'A house\'s ground floor: a carbon-blue door with a brass badge and a bell rope, a hall seven metres tall with a gallery of members\' doors, and a corridor of guest rooms. The drum\'s guests sleep in rooms like these.',
  },
  'tansy-company': {
    name: 'a line company\'s hall', sign: 'COMPANY', area: 'city', kind: 'hall', sub: 'Tansy · rehearsals after the bell',
    blurb: 'A rehearsal hall that is also a playhouse of two hundred seats: a stage with a fly bar, a wardrobe bay, a tea hatch, and a vote board where the play about the vats always loses.',
  },
  'tansy-packhall': {
    name: 'a packhall', sign: 'PACKHALL', area: 'city', kind: 'room', sub: 'Tansy · eight degrees · tag, copy, seal',
    blurb: 'A cool hall at the berries\' eight degrees: pressing lines with a press, a scale, a lidder and a seal stamp under a red lamp, a net loom, a crate mender, and a certifier at the weigh desk.',
  },
  'tansy-copyroom': {
    name: 'a copy room', sign: 'COPY ROOM', area: 'city', kind: 'shop', sub: 'Tansy · two copies free · keys cut',
    blurb: 'A counter, two hand presses, pigeonholes of collected copies and a key-cutting bench. Anyone may have anything written copied, free to two copies. Papers for the Spare are gathered here on Mondays.',
  },
  'tansy-dryhands': {
    name: 'a Dry Hands\' room', sign: 'DRY HANDS', area: 'city', kind: 'room', sub: 'Tansy · cards, tea, the petition',
    blurb: 'Card tables under green-shaded lamps, armchairs, a tea urn, and by the door the petition table to give the High decks by age: a ledger in two copies and a tray of gold ribbons.',
  },
  'tansy-sequencer': {
    name: 'a sequencer room', sign: 'SEQUENCER', area: 'city', kind: 'room', sub: 'Tansy · bring it lidded',
    blurb: 'A clean bench with a sequencer under a hood, a cold cupboard and a wall of index drawers. Bring a starter, a cutting or a crock; it is read, carded and lodged twice with the library, free.',
  },
  'tansy-bunks': {
    name: 'the line-year bunks', sign: 'BUNKS', area: 'city', kind: 'flat', sub: 'Tansy · somebody is always asleep',
    blurb: 'Rooms of four off a short corridor: bunks behind blackout curtains, a locker each with a line number, a shared table, a kettle on the warm tap, and a shift slate. Whisper.',
  },
  'tansy-swaps': {
    name: 'a swap room', sign: 'SWAP ROOM', area: 'city', kind: 'room', sub: 'Tansy · turns for turns',
    blurb: 'A slate wall ruled into the coming eight weeks, decks down the side and Hollow turns across, and a swap book in two copies. Hours for hours, never for kays.',
  },
  'tansy-runnershop': {
    name: 'a runner shop', sign: 'RUNNERS', area: 'city', kind: 'shop', sub: 'Tansy · punnets 0.90',
    blurb: 'A glass case of punnets on a cold shelf, a tray of runner plants under a lamp and a birthday book on the counter. Most of Tansy buys one punnet a year.',
  },
  'tansy-vintages': {
    name: 'a vintages counter', sign: 'VINTAGES', area: 'city', kind: 'shop', sub: 'Tansy · cuts by line and year',
    blurb: 'Mycelium cuts kept like cheeses, each with its line and its year: every blight forced a vat line onto another organism, so Tansy\'s blight years are vintages.',
  },
  'tansy-labels': {
    name: 'a label shop', sign: 'LABELS', area: 'city', kind: 'shop', sub: 'Tansy · write once, keep the blue',
    blurb: 'Drawers floor to ceiling, a pencil sharpener bolted to the counter, slip books with carbon sheets, tags, string and seal tape, and a box for old tags, because tags are mass.',
  },
  // court middles
  'tansy-runnerbed': {
    name: 'the court bed', sign: '', area: 'city', kind: 'atrium', sub: 'Tansy · thirty plants',
    blurb: 'A raised bed of thirty strawberry plants under a lamp on a brass arm. The first berry goes to the oldest resident, by custom. Children may look and not pick.',
  },
  'tansy-readingsteps': {
    name: 'the reading steps', sign: '', area: 'city', kind: 'atrium', sub: 'Tansy · Fridays at seven',
    blurb: 'Six broad stone steps up one side of the court, cushions in a box, and on Friday evenings somebody reading aloud what arrived by light.',
  },
  'tansy-turndial': {
    name: 'the turn dial', sign: '', area: 'city', kind: 'atrium', sub: 'Tansy · whose turn is the Hollow',
    blurb: 'A brass dial on a pillar, ruled into 375 decks round its rim, with a hand that moves one turn every six hours. Children read it before they can read.',
  },

  // ---- the station ring (§8)
  station: {
    name: 'Station Ring Two', sign: 'STATION RING TWO', area: 'station', kind: 'station', sub: 'Tansy · decks 1 to 4 · 1.00 g',
    blurb: 'The glide platform, berths behind glass, three galleries of cab doors, and down the middle of the platform the Line Board: a light for every vat line, green running, white regrowing.',
  },
  'station-lobby': {
    name: 'the cab lobby', sign: 'CABS', area: 'station', kind: 'lobby', sub: 'Station Ring Two · cabs to every block',
    blurb: 'The cab lobby behind the platform\'s back wall. A cab will take you to any block in Tansy by its address: its decks and its Ring.',
  },
  'tansy-housesdesk': {
    name: 'the Houses\' Desk', sign: 'THE HOUSES\' DESK', area: 'station', kind: 'shop', sub: 'Station Ring Two · guests of a house',
    blurb: 'A long counter under a carbon-blue board with every house in the Ring\'s quarters on a brass tag, kept by a house steward in a rose scarf. Tansy has no spare places, so its guests are guests of a house.',
  },
  'tansy-ringcounter': {
    name: 'the ring counter', sign: 'RING COUNTER', area: 'station', kind: 'shop', sub: 'Station Ring Two · broth and a rice ball',
    blurb: 'A booth of crate pine and runner red against the first pier. Clear Mill broth with a single strawberry leaf floating on it, and a sticky rice ball in a paper twist. Free.',
  },
  'tansy-lineboard': {
    name: 'the Line Board', sign: 'TANSY · KEEP A COPY.', area: 'station', kind: 'station', sub: 'Station Ring Two · the platform',
    blurb: 'A copy of the Keel\'s Board over a panel of figures: 412 lines, 96 rack bays, 201,884 strains kept twice, the punnets through the Gate today, and what the hens laid.',
  },
  'tansy-gate': {
    name: 'the Gate', sign: 'THE GATE', area: 'station', kind: 'room', sub: 'Station Ring Two · the inbound platform',
    blurb: 'A long room off the inbound platform with clean benches and a sequencer bay. Anything alive in a bag is read: a starter, a cutting, a crock. Then lidded and handed back.',
  },

  // ---- the landmarks (§6): one record each for its builder; a landmark may add more of its own
  'tansy-hens': {
    name: 'the Henhouse', sign: 'THE HENHOUSE', area: 'city', kind: 'shop', sub: 'Coopside · deck 16 · 0.98 g',
    blurb: 'A square round a well, a counter with a griddle, and behind a glass wall forty hens on vat feed. Laid today 26. The queue starts at seven and the eggs are gone by ten.',
  },
  'tansy-vats': {
    name: 'the vat hall', sign: 'LINE 4', area: 'city', kind: 'room', sub: 'the Keel · decks 5 to 11',
    blurb: 'Seven decks tall and most of a kilometre round: four ranks of closed steel vats with a nave between, gantries at their shoulders, the Board\'s dim room high on one side, and along the gantry, "Keep a copy."',
  },
  'tansy-rain': {
    name: 'the Line Four Players\' playhouse', sign: 'LINE FOUR PLAYERS', area: 'city', kind: 'hall', sub: 'Copythorpe · decks 60 to 63',
    blurb: 'Five hundred seats under a fly tower with thirteen rain pipes. In the second act of Weather the rain falls ten metres onto a street built leaning three degrees, so from the stalls it looks straight.',
  },
  'tansy-house': {
    name: 'Library House', sign: 'LIBRARY HOUSE', area: 'city', kind: 'hall', sub: 'Library Walk · Strainhouse · deck 30',
    blurb: 'A house of forty places and ninety keepers of the strain library, above the vaults. Ninety-six chairs at one table, no two alike, three of them kept. A reading window on Library Walk.',
  },
  'tansy-spare': {
    name: 'the Spare', sign: 'THE SPARE', area: 'hollow', kind: 'room', sub: 'the front wall · the Tenth · a tenth of a g',
    blurb: 'Tansy\'s second copy of everything it keeps, as far from the first as the drum allows: drawer galleries right round the front wall, a cold room of frozen vials, and the whole Hollow below the rail.',
  },
  'tansy-runners': {
    name: 'the Runner Rows', sign: 'THE RUNNER ROWS', area: 'hollow', kind: 'lawn', sub: 'the Hollow · the front edge',
    blurb: 'Thirty-six glasshouses of strawberries in the sunline, each four hundred metres long, picked and brushed by hand by volunteers, most of them old line hands from the Fair Copy.',
  },
  'tansy-cuffmark': {
    name: 'the Cuffmark fair hall', sign: 'FAIR COPY · CUFFMARK HALL', area: 'city', kind: 'hall', sub: 'Cuffmark · deck 341 · 0.55 g',
    blurb: 'Forty-eight desks for two, a cart lane of grey boxes from the Spare, and a disagreement board. Desk 12 is Casimir Oduya\'s and Halvard Nwankwo\'s.',
  },
  hollow: {
    name: 'the Hollow', sign: '', area: 'hollow', kind: 'lawn', sub: 'Tansy · the Runner Rows, the orchard and the small lake',
    blurb: 'A working park: thirty-six glasshouses of strawberries at the front edge, an orchard pollinated by hand, a small lake with an island, the Long Water, and turn posts at every crossing.',
  },

  // ---- the home block (§8)
  'tansy-clockhouse': {
    name: 'Clock House', sign: 'CLOCK HOUSE', area: 'city', kind: 'hall', sub: 'Quiremore · Clock Nook',
    blurb: 'A house of forty places and ninety-four members, founded in the refounding by the keepers of the lamp clock. Pilar cooks. Supper at half past six; two seats are kept.',
  },
  'tansy-room7': {
    name: 'Room 7', sign: 'ROOM 7', area: 'city', kind: 'flat', sub: 'Clock House · the guest corridor',
    blurb: 'Eleven square metres: a bed, a lamp with a dimmer turned all the way down by the last guest, a lidded jug from the warm tap, a hook, a chair, and a card on the shelf: "Write your card home here. Keep the blue."',
  },
};

// The people of the three nights (§9) and the Henhouse keeper (§6.1). Looks are the design's where it gives them.
// home and work are place ids above, or null with `from` for somewhere off the map. Hollis Sato, who wrote Weather, died
// two years ago; Mirabel Rosales, who played the mother on the first night, is named in the story and not met.
export const CAST = {
  dagny: {
    name: 'Dagny Afolabi', short: 'Dagny', age: 19, role: 'line-year hand, line four; keeps the prompt book',
    line: 'Nights on vat line four for her line year, and crew for the Line Four Players, where she keeps the prompt book: fifty-two years of pencil, and nobody may rub anything out. One of the four who voted for the vat play.',
    look: { build: 'medium', height: 1.68, skin: '#a0673f', hair: '#1c1210', hairStyle: 'tied', top: '#e9ece8', lining: '#b5313c', bottom: '#5b6266', accent: 'satchel' },
    voice: { pitch: 1.08, speed: 1.1, timbre: 'bright' },
    home: 'tansy-bunks', from: 'the line-year bunks in Coopside; her family is in Kinmark', work: 'tansy-rain',
  },
  ottavio: {
    name: 'Ottavio Rask', short: 'Ottavio', age: 58, role: 'steward of line four; directs the Line Four Players',
    line: 'Thirty-one years on vat line four and its steward now, with six red bars on his cuff. Leads the visitors\' walk at eleven, and directs Weather in the evenings, because after forty hours of vats you want rain.',
    look: { build: 'broad', height: 1.8, skin: '#6b4a33', hair: '#9a9590', hairStyle: 'cropped', top: '#e9ece8', lining: '#b5313c', bottom: '#5b6266', accent: 'spectacles' },
    voice: { pitch: 0.85, speed: 0.95, timbre: 'gravel' },
    home: null, from: 'Gantryham, a Line quarter', work: 'tansy-vats',
  },
  casimir: {
    name: 'Casimir Oduya', short: 'Casimir', age: 96, role: 'caller at desk 12, Cuffmark fair hall',
    line: 'Forty-four years on vat line two, eight bars on his cuff. Calls at desk 12 in the Cuffmark fair hall with Halvard writing, brushes flowers in the Runner Rows, and on Thursdays keeps the Spare.',
    look: { build: 'elder', height: 1.72, skin: '#2e1f18', hair: '#d8d4cc', hairStyle: 'bald', top: '#efe6d2', lining: '#a8505a', bottom: '#5a6a92', accent: 'hat' },
    voice: { pitch: 0.88, speed: 0.85, timbre: 'warm' },
    home: null, from: 'Cuffmark, deck 341', work: 'tansy-cuffmark',
  },
  halvard: {
    name: 'Halvard Nwankwo', short: 'Halvard', age: 93, role: 'hand at desk 12; never served',
    line: 'Never served a day on the lines and came up to the High decks with Casimir. Has the better hand of the two, and calls line two\'s minutes better than anybody who was there.',
    look: { build: 'elder', height: 1.75, skin: '#5a3a28', hair: '#e8e4dc', hairStyle: 'short', top: '#8796b8', lining: '#efe6d2', bottom: '#4a4a50', accent: 'spectacles' },
    voice: { pitch: 0.95, speed: 0.9, timbre: 'soft' },
    home: null, from: 'Cuffmark, deck 341', work: 'tansy-cuffmark',
  },
  bettany: {
    name: 'Bettany Quist', short: 'Bettany', age: 60, role: 'cook at Library House',
    line: 'Cook at Library House for twenty-two years, flour to the elbow. Played the child in the first Weather at eight. Does the crumble, and will not talk on a stew day.',
    look: { build: 'broad', height: 1.66, skin: '#d9a77f', hair: '#7a4a2a', hairStyle: 'scarf', top: '#cdbb9a', lining: '#8c4a4f', bottom: '#4a3e32', apron: '#8c4a4f', accent: 'apron' },
    voice: { pitch: 1.02, speed: 1.0, timbre: 'warm' },
    home: null, from: 'Strainhouse, with her husband, a vault hand', work: 'tansy-house',
  },
  pilar: {
    name: 'Pilar Hovland', short: 'Pilar', age: 47, role: 'cook at Clock House',
    line: 'Cook at Clock House in Quiremore for nineteen years, a member since twenty-eight. Feeds ninety-four members, two kept seats and whoever is on the guest\'s stool. Do not ask her about strawberries.',
    look: { build: 'broad', height: 1.63, skin: '#c08a64', hair: '#4a2c1e', hairStyle: 'tied', top: '#cdbb9a', lining: '#8c4a4f', bottom: '#3a342e', apron: '#cdbb9a', accent: 'kerchief' },
    voice: { pitch: 1.0, speed: 1.08, timbre: 'clear' },
    home: 'tansy-clockhouse', work: 'tansy-clockhouse',
  },
  nell: {
    name: 'Nell Varga', short: 'Nell', age: 112, role: 'keeper of the strain library, retired',
    line: 'Born outside, elected to Library House at thirty-one, her seat kept forty-eight years while she was married late. Brought up line 61,204 in the blight year. People at Strain & Vintage think Varga is a place.',
    look: { build: 'elder', height: 1.58, skin: '#b07a55', hair: '#f0ede6', hairStyle: 'short', top: '#34466e', lining: '#e7b22b', bottom: '#26304d', accent: 'shawl' },
    voice: { pitch: 1.05, speed: 0.82, timbre: 'dry' },
    home: 'tansy-house', work: 'tansy-house',
  },
  sigrun: {
    name: 'Sigrun Okonkwo', short: 'Sigrun', age: 54, role: 'hen keeper at the Henhouse',
    line: 'Keeps the forty hens on deck 16 from six till two. They have no names, by vote. She knows them anyway, and will not light them harder.',
    look: { build: 'medium', height: 1.7, skin: '#7a4e34', hair: '#2a1c14', hairStyle: 'cap', top: '#b5313c', lining: '#f2ead9', bottom: '#5b6266', apron: '#cdbb9a', accent: 'apron' },
    voice: { pitch: 0.98, speed: 0.95, timbre: 'clear' },
    home: null, from: 'Coopside', work: 'tansy-hens',
  },
};

// The things found (§10). place is a place id; where is its name.
export const DISCOVERIES = {
  'two-copies': {
    title: 'Two copies of everything',
    text: 'Tansy\'s motto is "Keep a copy." Its strain library keeps every strain twice, a vial in the Keel and a vial at the Spare: 201,884 strains, 403,768 vials.',
    where: 'Station Ring Two', place: 'tansy-lineboard', hint: 'Read the board\'s fourth line.',
  },
  'green-white': {
    title: 'Green and white',
    text: 'The Board has a light for every line: green while it runs, white while it regrows from the library\'s copy. Three days for protein flour, a week for fungi.',
    where: 'a boardhall', place: 'tansy-boardhall', hint: 'Breakfast where the hands eat.',
  },
  'forty-hens': {
    title: 'Forty hens',
    text: 'The Henhouse on deck 16 keeps forty hens on vat feed. Today they laid 26: about 9,500 eggs a year, one for every 21,000 people.',
    where: 'the Henhouse', place: 'tansy-hens', hint: 'Deck 16, before ten.',
  },
  'lay-when-they-like': {
    title: 'They lay when they like',
    text: '"We will not light them harder." Nobody in Tansy will brighten the run to get more eggs.',
    where: 'the Henhouse', place: 'tansy-hens', hint: 'Read the card on the run\'s glass.',
  },
  'over-the-top': {
    title: 'The floor goes over the top',
    text: 'In the vat hall the floor climbs away spinward until the ceiling hides it about 409 m off: d = r arccos(1 − h ÷ r), with h the hall\'s 28 m.',
    where: 'the vat hall', place: 'tansy-vats', hint: 'The visitors\' walk at eleven.',
  },
  'rain-leans': {
    title: 'Rain that leans',
    text: 'The Line Four Players\' rain falls 10 m in 1.6 s and lands 57 cm anti of the pipe, so the street is built leaning 3.25 degrees to meet it, and from the stalls it looks straight.',
    where: 'the Line Four Players\' playhouse', place: 'tansy-rain', hint: 'Copythorpe, deck 60.',
  },
  'caller-and-hand': {
    title: 'Caller and hand',
    text: 'On the High decks Tansy\'s second copies are made by pairs: a caller reads a line aloud, a hand writes it and reads it back, and neither moves on until both agree.',
    where: 'a fair hall', place: 'tansy-fairhall', hint: 'Sit in an empty caller\'s chair.',
  },
  'by-service': {
    title: 'High decks by service',
    text: 'In Tansy the High-deck flats go by years served on the lines, then by age: an order, not a door. A lifer goes up at about eighty; someone with one line year at about a hundred.',
    where: 'a Dry Hands\' room', place: 'tansy-dryhands', hint: 'Ask why they meet.',
  },
  'line-year': {
    title: 'A line year',
    text: 'Most of Tansy does a year on the lines or the racks at about nineteen, in the bunks, by shift. About 6 in 10 adults over thirty have served; about 1.2 million are on the lines this year.',
    where: 'the line-year bunks', place: 'tansy-bunks', hint: 'A Line quarter. Whisper.',
  },
  'dry-hands': {
    title: 'Dry Hands',
    text: 'The people who never served call themselves Dry Hands. Their petition to give the High decks by age needs 8.5 million names, 5 in 100 of about 170 million adults. It lost 58 to 39 last time.',
    where: 'a Dry Hands\' room', place: 'tansy-dryhands', hint: 'The petition slate.',
  },
  'kept-seat': {
    title: 'The kept seat',
    text: 'A house keeps an away member\'s chair, with its plate and a folded napkin, for as long as it takes. Library House kept Nell Varga\'s for 48 years.',
    where: 'Library House', place: 'tansy-house', hint: 'Count the folded napkins.',
  },
  'guests-of-a-house': {
    title: 'Guests of a house',
    text: 'Tansy has no spare places, so its 404,000 guests a night sleep in the houses\' guest rooms: about 45,000 houses, about nine guest rooms each.',
    where: 'the Houses\' Desk', place: 'tansy-housesdesk', hint: 'Ask where you sleep.',
  },
  'the-spare': {
    title: 'The Spare',
    text: 'A second copy of everything kept in Tansy, a page of every page of the Register and a vial of every strain, sits on the front wall\'s Tenth, as far from the first copies as the drum allows.',
    where: 'the Spare', place: 'tansy-spare', hint: 'The front Spindle lift.',
  },
  'a-tenth-of-a-g': {
    title: 'A tenth of a g',
    text: 'At r 300 m, walking spinward at 1 m/s you weigh 1.12 of yourself; anti, 0.89. A hop at 1.5 m/s rises 1.15 m, hangs three seconds and lands 27 cm spinward.',
    where: 'the Spare', place: 'tansy-spare', hint: 'Read the walking card.',
  },
  'glass-for-air': {
    title: 'Glass for air',
    text: 'The Runner Rows\' glasshouses keep in air rich in carbon dioxide, which strawberries like. There is no weather to keep out.',
    where: 'the Runner Rows', place: 'tansy-runners', hint: 'Read a glasshouse door.',
  },
  'first-berry': {
    title: 'First berry to the Gate',
    text: 'The first berry of a new bed in the Runner Rows goes to whoever is working the Gate that day, and is eaten in front of everyone. The first of a court bed goes to the block\'s oldest.',
    where: 'the Runner Rows', place: 'tansy-runners', hint: 'Be there at nine on the third day.',
  },
  'same-price': {
    title: 'Same price as Chervil',
    text: 'A punnet is 0.90 everywhere on the Row. A tomato is 0.50 for 120 g, so 215 g of strawberries at the same price a gram is 0.90.',
    where: 'a runner shop', place: 'tansy-runnershop', hint: 'Read the price card.',
  },
  'varga-person': {
    title: 'Varga is a person',
    text: 'Line 61,204, Neurospora, brought up from the vault in nine days in the blight year, fed the drum for a season 65 years ago. At Strain & Vintage people think Varga is a place.',
    where: 'Library House', place: 'tansy-house', hint: 'Ask at the reading window, by number.',
  },
  'register-aloud': {
    title: 'The Register read aloud',
    text: 'A block\'s births, deaths and places are read in its hall by the clerk of the Register. A block sees about 24 births a year, a third by leave every 19 months, and a placing once in 276 years.',
    where: 'a register hall', place: 'tansy-registerhall', hint: 'Readings at six.',
  },
  'paper-is-mass': {
    title: 'Paper is mass',
    text: 'A new sheet is 4.5 g of new mass at 25 kWh a kilogram, 0.11 kays, so Tansy writes small, on both sides, and sheets come back.',
    where: 'a copy room', place: 'tansy-copyroom', hint: 'Read the counter card.',
  },
  'honest-scale': {
    title: 'The scale that lies honestly',
    text: 'A scale made for the rim reads 248 g for a 262 g punnet on deck 40, because weight goes with r ÷ 3,000. The certificate says 262.',
    where: 'a packhall', place: 'tansy-packhall', hint: 'The Packing Rows.',
  },
  'carts-along': {
    title: 'Carts along the axis',
    text: 'Pushed spinward at 3 m/s on deck 40, where the floor moves at 163 m/s, a crate weighs 3.7% more and the bottom punnets know it. Pushed along the axis it weighs the same.',
    where: 'a packhall', place: 'tansy-packhall', hint: 'Read the packhall\'s rule.',
  },
  'turn-eight-weeks': {
    title: 'A turn every eight weeks',
    text: 'Two six-hour turns a day give each group of about three decks the Hollow every eight weeks. Guests get an hour a day, outside the turns, and cannot swap it.',
    where: 'a swap room', place: 'tansy-swaps', hint: 'A turn post, or a swap room.',
  },
  'bark-boats': {
    title: 'Bark boats go straight',
    text: 'On the Long Water, which runs along the axis, a floating boat feels no sideways pull and goes dead straight.',
    where: 'the Hollow', place: 'hollow', hint: 'Children with bark, behind the lake.',
  },
};

// Short glossary entries: the design's twelve (§10), Tansy's way of saying the shared Guest-right, and the words a visitor
// needs on the first morning.
export const CUSTOMS = [
  { term: 'Guest-right', text: 'A compact among open drums, which most steady drums also keep: three nights and somewhere to sleep. Tansy has no Margin and no spare places, so a guest is a guest of a house: a room, supper in its hall where somebody cooks, and breakfast at any Mill table.' },
  { term: 'Keep a copy', text: 'Anything worth writing is written twice, and the blue carbon is yours. People say it as a goodbye.' },
  { term: 'Line year', text: 'Most people do a year on the lines or racks at about nineteen, in the bunks, by shift. It counts toward the High decks and is a thing everyone asks about.' },
  { term: 'Dry Hands', text: 'Those who never served. They say it of themselves, without shame, and run cards, tea and a petition.' },
  { term: 'Cuff bars', text: 'A red bar on the cuff for every five years on the lines. Nobody wears a ninth.' },
  { term: 'No vat talk after the bell', text: 'Once the shift bell has gone, work stays at work. Line six is the exception, by joke.' },
  { term: 'The kept seat', text: 'A house keeps an away member\'s chair, plate and napkin, for as long as it takes. Sitting in one is bad manners.' },
  { term: 'Lids off when it reaches you', text: 'At a house table the lids come off in a wave from the kitchen end. Lifting yours early is noticed.' },
  { term: 'Two keys', text: 'Every door has two keys: one for you and one for whoever you trust. Handing someone your second key is how Tansy says a great deal.' },
  { term: 'First berry', text: 'The first berry of a court bed goes to the block\'s oldest resident; the first of a new bed in the Runner Rows goes to the Gate. Both are eaten in front of everyone.' },
  { term: 'The guest\'s hour', text: 'A guest has one hour a day in the Hollow, outside the turns, on their card. It cannot be swapped.' },
  { term: 'Neither copy', text: 'When two copies disagree, neither may be changed until somebody finds out why, and the finding-out goes to someone who holds neither. Both versions are then written into the fresh copy, with how it was found out, and nothing is thrown away.' },
  { term: 'The reading', text: 'When a name is read from the Register in a block\'s hall, everyone stops eating and puts their lid on.' },
  { term: 'Draw Day', text: 'A week after Booking Day about 43,600 permits are drawn, about 4,850 at each of the nine station rings, each read out in the name of a household that ended without an heir. Seven keepers from other drums of the Row keep the draw.' },
  { term: 'A third chair', text: 'A child born outside the allowance: about one birth in 400, seven people in a block. Each holds a waiting wallet from eighteen. "What is a third chair for?" "Sitting."' },
  { term: 'The Board', text: 'The Keel\'s wall of lights, one for each of 412 vat lines and 96 rack bays: green while it runs, white while it regrows from the library\'s copy. Copies hang at every station ring and in every boardhall.' },
  { term: 'The Spare', text: 'Tansy\'s second copy of everything it keeps, on the front wall\'s Tenth. The copy rooms\' Monday cart takes papers up; the Fair Copy\'s carts bring faded sheets down to be written out again.' },
  { term: 'The price of an hour', text: 'Paying someone for their time moves claims, not energy. Tansy spends about a quarter of its wallets on each other\'s hours, so an hour costs about 3.1 kWh. Line hands are paid the same rate from the levy.' },
];

// Things the player may carry (for the story's builders; KEYS.md says who gives each).
export const ITEMS = {
  'house-token': {
    name: 'House token',
    desc: 'A brass disc on a cord: CLOCK HOUSE, ROOM 7. It is how the hall knows you have come home.',
    icon: 'token',
  },
  'guest-card': {
    name: 'Guest card, two copies',
    desc: 'Guest · three nights · Clock House · Hollow, one hour a day. The white copy is for showing. The blue copy is yours.',
    icon: 'card',
  },
  'slip-book': {
    name: 'Slip book',
    desc: 'Fifty slips with a carbon sheet, from the Houses\' Desk. Whatever you write, you keep the blue.',
    icon: 'book',
  },
  'tansy-map': {
    name: 'Fold-out map',
    desc: 'Tansy from the Keel to the end walls, with the Henhouse, Library House, the playhouse and the Runner Rows marked in pencil by the steward.',
    icon: 'map',
  },
  punnet: {
    name: 'A punnet of strawberries',
    desc: 'Two hundred and fifteen grams, 0.90, the same as anywhere on the Row. Most of Tansy has one a year, on a birthday. Give it to somebody.',
    icon: 'punnet',
  },
  'weather-programme': {
    name: 'Programme for Weather',
    desc: '"An umbrella was a small roof you carried. It folded up. People left them on trains. Ours were made by Line Four out of strawberry-net frames and the old blackout cloth. Do not open them indoors." 0.05.',
    icon: 'slip',
  },
  'disagreement-card': {
    name: 'Disagreement 41,207',
    desc: 'Weather, last page · given to: a guest from Spelt, who holds neither copy. Pinned up in both versions in the Cuffmark fair hall until somebody finds out.',
    icon: 'card',
  },
  'carbon-receipt': {
    name: 'A carbon receipt',
    desc: 'Pinned to a card in a child\'s capitals at the Spare, row nine, Copythorpe: a lodging receipt, fifty-two years old, in somebody\'s mother\'s hand.',
    icon: 'slip',
  },
  'second-berry': {
    name: 'The second berry',
    desc: 'The first berry of the new bed in glasshouse 12 went to the Gate. This one was handed to you.',
    icon: 'apple',
  },
  'blue-copy': {
    name: 'A blue copy',
    desc: 'A carbon of a page of your journal, made at a copy room. The white went in a pigeonhole. Keep the blue.',
    icon: 'slip',
  },
};

// Loading-screen lines: how to play, then the design's twelve (§10), then the whole drum.
export const TIPS = [
  'W A S D to walk, Shift to run. Running spinward makes you a little heavier.',
  'Space to jump. In the Hollow, at half a g, you will jump higher than you meant to.',
  'E to use things and talk to people. In Tansy they will ask where you slept last.',
  'J opens your journal: people, places, customs and the things you have found.',
  'M opens the map. Avenues run spinward; streets run along the axis.',
  'In the map, V changes the view: the block you are in, your decks all the way round the drum, and the whole drum in section.',
  'P takes a photo. The best card home has a picture on the front.',
  'Esc opens the menu.',
  'Out is down. The middle is up.',
  'Tansy keeps everything twice. One copy in the Keel, one on the end wall.',
  'Green, it runs. White, it is growing back.',
  'The hens lay when they like.',
  'Most people here did a year on the lines at nineteen. Ask them; they will tell you which line.',
  'A Dry Hand is someone who never served. They have cards on Tuesdays.',
  'You are a guest of a house. Supper is at half past six. Lids off when it reaches you.',
  'When two copies disagree, nobody changes either. Somebody finds out why.',
  'A punnet costs 0.90 here, as everywhere on the Row.',
  'On deck 60 the rain falls ten metres and lands more than half a metre anti.',
  'A house keeps your chair while you are away, for as long as it takes.',
  'At the Spare you weigh a tenth of yourself. Hop carefully.',
  'Keep the blue copy.',
  'Lamps up at 06:30, fading at 23:00. The shift bells go at ten to six, ten to two and ten to ten.',
  'Tansy has seven kinds of quarter, from the Line Quarters over the Keel to the Fair Copy at half a g. The cab list offers a block of each.',
  'A cab will take you to any block in Tansy by its address: its decks and its Ring. Ask at any lift core.',
  'Every lift core has a stair beside the cab berths. A deck is four metres; the stair takes you to the block above or below.',
  'The Mill table is free in every block, guests included. Only the Houses cook.',
  'Ask a line hand about their company, not about the vats. No vat talk after the bell.',
  'The Henhouse is on deck 16 and sells out by ten. Most of Tansy has never had a shell egg.',
  'An hour here costs about 3.1 kays. A slip book costs 0.15, and the pencil is behind your ear.',
  'Throw along the street. Across it, the ball sinks spinward and floats anti.',
];

export const WORLD = { PLACES, CAST, DISCOVERIES, CUSTOMS, ITEMS, TIPS };
