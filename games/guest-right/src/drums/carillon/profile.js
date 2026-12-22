// Carillon, Bell Row: a hall drum known for its choirs, one in every block (content/drums/carillon.md is its design).
// Everything here is data. The regions' colours are in looks.js, the words in content_*.js.
import { PEAL, FELT, HANDS, LENDING, RINGSIDE, LISTENING, BASE_LOOK } from './looks.js';
import { BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN } from './content_city.js';
import { TRADES, HALL_DISHES, BLOCK_PRIDE } from './content_lists.js';
import { NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS } from './content_boards.js';
import { PLACES, CAST, ITEMS } from './content_places.js';
import { CHATTER } from './content_chatter.js';
import { DISCOVERIES, CUSTOMS, TIPS } from './content_world.js';
import { SOUND, REGION_SOUND } from './sound.js';
import { STATION, HOLLOW } from './station_hollow.js';

// The block rooms a block keeps besides its shops: [use, sign, sub]. 'room.<use>' builds one; new uses fall back to a plain room.
const R = {
  clinic: ['clinic', 'CLINIC', 'walk in'], office: ['office', 'BLOCK OFFICE', 'the court clerk · the minutes'],
  laundry: ['laundry', 'LAUNDRY', 'the night price after eleven'], ears: ['ears', 'EAR ROOM', 'hearing measured · plugs moulded free'],
  letters: ['letters', 'LETTER ROOM', 'read aloud, once'], aunts: ['aunts', 'AUNTS’ ROOM', 'who is fetching whom'],
  hands: ['hands', 'HAND ROOM', 'forty signs · then four hundred'], toys: ['toys', 'TOY LIBRARY', 'mended between borrowers'],
  nursery: ['nursery', 'THE WARM FLOOR', 'day nursery'],
};

