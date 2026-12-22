// Sorrel's finds, customs, things and loading-screen lines (shapes as in src/content/discoveries.js, customs.js,
// items.js, tips.js). From content/drums/sorrel.md, sections 8, 9 and 10. Ids are in KEYS.md beside this file.

// What a player can find (game.journal.find). The design's twenty-four (section 10).
export const DISCOVERIES = {
  'lid-lip': {
    title: 'The lid\'s lip',
    text: 'Every lid rack\'s shelf has an 8 cm lip on its anti side. A lid falling 2 m lands 5 to 7 cm anti, depending on the deck.',
    where: 'any Mill hall', place: 'sorrel-lidhall', hint: 'Lids back face down. The lip is on the anti side. You will find out why.',
  },
  'four-times': {
    title: 'Four times as fast',
    text: 'In Sorrel\'s heliox an uncovered bowl loses heat about four times as fast as in the old air, which is why the Mill table, the ring counter and the Robe House all serve under lids.',
    where: 'any Mill hall', place: 'sorrel-lidhall', hint: 'Lid on, or it\'s cold by the table.',
  },
  'pipe-length': {
    title: 'The pipe\'s length',
    text: 'The Moth Organ\'s 17.6 m pipe would be 9.75 m in the old air: sound runs about 1.8 times as fast here.',
    where: 'the Moth Organ', place: 'sorrel-organ', hint: 'Read the plate on the biggest pipe.',
  },
  'terrace-knob': {
    title: 'The knob from the terrace',
    text: 'At Ashgrove a knob dropped 20 m lands 1.6 m anti of plumb; a brass dot in the Court\'s floor marks it.',
    where: 'the Court at Ashgrove', place: 'sorrel-ashgrove', hint: 'There is a box of knobs at the top terrace\'s rail.',
  },
  'basket-place': {
    title: 'The basket\'s place',
    text: 'Under the pears the basket stands a hand\'s width anti of the wall: a pear from 6 m lands 27 cm anti.',
    where: 'any court with pears', place: 'sorrel-pearwall', hint: 'Basket there. Not there. There.',
  },
  'half-four-wave': {
    title: 'Half past four\'s wave',
    text: 'The Sleepers\' waking runs the 470 m hall at 18 m/s and reaches the walk in 26 s.',
    where: 'the Sleepers', place: 'sorrel-sleepers', hint: 'They wake from the far end.',
  },
  'loop-speeds': {
    title: 'The loops\' two speeds',
    text: 'The plates say spinward 29.5 and anti 30, and both mean something: 1.2 g one way, 0.5 g the other, at deck 138.',
    where: 'the Sleepers\' gate', place: 'sorrel-sleepers', hint: 'Read the small print under the plates.',
  },
  'berths': {
    title: '10,120 berths',
    text: '46 racks of two tiers of 110; about 120 are always empty, at the Cab Works.',
    where: 'the Sleepers', place: 'sorrel-sleepers', hint: 'The berth board counts them.',
  },
  'anti-lob': {
    title: 'The anti lob',
    text: 'At the Barrel a long throw at 18 m/s across the pitch drops 2.4 m more spinward and 2.2 m less anti than along the axis.',
    where: 'the Barrel', place: 'sorrel-barrel', hint: 'Small ones throw anti and win.',
  },
  'slow-dive': {
    title: 'The slow dive',
    text: 'From the jetty\'s 4.3 m stand at half a g you fall for 1.32 s, not 0.94, and land 22 cm anti.',
    where: 'the lake', place: 'sorrel-lake', hint: 'Read the dive stand\'s plate.',
  },
  'lake-tonnes': {
    title: 'Five point seven million tonnes',
    text: 'The lake is about 2.9 km² and 2 m deep: some 5.7 million tonnes of the drum\'s inside water, on the Hollow\'s floor.',
    where: 'the lake', place: 'sorrel-lake', hint: 'A pavilion\'s card has it.',
  },
  'third-leap': {
    title: 'The Third\'s leap',
    text: 'On the front wall\'s Third a leap of 2.3 m/s lasts 1.4 s and comes down 9 cm spinward.',
    where: 'the front wall', place: 'sorrel-frontwall', hint: 'Dance the wedding reel.',
  },
  'quarter-stop': {
    title: 'Stopping on the Quarter',
    text: 'At a quarter of a g a child running at 3 m/s needs about 3 m to stop, four times the rim\'s.',
    where: 'the Quarter', place: 'sorrel-frontwall', hint: 'Practise stopping first.',
  },
  'round-tenth': {
    title: 'The Round\'s tenth',
    text: 'On deck 201 a runner at 6 m/s weighs 1.10 of themself spinward and 0.91 anti: records are kept three ways.',
    where: 'any club room', place: 'sorrel-clubroom', hint: 'Read the records board.',
  },
  'free-floor': {
    title: 'The free floor',
    text: 'A Warm Floor nursery of 480 m² takes 14.4 kW off the 65 °C loop; from a heater that would be 144 kWh a day.',
    where: 'any Warm Floor', place: 'sorrel-warmfloor', hint: 'Floor\'s free.',
  },
  'gin-cost': {
    title: 'Gin at cost',
    text: 'Fifteen glasses at 0.18 is 2.70, and the bottle is 2.80. In Lovage it is about 20.',
    where: 'any gin cellar', place: 'sorrel-gincellar', hint: 'Read the slate.',
  },
  'remade-sofa': {
    title: 'The remade sofa',
    text: 'New, a 40 kg sofa is 1,000 kWh; remade, 220. Most couples take the remake.',
    where: 'any remaking yard', place: 'sorrel-remakeyard', hint: 'The sums table, in chalk.',
  },
  'wood-court': {
    title: 'The wood and the court',
    text: 'A Hazels block chose a wood ten times its court\'s floor at a tenth of the light, 2,116 votes to 391.',
    where: 'any dim wood', place: 'sorrel-dimwood', hint: 'Read the vote card.',
  },
  'up-down': {
    title: 'Up and down',
    text: 'Gone up means retired to the High decks; gone down means dead, carried to the Down Halls in the Keel with the stretcher level. Nobody in Sorrel mixes them up twice.',
    where: 'the Ups', place: 'station', hint: 'The inn desk\'s card.',
  },
  'walk-three': {
    title: 'The walk\'s 3%',
    text: 'Walking spinward on the Hollow floor at 1.4 m/s you are 3% heavier, and 3% lighter walking back.',
    where: 'the Hollow', place: 'hollow', hint: 'Walk a kilometre round the floor.',
  },
  'last-line': {
    title: 'The board\'s last line',
    text: 'GONE UP rises by about 4,500 a day, one every 19 s, about 1.64 million a year.',
    where: 'Station Ring Two', place: 'sorrel-turnsboard', hint: 'It\'s a good line to be on.',
  },
  'one-in-twenty': {
    title: 'One in twenty',
    text: 'About one elder in twenty asks the Up Hall for another year below; Frauke Ferro, at a hundred, has just asked for her first.',
    where: 'the Moth Organ', place: 'sorrel-organ', hint: 'We\'re the awkward ones.',
  },
  'wheels': {
    title: 'The wheels',
    text: 'A block\'s wheel room can shut its air and water by hand in 14 minutes; the survival load is about a twentieth of the drum\'s power.',
    where: 'any wheel room', place: 'sorrel-wheelroom', hint: 'Wheels not buttons.',
  },
  'fifty-five': {
    title: 'The fifty-five days',
    text: 'Every household shows its larder at the knotlarder once a year, and the block keeps three spare days for anyone.',
    where: 'any knotlarder', place: 'sorrel-knotlarder', hint: 'Read the roll.',
  },
};
// The journal's terms (game.journal.custom). The design's twelve (section 10), then the drum's own wording of the shared
// ones and the words a guest meets first.
export const CUSTOMS = [
  { term: 'Lids on', text: 'Every dish comes under a lid, from the ring counter\'s cup to a wedding\'s apple tray, and the lid goes back where it came from. It is also the drum\'s motto, said on parting.' },
  { term: 'Gone up, gone down', text: '"She\'s gone up" means retired to the High decks; "gone down" means dead. Saying the wrong one at breakfast is the commonest guest\'s mistake.' },
  { term: 'Swapped or given, never sold', text: 'Hollow turns change hands on the block\'s turn board. An offer of cake is not selling. Cake is cake.' },
  { term: 'Hours to whoever stayed late', text: 'Elders sign their spare lamp-dawn hours to grandchildren, neighbours and anyone who stayed late for them. A given slip lets its holder up the Last Stair for one morning.' },
  { term: 'The pears\' first two', text: 'The first two pears each year go to the block\'s oldest and newest; the rest by lottery.' },
  { term: 'The overhead banner', text: 'An Hour hangs the banner of the Hour on the far bank upside down, so they could read it if they looked. They cannot, from there. It is the principle.' },
  { term: 'The yearly note by hand', text: 'Children carry the dead\'s names and shares; the family\'s yearly note goes by hand to the Note Room.' },
  { term: 'The apple crosswise', text: 'At a wedding on the front wall\'s Third the oldest guest cuts the apple crosswise to show the star, and each of the couple says one thing remembered from the Window.' },
  { term: 'Lid on the step', text: 'A household with someone ill leaves a clean lid upside down on the doorstep; neighbours bring a covered dish and take the lid away.' },
  { term: 'The fifth glass', text: 'At the fifth gin the cellar stops serving and brings a bowl of jook, free.' },
  { term: 'Cake for the refuge desk', text: 'Ring Eight\'s refuge families bring a cake to the refuge desk on the date, as their great-grandparents did when they came in.' },
  { term: 'Stopping first', text: 'A Low-deck child\'s first visit to the Quarter is spent learning to stop before anything else.' },
  { term: 'Guest-right', text: 'A compact among open drums: a traveller is given three nights. Sorrel keeps no Margin, so a guest sleeps free in an inn near the station rings, eats free at the Mill table in any block, and watches from the Guest Tiers at dusk. No Hollow turn: nobody can buy one.' },
  { term: 'The Mill hall', text: 'Every block\'s free Mill table: three meals a day hot under lids, robots at the cookers and the regulars on a rota at the hatch. The hall gets the herb pot\'s cuttings first.' },
  { term: 'Hollow turns', text: 'Sorrel gives its Hollow by rotation: each deck has a six-hour turn about every eight weeks, which is three-quarters of an hour a week, and the lake is the elders\' from six till nine every morning.' },
  { term: 'Fixed goods by age', text: 'Sorrel gives its scarce things by age: the High decks, the lake at lamp-dawn and the Elders\' Bench go to the old, in order. Lovage bids for them; Chervil would draw lots.' },
  { term: 'The price of an hour', text: 'An hour of somebody\'s time costs about three kays in Sorrel. Everything you need is free; everything you want is three kays an hour.' },
  { term: 'Up is in, down is out', text: 'In the drum, up the decks is towards the axis and in, down is towards the rim and out. Riding a cab up or down is travel; gone up and gone down are something else.' },
  { term: 'The Nine', text: 'A bowl of bitter powder on every table: the amino acids the Mill cannot make taste of anything else. "Have some Nine" is what Sorrel says to anyone peaky.' },
  { term: 'Spinball', text: 'The school game built on the drum\'s turn: axis flies true, spin sinks, anti floats. Small ones throw anti and win.' },
  { term: 'The hand rule', text: 'Since the Eleven Days whatever keeps Sorrel alive can be worked by hand with the data halls dark. Every block keeps a wheel room and drills on the first Monday.' },
  { term: 'Knotnight', text: 'Once a year the lamps go down and each block makes the year\'s larder together, fifty-five days of it, as if a long dark were coming. None has. They make it anyway.' },
];

