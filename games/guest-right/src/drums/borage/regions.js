// Borage's seven region kinds (content/drums/borage.md, section 3), ids exactly as the design gives them. Shares are of each
// band's quarters. Mixes follow section 3, weighted so that outside the Lantern quarters the lots that are not about the
// fair, the light or the fountains (tasting halls, kept rooms, return desks, recipe desks, culture houses, phials) come
// first: one court in thirty is a fair court, and the rest are courts. The ids of lots nobody has built yet are in KEYS.md.
import { LANTERN, ARRIVALS, GANTRY, EVENS, WEEKDAY, EARLY, LEASE, PEOPLE_BY_REGION } from './looks.js';
import { REGION_NOTICES } from './content_city.js';
import { REGION_SOUND } from './sound.js';

const RETURN = ['returndesk', 'RETURN DESK', 'bids posted · slips found · last week cleared'];
const CLINIC = ['clinic', 'CLINIC', 'walk in'];
const OFFICE = ['office', 'BLOCK OFFICE', 'the court clerk · the minutes'];
const LAUNDRY = ['laundry', 'LAUNDRY', 'rose hats on the rose hook'];

export const LANTERN_Q = {
  id: 'lantern', name: 'the Lantern quarters', blurb: 'the fair lives here: mist and starflower, rose cloth, lanterns over every street end',
  share: { low: 22, middle: 12, high: 6 }, map: '#e9a6c2',
  quarters: ['Lanternfold', 'Spangle Ring', 'Hoopla Green', 'Bunting End', 'Whirlmount', 'Tinselport', 'Swingcombe', 'Baubleholt', 'Pennant Crest', 'Booth Haven', 'Streamer Pool',
    'Garland Arch', 'Token Round', 'Ticket Wold', 'Sequin Tor', 'Shy Ness', 'Glimhurst', 'Halo Spire', 'Tilting Ring', 'Eleven Seconds', 'Second Turn', 'Blue Hour', 'Last Ride'],
  tags: ['fairfolk', 'lanterns'],
  // fair nights (Friday and Saturday, section 3) run to 01:00: the Lantern quarters keep their lamps up two hours longer
  lamps: [{ from: 23, to: 1, level: 1, days: [1, 2] }],
  look: LANTERN, people: PEOPLE_BY_REGION.lantern, sound: REGION_SOUND.lantern,
  names: { NOTICES: REGION_NOTICES.lantern, centreNames: ['The {block} Tasting Hall', "{first}'s Rounds", 'The {avenue} Tasting Hall', 'Rounds by the Gate, {block}'] },
  mix: {
    rooms: [CLINIC, OFFICE, ['nursery', 'NURSERY', 'rose hats so we can find them'], LAUNDRY, RETURN],
    xl: [['fairhall', 5], ['school', 2], ['baths', 1.5], ['theatre', 1], ['rigshop', 1]],
    l: [['lanternroom', 6], ['naming', 1]],
    trades: ['lightstall', 'lightstall', 'shades', 'noodles', 'tea', 'baker', 'kites', 'toys', 'second', 'laundry', 'lamps'],
    court: [['swingride', 3], ['leanjets', 4], ['market', 5]],
    centre: 'tasting', xlChance: 0.6,
  },
  plan: { courtHalf: [24, 26, 28], courtBack: [18, 24], decks: [3, 6] },
};

export const ARRIVALS_Q = {
  id: 'arrivals', name: 'Arrivals', blurb: 'the receiving trades by the station rings: tile and steam, two arrivals a day, a recipe desk in every block',
  share: { low: 18, middle: 4, high: 0 }, map: '#f4f1ec',
  quarters: ['Arrivals', 'Relay End', 'Signal Haven', 'Packetmount', 'Carrier Arch', 'Cipher Holt', 'Light Left', 'Seven Years', 'Answer Pool', 'File Green', 'First Plate',
    'Regrown', 'Strain Wold', 'Culture Crest', 'Week of Yeast', 'Long Light', 'Twice Read', 'Unit Ness', 'Dish Round', 'Received', 'Going By'],
  tags: ['receiving', 'kitchens'],
  look: ARRIVALS, people: PEOPLE_BY_REGION.arrivals, sound: REGION_SOUND.arrivals,
  names: { NOTICES: REGION_NOTICES.arrivals, centreNames: ['The {block} Tasting Hall', 'Two Arrivals, {block}', "{first}'s Two Hatches", 'The {street} Tasting Hall'] },
  mix: {
    rooms: [['recipedesk', 'RECIPE DESK', 'out on Monday\'s light'], ['recipedesk', 'RECIPE DESK', 'answers pinned as they come'], CLINIC,
      ['worlds', 'WORLD ROOM', 'slow worlds · the lag on the wall'], ['letters', 'LETTER ROOM', 'files read aloud, once'], LAUNDRY, RETURN],
    xl: [['culturehouse', 4], ['inn', 2.5], ['market', 2], ['baths', 1.5], ['school', 1]],
    l: [['stillroom', 5], ['lanternroom', 0.6]],
    trades: ['lightstall', 'lightstall', 'lightstall', 'noodles', 'larder', 'crocks', 'herbs', 'tea', 'greens'],
    court: [['market', 5], ['tables', 3], ['leanjets', 2]],
    centre: 'tasting', xlChance: 0.65,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [2, 4] },
};

