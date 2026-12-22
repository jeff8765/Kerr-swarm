// base.js: the content every drum has, whatever its profile gives. The generated city's places (the kinds of place every
// block has) and the story ids the shared lots use (src/places/lots_*.js, src/city/*.js), worded so they are true in
// any drum of Merrow. src/core/content.js lays a drum's own content over these: an id or term the drum gives wins, so
// Chervil's records (src/content/*.js) stay exactly as they are and these are only heard elsewhere.
// Shapes as in ARCHITECTURE.md, "Content data". W is src/core/content.js WORDS (passed in: this file imports nothing).
export function baseContent(W) {
  const drum = W.drum, centre = W.centre;
  const PLACES = {
    // the kinds of place every block has (the blocks themselves are named in src/city/city.js)
    'city-avenue': {
      name: 'an avenue', sign: '', area: 'city', kind: 'avenue',
      sub: drum + ' · runs spinward',
      blurb: "A block's avenue. Every one runs spinward, so every one curves up ahead of you and behind you.",
    },
    'city-street': {
      name: 'a street', sign: '', area: 'city', kind: 'street',
      sub: drum + ' · runs along the axis',
      blurb: "A block's street, running along the axis, where the floor stays level as far as you can see.",
    },
    'city-court': {
      name: 'a block court', sign: '', area: 'city', kind: 'atrium',
      sub: drum,
      blurb: "The atrium where a block's avenue and street cross, open through its decks under a ceiling the block lights for itself.",
    },
    'city-hall': {
      name: 'a ' + centre, sign: '', area: 'city', kind: 'hall',
      sub: drum + ' · ' + centre,
      blurb: 'The ' + centre + " at the front of a block's court: the room the block keeps in common, and what it is known for.",
    },
    'city-shop': {
      name: 'a shop', sign: '', area: 'city', kind: 'shop',
      sub: drum,
      blurb: "One of a block's shops, kept by somebody who lives within a hundred metres of it.",
    },
    'city-room': {
      name: 'a block room', sign: '', area: 'city', kind: 'room',
      sub: drum,
      blurb: 'One of the rooms a block keeps for itself: a clinic, a choir room, an office, a laundry.',
    },
    'city-lobby': {
      name: 'a lift core', sign: 'CABS', area: 'city', kind: 'lobby',
      sub: drum + ' · cabs and stairs',
      blurb: "A lift core's lobby. There is one every hundred metres, and a cab from any of them will take you to any other.",
    },
    'city-special': {
      name: 'a block place', sign: '', area: 'city', kind: 'room',
      sub: drum,
      blurb: 'The large room a block is known for: a school, a bath house, a dim wood, a bright square.',
    },
  };
  // what the shared lots let a player find (game.journal.find)
  const DISCOVERIES = {
    'low-deck-bones': {
      title: 'Children are raised heavy',
      text: "Families live on the Low decks, near full weight, because children's bones grow best there, or so every parent believes.",
      where: 'a clinic on the Low decks', place: 'city-room',
      hint: 'Ask at a clinic near the rim why the families live down there.',
    },
    'block-court': {
      title: 'The block court',
      text: 'A block of about three thousand people settles its own small matters: noise, heat, rooms, whose turn it is. The clerk writes them down, and most are decided out loud.',
      where: 'a block office', place: 'city-room',
      hint: "Ring the bell at a block office's counter.",
    },
    'flat-draw': {
      title: 'The draw for flats',
      text: 'Some flats go by draw. The block office posts it, the bright ones go by lottery, and the dim decks go to whoever is left.',
      where: 'a block office', place: 'city-room',
      hint: "Look at the board of the week's draw in a block office.",
    },
    'blocks-leave': {
      title: "The block's matters",
      text: 'Every week a block office pins up what the block has been asked to decide. Most of it is small, and the block decides it without asking the drum.',
      where: 'a block office', place: 'city-room',
      hint: "Read the week's matters in a block office.",
    },
    'long-flute': {
      title: 'Why the flutes are so long',
      text: 'Sound runs about 1.8 times faster in heliox, so a pipe sounds about ten semitones sharp for its length. To sing the old notes a flute has to be about 1.2 metres long, nearly twice the length in old pictures.',
      where: 'a choir room', place: 'city-room',
      hint: 'Lift a flute down from the rack in a choir room.',
    },
    'bright-voices': {
      title: 'Bright voices',
      text: "Voices in heliox keep their pitch but brighten, because the throat's resonances rise. Nobody here hears it as odd; recordings from the old air sound to them as if spoken through a blanket.",
      where: 'a choir room', place: 'city-room',
      hint: 'Sit and listen at the back of a choir room.',
    },
  };
  // the terms the shared lots teach (game.journal.custom)
  const CUSTOMS = [
    { term: 'Guest-right', text: 'A compact among open drums, which most steady drums also join: a traveller is given three nights and somewhere to sleep. Every drum is both host and sender, and each keeps it in its own way.' },
    { term: 'Lids', text: 'Heliox pulls heat out of food about four times faster than air, so every dish comes covered. Lift the lid when it reaches you.' },
    { term: 'The waste-heat loop', text: "The food plant's 65 degree loop runs through every kitchen and bath, so holding, brewing and slow cooking are free. Searing and frying are what cost power." },
  ];
  // what the shared lots give (game.inv.give)
  const ITEMS = {
    tomato: {
      name: 'A tomato',
      desc: 'About 120 grams of red, half a kay, wrapped in a cloth. Eat it slowly, or cut it into as many pieces as there are people.',
      icon: 'tomato',
    },
    'lidded-cup': {
      name: 'Lidded cup',
      desc: 'Heliox pulls the heat out of a drink about four times faster than air, so the lid stays on. Return it to any cart in the block.',
      icon: 'cup',
    },
    'host-sprig': {
      name: "A host's sprig",
      desc: 'A sprig of herbs tied with green thread, three hundredths of a kay, for whoever has you to eat.',
      icon: 'sprig',
    },
  };
  return { PLACES, DISCOVERIES, CUSTOMS, ITEMS };
}