// What the player may be given or carry (game.inv.give). Ids for the builders of the three nights (see KEYS.md).
export const ITEMS = {
  'lidded-cup': {
    name: 'A lidded cup', icon: 'cup',
    desc: 'The ring counter\'s cup of peppery broth, with a pewter-coloured lid. Heliox pulls the heat out of a drink about four times faster than air. They want the lid back; they count them.',
  },
  'so-riceball': {
    name: 'A sticky rice ball', icon: 'riceball',
    desc: 'A sticky rice ball in a paper twist, from the ring counter, to go with the broth.',
  },
  'so-inn-chit': {
    name: 'An inn chit', icon: 'chit',
    desc: 'Lamp white: "The Tables Inn · Tide Steps, above the platform · Room 14, gallery · three nights, guest-right · supper at seven, under a lid."',
  },
  'so-chalk': {
    name: 'A stub of chalk', icon: 'twist',
    desc: 'A stub of chalk in a paper twist from the inn desk, "for the stair". Your name, your drum, nothing else.',
  },
  'so-cab-list': {
    name: 'A cab list', icon: 'map',
    desc: 'A fold-out list of places by cab group, in the Hours\' colours. Say deck, Ring and Hour, in that order, and the cab will know.',
  },
  'so-four-words': {
    name: 'A printed card', icon: 'card',
    desc: '"SORREL IN FOUR WORDS · Lids on. Up is in. Gone down is gone. Gone up is retired."',
  },
  'so-frauke-slip': {
    name: 'A given hour', icon: 'slip',
    desc: 'A lamp-dawn slip in a firm small hand: "To whoever stayed late, Friday, F. F." They check it at the top of the Last Stair. Do not lose it.',
  },
  'so-emeric-slip': {
    name: 'A copy of a given hour', icon: 'slip',
    desc: 'A printed slip from Emeric Laird\'s turn board, the copy of what he signed on its GIVEN panel: "Lamp-dawn, any day this month · to the night keeper who put the first cab out on Friday · E. L."',
  },
  'so-apple-slice': {
    name: 'A slice of the wedding apple', icon: 'apple',
    desc: 'One slice of the apple cut crosswise on the Third, shared among forty guests. Half the star of seeds is on it.',
  },
  'so-robe': {
    name: 'A robe from the Robe House', icon: 'cloth',
    desc: 'A swimmer\'s robe, white and heavy, with the Robe House\'s stamp on the hem. Robe, then broth, then talk. Hand it back at the rope.',
  },
  'so-lake-broth': {
    name: 'A cup of broth from the urns', icon: 'cup',
    desc: 'Broth from the Robe House urns in a lidded cup. You will be cold sooner than you think in this air.',
  },
  'so-hall-lid': {
    name: 'A Mill hall lid', icon: 'lid',
    desc: 'A pewter lid, numbered and dented. It belongs on a peg at a Mill hall, face down on its number.',
  },
};

// Loading-screen lines: how to play, then the design's twelve, then a few more.
export const TIPS = [
  'W A S D to walk, Shift to run. Running spinward makes you a little heavier.',
  'Space to jump. In the Hollow, at half a g, you will jump higher than you meant to.',
  'E to use things and talk to people. Lift a lid, then put it back.',
  'J opens your journal: people, places, customs and the things you have found.',
  'M opens the map. Avenues run spinward; streets run along the axis.',
  'P takes a photo. The best card home has a picture on the front.',
  'Esc opens the menu.',
  'Lids on.',
  'Up is in. Down is gone.',
  'Axis flies true. Spin sinks. Anti floats.',
  'Six hours every eight weeks, and the rest of your life at a hundred.',
  'Warm, then white. Nothing painted.',
  'Turns are swapped or given, never sold.',
  'The first two pears go to the oldest and the newest.',
  'Have some Nine.',
  'Half past four, from the far end.',
  'In this air a bowl goes cold four times as fast.',
  'Children at the front.',
  'Older and better.',
  'Guests eat free at the Mill table. So does everyone.',
  'Gone up means retired. Gone down means the other thing. Do not mix them up at breakfast.',
  'An hour of somebody\'s time costs about three kays in Sorrel.',
];