export const GANTRY_Q = {
  id: 'gantry', name: 'the Gantries', blurb: 'where the fair is made and seldom visited: chain steel and indigo, a test wall in most blocks',
  share: { low: 20, middle: 12, high: 0 }, map: '#6b7178',
  quarters: ['Cablegate', 'Chainmount', 'Crownworks', 'Nozzle Arch', 'Hingeholt', 'Gelport', 'Filament End', 'Testwall', 'Lens Combe', 'Socket Moor', 'Gimbal Crest',
    'Pulley Tor', 'Ratchet Wold', 'Spanner Green', 'Tackle Brook', 'Shackle Ness', 'Winch Haven', 'Vice Pool', "Fitters' Arch", 'Back of House', 'Behind the Light', 'Run Empty'],
  tags: ['makers', 'works'],
  look: GANTRY, people: PEOPLE_BY_REGION.gantry, sound: REGION_SOUND.gantry,
  names: { NOTICES: REGION_NOTICES.gantry, centreNames: ['The {block} Breakfast', 'Five Thirty, {block}', 'The {street} Canteen', "{first}'s Lunch Counter"] },
  mix: {
    rooms: [CLINIC, OFFICE, ['laundry', 'LAUNDRY', 'overalls by the kilo'], ['choir', 'CHOIR ROOM', 'Tuesday, after the shift'], RETURN],
    xl: [['rigshop', 4], ['workshops', 2], ['school', 2], ['baths', 1.5]],
    l: [['studio', 4], ['lanternroom', 0.6]],
    trades: ['shades', 'lamps', 'mender', 'chairs', 'crocks', 'baker', 'noodles', 'tea', 'laundry'],
    court: [['leanjets', 4], ['games', 3], ['tables', 3]],
    centre: 'breakfast', xlChance: 0.7,
  },
  plan: { courtHalf: [20, 22, 24], courtBack: [14, 18], decks: [2, 4] },
};

export const EVENS_Q = {
  id: 'evens', name: 'the Evens', blurb: 'against the fair, politely and in writing: mist and even green, courts at the full light, beds of chard',
  share: { low: 0, middle: 22, high: 22 }, map: '#6f9a4e',
  quarters: ['Evenholme', 'Level Light', 'The Tenth Back', 'Ten Thousand', 'Plain Green', 'Every Court', 'Overcast', 'Leafmount', 'Greenhurst', 'Chard Ness', 'Kale Wold',
    'Vine Holt', 'Spread Thin', 'All Alike', 'Same Lamp', 'Fair Measure', 'Forty-One', 'Next Year', 'Count Again', 'Lit Through', 'Level Pool'],
  tags: ['evenlight', 'gardeners'],
  look: EVENS, people: PEOPLE_BY_REGION.evens, sound: REGION_SOUND.evens,
  names: { NOTICES: REGION_NOTICES.evens, centreNames: ['The {block} Bright Hall', 'Ten Thousand, {block}', 'The {avenue} Bright Hall', 'The Even Table, {block}'] },
  mix: {
    rooms: [CLINIC, OFFICE, ['notes', 'NOTE ROOM', 'the yearly notes come in here'], ['letters', 'LETTER ROOM', 'read aloud, once'], RETURN],
    xl: [['school', 3], ['reading', 2.5], ['baths', 2], ['garden', 2]],
    l: [['keptroom', 4], ['square', 2]],
    trades: ['greens', 'greens', 'herbs', 'baker', 'books', 'mender', 'tea', 'tailor', 'laundry'],
    court: [['brightbed', 5], ['garden', 2], ['tables', 1]],
    centre: 'brighthall', xlChance: 0.55,
  },
  plan: { courtHalf: [24, 26, 28], courtBack: [18, 22], decks: [4, 6] },
};

export const WEEKDAY_Q = {
  id: 'weekday', name: 'the Weekday quarters', blurb: 'plainly ordinary: mist and hairleaf, washing on the terraces, a fair is for birthdays',
  share: { low: 26, middle: 34, high: 18 }, map: '#8e9b8a',
  quarters: ['Glintholt', 'Washday', 'Plain Ring', 'Opalcombe', 'Beryl Brook', 'Lapis Haven', 'Azure Moor', 'Cobaltport', 'Smalt End', 'Facet Green', 'Sheenhurst',
    'Lustre Pool', 'Beadwold', 'Tuesday Arch', 'Laundry Tor', 'School Round', 'Homework Holt', 'Choir Practice', 'Nothing On', 'Pegged Out', 'Supper Crest'],
  tags: ['ordinary', 'families'],
  look: WEEKDAY, people: PEOPLE_BY_REGION.weekday, sound: REGION_SOUND.weekday,
  names: { NOTICES: REGION_NOTICES.weekday },
  mix: {
    rooms: [CLINIC, ['nursery', 'NURSERY', 'coat pegs for everyone, at last'], LAUNDRY, ['choir', 'CHOIR ROOM', 'Tuesday 19:30 · not very good'], OFFICE, RETURN],
    xl: [['school', 4], ['baths', 2.5], ['playhall', 2.5], ['fairhall', 0.8], ['culturehouse', 0.4]],
    l: [['keptroom', 4], ['naming', 1.5], ['cradle', 1.5], ['lanternroom', 0.3], ['recipedesk', 0.8]],     // the recipe desk in about one block in ten (special.recipedesk)
    trades: ['baker', 'greens', 'larder', 'noodles', 'tea', 'mender', 'tailor', 'toys', 'second', 'laundry', 'lightstall', 'phials'],
    court: [['fountain', 3], ['garden', 3], ['games', 3], ['tables', 3], ['leanjets', 2]],
    centre: 'tasting', xlChance: 0.55,
  },
  plan: { courtHalf: [20, 24, 28], courtBack: [14, 20], decks: [2, 6] },
};