export const profile = {
  id: 'carillon', name: 'Carillon', row: 'Bell Row', kind: 'a hall drum', motto: 'Sing it back.',
  title: { kicker: 'A hall drum on Bell Row', sub: 'Three nights in Carillon' },
  titleSpawn: ['home', 1, 19.6],
  words: {
    centre: 'hall', theCentre: 'the hall', centres: 'halls', centreSign: 'THE HALL',
    centreBoast: 'two sides that face, and a lid for every seat',
    centreToday: 'Today', centrePrompt: 'Ask at the pass', guest: 'guest',
    station: 'Station Ring Two', stationSub: 'the glide platform, the Ledger, the guest desk',
  },
  // the shared customs Carillon truly keeps: a cooked hall to every block with a seat for a guest, guest-right, the Ledger
  // and its Margin, the Long Flight on Booking night, lidded cups. (Its halls face across themselves; see centreBoast.)
  customs: ['halls', 'guestRight', 'ledger', 'longFlight', 'lids'],
  // the visit: Wednesday (laundry night), Thursday (the bells), Friday (the Window, the naming, the Gap evening),
  // Saturday morning (the answer at 03:17). Lamps up at seven and late to bed: the choirs practise after supper.
  clock: { days: ['Wednesday', 'Thursday', 'Friday', 'Saturday'], after: 'another day', start: [1, 11], festive: 0, quiet: 0,
    lampsUp: 7, lampsDown: 23.5, dawn: [7, 10], dusk: [16, 19], sun: 1 },
  look: BASE_LOOK,

  regions: [
    {
      id: 'peal', name: 'the peal quarters', blurb: 'bells on Thursdays, a choir through every wall, and felt on every door', map: '#8a5a7a',
      share: { low: 8, middle: 24, high: 10 },
      quarters: ['Belfry', 'Tenor Rise', 'Sallygate', 'Ringing Yard', 'Twelve Bells', 'Frame Hill', 'Headstocks', 'Clapperside', 'Long Pull', 'Whole Peal',
        'the Galleries', 'Treble End', 'Changes', 'Stay Corner', 'Ropeloft', 'Bobwork', 'Methodside', 'the Bell Well', 'Muffled Peal', 'Backstrokes', 'Handbell Close'],
      tags: ['bells', 'choirs', 'ringers'],
      look: PEAL,
      centreNames: ["{cook}'s Hall", 'The {block} Stalls', "{first}'s Hall"],
      mix: {
        rooms: [['choir', 'PART ROOM', 'basses short again'], R.ears, R.clinic, R.laundry, R.office, R.letters, R.ears, R.aunts],
        xl: [['ringwell', 1.5], ['copyhouse', 2], ['baths', 2], ['theatre', 1]],
        l: [['bellshelf', 3], ['answers', 2], ['square', 1]],
        trades: ['quiet', 'sallies', 'broth', 'flutes', 'lamps', 'tailor', 'mender', 'second', 'tea', 'baker', 'greens', 'herbs', 'quiet', 'broth', 'lids'],
        court: [['foursteps', 40], ['bellpost', 30], ['bandstand', 20], ['tables', 10]],
        centre: 'facing', xlChance: 0.6,
      },
      plan: { courtHalf: [24, 26, 28], courtBack: [16, 20], decks: [4, 6] },
      people: {
        tops: ['#4a2b4e', '#3a393f', '#e8dfcb', '#6e5a48', '#5a3a5e', '#bcb2a1', '#2b1838', '#7a5534'],
        linings: ['#4a2b4e', '#b07a3e', '#2f3b68', '#e0ac6c', '#e8dfcb', '#c79891'],
        bags: ['#6e5a48', '#4a2b4e', '#7a5534', '#3a2a22'],
        sash: 0.3, satchel: 0.34, kerchief: 0.36,
      },
      sound: REGION_SOUND.peal,
    },
    {
      id: 'felt', name: 'the felt quarters', blurb: 'dim streets, double doors and the Nine O’Clock side, who ask again every Booking Day', map: '#6e6a62',
      share: { low: 12, middle: 24, high: 14 },
      quarters: ['Baffle Hill', 'Feltside', 'Wadding', 'Soft Doors', 'Nine O’Clock', 'Lowlamp', 'the Muffles', 'Drawn Curtain', 'Thickwall', 'Dampers', 'Gauze Yard',
        'Hangings', 'Plughall', 'Underlay', 'Lowvoice', 'the Quilting', 'Double Door', 'Dimside', 'Pillowside', 'Lagging', 'Long Rest'],
      tags: ['quiet', 'nineoclock', 'sleepers'],
      // street lamps fall from ~110 lux to ~60 at 22:00 by block vote (section 3), and the streets are kept dark after the drum's lamps go down
      lamps: [{ from: 22, to: 23.5, level: 0.55 }, { from: 23.5, to: 7, level: 0.16 }],
      look: FELT,
      centreNames: ["{cook}'s Quiet Hall", "{first}'s Hall", 'The {block} Bays'],
      mix: {
        rooms: [R.ears, ['letters', 'LETTER ROOM', 'read aloud, softly'], ['clinic', 'CLINIC', 'walk in, quietly'], ['nursery', 'THE WARM FLOOR', 'day nursery · babies asleep'], R.laundry,
          ['office', 'BLOCK OFFICE', 'the court clerk · the Nine O’Clock list'], R.aunts],
        xl: [['quiethouse', 4], ['reading', 2], ['baths', 2]],
        l: [['dimwood', 3], ['stillroom', 2], ['square', 1], ['lending', 2]],
        trades: ['quiet', 'quiet', 'felt', 'books', 'tea', 'larder', 'mender', 'herbs', 'baker', 'lids'],
        court: [['garden', 40], ['tables', 30], ['bellpost', 30]],
        centre: 'facing', xlChance: 0.62,
      },
      plan: { courtHalf: [20, 22], courtBack: [14, 16], decks: [2, 4] },
      people: {
        tops: ['#3a393f', '#bcb2a1', '#4a494f', '#8a8478', '#a8a090', '#2e2d33', '#e8dfcb'],
        linings: ['#bcb2a1', '#3a393f', '#9a7a52', '#c79891'],
        shoes: ['#3a393f', '#5a5850', '#4a494f', '#6e6a62'],
        sash: 0.02, satchel: 0.1, kerchief: 0.32, patch: 0.36, shawl: 0.16,
      },
      sound: REGION_SOUND.felt,
    },
    {
      id: 'hands', name: 'the hand quarters', blurb: 'bright even streets where talk is signed, round the hand schools and the glove house of Rounds', map: '#9a8ad0',
      share: { low: 2, middle: 2, high: 1 },
      quarters: ['Glove Yard', 'Lamp Push', 'Open Palm', 'Two Hands', 'Fingerspell', 'Clear Sight', 'Brightwalk', 'the Arc', 'Sightline', 'Wrist Hill', 'Knuckle End',
        'Facing Yard', 'the Signing Steps', 'Plain Cloth', 'Thumb Court', 'Long Sight', 'Even Light', 'Cuffs Up', 'Handfast', 'Raised Hands'],
      tags: ['signed', 'bright'],
      look: HANDS,
      centreNames: ['The {block} Arc', "{first}'s Arc", "{cook}'s Hall"],
      mix: {
        rooms: [R.hands, ['worlds', 'WORLD ROOM', 'slow worlds · a lamp for the lag'], ['clinic', 'CLINIC', 'an interpreter at the desk'], ['laundry', 'LAUNDRY', 'press the lamp for the keeper'],
          ['office', 'BLOCK OFFICE', 'the court clerk · write or sign'], R.toys, R.hands, R.aunts],
        xl: [['school', 3], ['playhall', 2], ['theatre', 1], ['spinball', 1]],
        l: [['square', 2], ['naming', 1], ['answers', 1]],
        trades: ['tea', 'baker', 'greens', 'mender', 'books', 'broth', 'second', 'tea'],
        court: [['bellpost', 50], ['tables', 30], ['games', 20]],
        centre: 'arc', xlChance: 0.6,
      },
      plan: { courtHalf: [26, 28], courtBack: [18, 22], decks: [3, 5] },
      people: {
        tops: ['#e8dfcb', '#f4f1ea', '#9ba2a7', '#50627a', '#bcb2a1', '#3a393f', '#2f3b68'],
        linings: ['#8e7ac6', '#e8dfcb', '#9ba2a7', '#f4f1ea'],
        patches: ['#e8dfcb', '#9ba2a7'],
        patch: 0.06, kerchief: 0.14, sash: 0.02, satchel: 0.14,
      },
      sound: REGION_SOUND.hands,
    },
    {
      id: 'lending', name: 'the lending quarters', blurb: 'families, schools and spinball, round a hall that is also the block’s lending house', map: '#c8b45a',
      share: { low: 48, middle: 37, high: 10 },
      quarters: ['Sixty Doors', 'Washday', 'Pram Hill', 'Schoolside', 'Three Stairs', 'Tuesday Market', 'Due Back', 'Linewalk', 'Spinball Green', 'Odd Shoes', 'the Laundries',
        'Ladder Hill', 'Long Loan', 'Copyside', 'Stamped Cards', 'Borrowside', 'the Counter', 'Satchel Lane', 'the Big Table', 'Half Term', 'Second Copy', 'Pressing Yard', 'Homework', 'Teacup Hill'],
      tags: ['families', 'spinball', 'lending'],
      look: LENDING,
      centreNames: ['The {block} Lending Hall', "{cook}'s Hall and Counter", "{first}'s Hall"],
      mix: {
        rooms: [R.clinic, ['choir', 'CHOIR ROOM', 'Tuesdays · not very good'], R.office, R.laundry, R.nursery, R.toys, R.aunts, R.ears, R.hands],
        xl: [['school', 4], ['copyhouse', 3], ['spinball', 3], ['playhall', 2], ['baths', 2]],
        l: [['cradle', 2], ['square', 2], ['naming', 1], ['bellshelf', 1]],
        trades: ['baker', 'greens', 'larder', 'herbs', 'noodles', 'tea', 'mender', 'tailor', 'toys', 'laundry', 'second', 'kites', 'broth', 'lids', 'baker', 'greens'],
        court: [['games', 30], ['tables', 25], ['fountain', 15], ['bandstand', 15], ['foursteps', 15]],
        centre: 'lending', xlChance: 0.6,
      },
      plan: { courtHalf: [22, 24, 26], courtBack: [16, 20], decks: [3, 5] },
      people: {
        tops: ['#e2ce6d', '#e8dfcb', '#50627a', '#bcb2a1', '#2f3b68', '#c79891', '#3a393f', '#6e5a48', '#9ba2a7'],
        linings: ['#e2ce6d', '#50627a', '#c79891', '#e8dfcb', '#8e7ac6'],
        aprons: ['#e8dfcb', '#50627a', '#e2ce6d', '#bcb2a1'],
        apron: 0.16, satchel: 0.24, sash: 0.05,
      },
      sound: REGION_SOUND.lending,
    },
    {
      id: 'ringside', name: 'ringside', blurb: 'round the station rings and over the Keel: shift crews, inns and broth hatches, awake all night', map: '#50627a',
      share: { low: 30, middle: 8, high: 0 },
      quarters: ['Platform Side', 'Quayward', 'Night Shift', 'Kerbside', 'Cab Gallery', 'Innside', 'First Train', 'Last Train', 'Lockside', 'Freight Hill', 'Glidegate',
        'Berthside', 'Counterhatch', 'Shift Change', 'Nine Platforms', 'Broth Hatch', 'Gateside', 'Overnight', 'Early Hall', 'Keelward', 'Deckplate'],
      tags: ['shifts', 'works', 'inns'],
      look: RINGSIDE,
      centreNames: ["{cook}'s Hall", 'The {block} Counter', "{first}'s Hall"],
      mix: {
        rooms: [['clinic', 'CLINIC', 'open through the lamp-night'], R.laundry, ['office', 'BLOCK OFFICE', 'the court clerk · shift lists'], ['ears', 'EAR ROOM', 'plugs on a cord, free'],
          ['letters', 'LETTER ROOM', 'timetables · letters kept'], R.ears],
        xl: [['inn', 4], ['quiethouse', 3], ['baths', 2], ['market', 2], ['spinball', 2]],
        l: [['square', 2], ['dimwood', 1], ['answers', 1], ['lending', 1]],
        trades: ['noodles', 'tea', 'baker', 'mender', 'laundry', 'broth', 'broth', 'quiet', 'lids', 'noodles'],
        court: [['tables', 50], ['market', 30], ['bellpost', 20]],
        centre: 'facing', xlChance: 0.65,
      },
      plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [2, 4] },
      people: {
        tops: ['#2f3b68', '#50627a', '#3a4048', '#9ba2a7', '#6a7a8e', '#3a393f', '#bcb2a1'],
        linings: ['#9ba2a7', '#e0ac6c', '#2f3b68', '#e8dfcb'],
        aprons: ['#50627a', '#3a4048', '#2f3b68'],
        bags: ['#3a4048', '#50627a', '#5a4a3c'],
        apron: 0.12, satchel: 0.36, kerchief: 0.26, sash: 0.01, hat: 0.1, hats: ['#2f3b68', '#3a4048', '#50627a'],
      },
      sound: REGION_SOUND.ringside,
    },
    {
      id: 'listening', name: 'the listening decks', blurb: 'the old at half a g: the proudest audience in the drum, some of whom hear nothing now', map: '#c79891',
      share: { low: 0, middle: 5, high: 65 },
      quarters: ['Listeners’ Hill', 'the Long Gallery', 'Upper Rest', 'Last Verse', 'Largo', 'Ear Trumpet', 'Old Voices', 'Front Row', 'the Balcony', 'Encore', 'Final Bar',
        'Rocking Chair', 'Shawl Hill', 'Hundredside', 'Window Seat', 'Lightstep', 'Halfweight', 'Top Landing', 'Afternoon', 'Second Hearing', 'the Programme'],
      tags: ['listeners', 'audience'],
      look: LISTENING,
      centreNames: ['The Long Table, {block}', "{cook}'s Long Table", 'The {block} Long Table'],
      mix: {
        rooms: [['clinic', 'CLINIC', 'bone days · walk in'], ['ears', 'EAR ROOM', 'hearing measured on Mondays'], ['ears', 'EAR ROOM', 'trumpets lent'], ['tea', 'TEA DANCE', 'Thursdays · half a g'],
          ['notes', 'NOTE ROOM', 'the yearly notes come in here'], ['office', 'BLOCK OFFICE', 'the court clerk · the draw for high flats'], ['choir', 'ELDERS’ CHOIR', 'afternoons, slowly']],
        xl: [['garden', 3], ['baths', 2], ['reading', 2], ['dancehall', 2]],
        l: [['lamprow', 2], ['stillroom', 2], ['answers', 2], ['lending', 2]],
        trades: ['tea', 'larder', 'herbs', 'books', 'mender', 'lamps', 'second', 'quiet'],
        court: [['garden', 40], ['tables', 30], ['bandstand', 20], ['bellpost', 10]],
        xlChance: 0.55,
      },
      plan: { courtHalf: [24, 26, 28], courtBack: [18, 22], decks: [3, 6] },
      people: {
        tops: ['#c79891', '#bcb2a1', '#e8dfcb', '#7a5534', '#d8b4ac', '#6e5a48', '#4a2b4e'],
        linings: ['#c79891', '#b07a3e', '#e0ac6c', '#bcb2a1'],
        shawl: 0.36, shawlElder: 0.7, hat: 0.1, kerchief: 0.3, sash: 0.03, height: 1.67,
      },
      sound: REGION_SOUND.listening,
    },
  ],
  // The home block's quarter, and the two quarters the design fixes at an address: Peal Court round the Belfry (decks
  // 229 to 236, Ring Six) and Rounds round the glove house (deck 210, Ring Three).
  pinned: [
    { at: [0, 0, 3], region: 'lending', name: 'Sixty Doors' },
    { at: [34, 10, 10], region: 'peal', name: 'Peal Court' },
    { at: [31, -8, 4], region: 'hands', name: 'Rounds' },
  ],
  named: [
    { at: [0, 0, 3], name: 'Treacleloft', middle: 'games', centre: 'lending', avenue: 'Wicker Sweep', street: 'Lilt Chare', hall: 'The Treacleloft Lending Hall', cook: 'Dorota Nwosu',
      dish: ['pepper broth and barley bread', 'Vat stock held since morning with black pepper and ginger, and barley bread from the Mill. You will want it; everyone wants it.'] },
    { at: [34, 10, 10], name: 'the Belfry', avenue: 'Tenor Sweep', street: 'Choir Street' },
    { at: [31, -8, 4], name: 'Glovehouse', avenue: 'Unison Course', street: 'Plait Aisle' },
  ],
  centreNames: ["{cook}'s Hall", "{first}'s Hall", 'The {block} Hall'],
  mix: { xlChance: 0.6 },
  plan: { courtHalf: [22, 24, 28], courtBack: [16, 20], decks: [3, 5] },
  station: STATION,
  hollow: HOLLOW,
  sound: SOUND,
  // how Carillon dresses: plain, mended, muted clothes with one colour at a collar, cuff or scarf; a scarf is the
  // commonest accent (heliox chills the skin and singers keep their throats warm). Sashes on choir nights only.
  people: {
    tops: ['#3a393f', '#bcb2a1', '#e8dfcb', '#50627a', '#2f3b68', '#4a2b4e', '#8c9398', '#c79891', '#7a5534', '#6e5a48', '#5a5850', '#a8a090', '#e2ce6d', '#f4f1ea'],
    linings: ['#e2ce6d', '#8e7ac6', '#c79891', '#b07a3e', '#2f3b68', '#4a2b4e', '#e0ac6c', '#bcb2a1'],
    bottoms: ['#3a393f', '#2e2d33', '#4a494f', '#50627a', '#2f3b68', '#5a4a3c', '#6e5a48', '#4a2b4e', '#5a5850'],
    shoes: ['#2a2420', '#3a393f', '#5a4a3c', '#2e2d33', '#6e5a48', '#50627a'],
    aprons: ['#e8dfcb', '#bcb2a1', '#50627a', '#3a393f'],
    bags: ['#6e5a48', '#7a5534', '#3a393f', '#50627a', '#4a2b4e'],
    hats: ['#3a393f', '#bcb2a1', '#2f3b68', '#4a2b4e'],
    patches: ['#e2ce6d', '#8e7ac6', '#c79891', '#b07a3e', '#e8dfcb'],
    hairDyed: ['#4a2b4e', '#8e7ac6', '#2f3b68'], dyed: 0.04,
    kerchief: 0.34, satchel: 0.22, sash: 0.08, patch: 0.3, apron: 0.06, hat: 0.05, shawl: 0.12, shawlElder: 0.45,
  },
  content: {
    BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS,
    CAST, PLACES, CHATTER, DISCOVERIES, CUSTOMS, ITEMS, TIPS,
  },
};