export const EARLY_Q = {
  id: 'early', name: 'the Early quarters', blurb: 'the other side of the day: shade lilac and felt, lamps down at eight, breakfast at half past four',
  share: { low: 14, middle: 12, high: 4 }, map: '#9a93ad',
  quarters: ['Fourthirty', 'Halfpast Four', 'Felt Ceiling', 'Lamp-Down', 'Shutterhurst', 'Quiet by Ten', 'Before Lamps', 'Early Pool', 'Grey Hour', 'First Pot', 'Keel Shift',
    'Lights Out', 'Sleep Through', 'Blindcombe', 'Softdoor', 'Dim Crest', 'Pillow Ness', 'Yawnmount', "Ten O'Clock", 'Up Before', 'Still Abed'],
  tags: ['firstshift', 'quiet'],
  // Lamp-down (section 3): street lamps to a third at 20:00 by vote; up again at 04:00 for the first shift
  lamps: [{ from: 20, to: 23, level: 0.33 }, { from: 4, to: 6.5, level: 1 }],
  look: EARLY, people: PEOPLE_BY_REGION.early, sound: REGION_SOUND.early,
  names: { NOTICES: REGION_NOTICES.early, centreNames: ['The {block} Breakfast', 'First Pot, {block}', 'Half Past Four, {block}', 'The {avenue} Breakfast'] },
  mix: {
    rooms: [CLINIC, ['nursery', 'NURSERY', 'from 04:45 · bring them asleep'], OFFICE, ['notes', 'NOTE ROOM', 'quiet please after 20:00'], RETURN],
    xl: [['school', 3], ['baths', 2], ['reading', 2]],
    l: [['keptroom', 4], ['dimwood', 2], ['stillroom', 2]],
    trades: ['baker', 'tea', 'noodles', 'felt', 'laundry', 'larder', 'mender', 'phials'],
    court: [['garden', 2], ['tables', 1]],
    centre: 'breakfast', xlChance: 0.45,
  },
  plan: { courtHalf: [20, 22], courtBack: [14, 18], decks: [2, 4] },
};

export const LEASE_Q = {
  id: 'lease', name: 'the Lease quarters', blurb: 'the High decks on ten-year leases: pale and bud pink, carpet, elders fond of the fountains',
  share: { low: 0, middle: 4, high: 50 }, map: '#b9708f',
  quarters: ['Lease End', 'Renewal', 'Tenure Holt', 'Highbid', 'Sealed Slip', 'Reserve Crest', 'Lastbid', 'Hammer Wold', 'Standing Seat', 'Front Row', 'Rail Seat',
    'Terrace Haven', 'Fountain Crest', 'Jet Ness', 'Basin Pool', 'Eleven Up', 'Blue Seat', 'Overhead', 'Near the Floor', 'Top Landing', 'Quiet Lease', 'Paid Back'],
  tags: ['leaseholders', 'elders'],
  look: LEASE, people: PEOPLE_BY_REGION.lease, sound: REGION_SOUND.lease,
  names: { NOTICES: REGION_NOTICES.lease, centreNames: ['The {block} Tea Hall', 'Tea and the Arrival, {block}', 'The {avenue} Tea Hall'] },
  mix: {
    rooms: [CLINIC, ['tea', 'TEA DANCE', 'Thursday · at 0.55 g a lift is easy'], ['notes', 'NOTE ROOM', 'the yearly notes come in here'], ['letters', 'LETTER ROOM', 'read aloud, at length'], RETURN],
    xl: [['dancehall', 3], ['baths', 2], ['reading', 2]],
    l: [['keptroom', 5], ['lamprow', 2], ['stillroom', 1.5]],
    trades: ['tea', 'tea', 'books', 'herbs', 'greens', 'mender', 'tailor', 'phials', 'shades'],
    court: [['garden', 3], ['tables', 2], ['leanjets', 2]],
    centre: 'tasting', xlChance: 0.6,
  },
  plan: { courtHalf: [22, 26, 28], courtBack: [16, 22], decks: [4, 6] },
};

export const REGIONS = [LANTERN_Q, ARRIVALS_Q, GANTRY_Q, EVENS_Q, WEEKDAY_Q, EARLY_Q, LEASE_Q];
