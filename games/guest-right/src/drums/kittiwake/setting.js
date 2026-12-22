// Kittiwake's station, Hollow, people and sound (src/drums/README.md: "The station", "The Hollow", "People", "Sound").
// From content/drums/kittiwake.md, sections 2, 7 and 8.

// ---- Station Ring Two (section 8). The kit's gallery plan: berths behind glass on one side, galleries of cab doors
// round the other three. A later builder may dress it by hand (station: { own: true } and a station.js).
export const STATION = {
  plan: 'gallery', decks: 2,
  name: 'Station Ring Two', sub: 'the glide platform, the Ledger and the Turn Board, the guest desk',
  pal: { main: '#1e2328', dark: '#14181c', wall: '#d6dde6', dado: '#5e6b78', vault: '#fbfdff', brass: '#9aa6b2', yellow: '#e3b52e',
    floor: '#c9cfd6', border: '#1e2328', edge: '#e3b52e', wood: '#c9b896', col: '#2b3138', gallery: '#5e6b78', sky: '#eef4ff',
    letters: '#1e2328', desk: '#5e6b78', glowSky: '#e6f0ff', glowGround: '#9aa6b2' },
  walls: { mat: 'plaster', tint: '#d6dde6', dado: { h: 1.1, mat: 'panel', tint: '#5e6b78' } },
  floor: { mat: 'hex', tint: '#c9cfd6', edge: '#e3b52e', border: '#1e2328' },
  lamp: { K: 4300, power: 1.0, kind: 'panel' },
  glow: 1.05,
  plants: ['fern', 'fine'],
  sign: { text: 'Kittiwake · Station Ring Two', sub: 'Glide platforms · the Ledger and the Turn Board · cabs' },
  notices: [
    { kind: 'board', title: 'KITTIWAKE · THE LEDGER', lines: ['SHARES 200,000,000', 'PEOPLE 195,206,113', 'MARGIN 4,793,887',
      'PLACES 90,000,000 · HELD BY THE DRUM 2,159,000', 'SINCE BOOKING DAY · BORN 1,301,226 · DIED 1,298,904', 'GUESTS TONIGHT 431,206'] },
    { kind: 'board', title: 'THE TURN BOARD', lines: ['TURNS SINCE BOOKING DAY 905,114,207', 'IN THE HALLS NOW 58,312',
      'CROSSWISE HOURS BOOKED TODAY 10,212 OF 10,450', 'SPINDLE BAND 17:35 · CORE 17:57 · NET IN BY 06:50',
      'CLASS NIGHTS · FOR 9,612,330 · AGAINST 8,544,019', 'LOW DECKS LEAGUE FINAL · SUNDAY 15:00 · DECK 58'] },
    { kind: 'board', title: 'The names', lines: ['BORN KOFO HOLMGREN · FOR KOFO HOLMGREN, 117', 'BORN ZINNIA ADJEI · FOR SIBU ADJEI, 109'] },
    { kind: 'notice', text: 'Aim wide.' },
    { kind: 'board', title: 'Platform', lines: ['Behind the yellow line', 'Doors close on the bell', 'Shoes on. Everything here is hired against them'] },
  ],
  board: {
    title: 'Glide departures', from: 'from Kittiwake', lines: ['Gull Row, both ways', 'A car every few seconds', 'Lids on in the car'],
    palette: { ground: '#1e2328', ink: '#fbfdff', dim: '#5e6b78', accent: '#e3b52e', here: '#e8563a', frame: '#5e6b78' },
    read: ['The departures board, white on wingtip grey. Every drum along the rows, and the next car to each on the turn.'],
  },
  capsule: { body: '#d6dde6', band: '#1d6fa5', number: 'CAR 4412' },
  berths: { screen: 'glass', pal: { main: '#1e2328', dark: '#14181c', brass: '#9aa6b2', yellow: '#e3b52e' } },
  desk: {
    name: 'The guest desk', sign: 'GUEST-RIGHT · THREE NIGHTS', signSub: 'ask · the carry board',
    lines: [
      'A slate over the desk: GUEST-RIGHT · THREE NIGHTS · ASK.',
      'A card on the counter: "Morning. Are those your only shoes? Good. Look after them. Everything here is hired against your shoes."',
      '"Guest-right is three nights in a Margin flat, the Mill table, your block\'s bench, and the halls by booking, like anyone."',
      'Beside the desk, the carry board: notes from residents with things that want carrying by a guest going that way.',
    ],
  },
  counter: {
    name: 'The ring counter', sign: 'RING COUNTER', signSub: 'Today: a strip of jay bar',
    lines: [
      'A hatch in the platform wall, chalked "Today: a strip of jay bar." A bulb of broth, light and salty, and a sticky rice ball, free.',
      'Round the bulb\'s neck, a strip of lining. "Lid on. The strip\'s yours. People tie them on their bags. You\'ll see."',
    ],
  },
  lobby: { name: 'The cab lobby', lines: ['Cabs to any block of Kittiwake. Hold your bulb level; the cab leans on the bends.'] },
  stop: { sub: 'the glide platform · the Ledger · the Turn Board' },
};

// ---- The Hollow: in hollow.js (section 7); profile.js imports it from there.

// ---- People (section 2, Dress): coats grey outside and lined in one or two bird colours, cuffs turned back to show it.
export const PEOPLE = {
  tops: ['#5e6b78', '#5e6b78', '#b9c2cc', '#b9c2cc', '#2b3138', '#eef0ee', '#6a7480', '#8f99a4', '#d6dde6', '#1d6fa5', '#e3b52e', '#c65a32', '#6f8f3a', '#b49283'],
  linings: ['#1d6fa5', '#e3b52e', '#c65a32', '#b49283', '#6f8f3a', '#c47a8a', '#3f6fc0', '#e8e2d0', '#e8563a'],
  bottoms: ['#2b3138', '#3a4048', '#5e6b78', '#1e2328', '#4a525c', '#b9c2cc', '#2e3036'],
  shoes: ['#1e2328', '#2b3138', '#3a2a20', '#5e6b78', '#c65a32', '#1d6fa5', '#e3b52e', '#4a3b2e'],
  aprons: ['#b9c2cc', '#c2c9d0', '#e8e2d0', '#5e6b78'],
  bags: ['#5e6b78', '#2b3138', '#c9b896', '#b49283', '#1d6fa5'],
  hats: ['#5e6b78', '#2b3138', '#1d6fa5', '#e3b52e', '#b9c2cc'],
  patches: ['#1d6fa5', '#e3b52e', '#c65a32', '#6f8f3a', '#c47a8a', '#3f6fc0'],
  hairDyed: ['#1d6fa5', '#e3b52e', '#c65a32', '#c47a8a'],
  kerchief: 0.14, satchel: 0.18, apron: 0.08, shawl: 0.08, shawlElder: 0.35, sash: 0.18, patch: 0.36, dyed: 0.06, plainBottom: 0.86,
  garment: { short: 0.42, long: 0.3, skirt: 0.14, none: 0.14 },
};

// ---- Sound (section 2): bright, thin-edged voices in heliox, shoes on ash planks, bulb lids clicking; a heliox flute
// in the loft courts, the Long Shed's choir, a small band at the benches on Friday nights. Regions add their own.
export const SOUND = {
  bright: 0.2,
  voice: { pitch: 1.04, range: 1.1 },
  music: { tonic: 'F', mode: 'lydian', tempo: [1.0, 1.08], mix: { flute: 1.35, drum: 0.7, bell: 0.6, choir: 0.9 }, timbre: { flute: 'flute' } },
  add: [{ kind: 'sfx', names: ['lid-up', 'lid-down'], perSecond: 0.05, near: 4, far: 18 }],
  at: [{ days: ['Friday'], hours: [19, 22.5], tunes: 1.5 }],
  beds: {
    'hollow-day': { kids: 1.4, add: [{ kind: 'sfx', names: ['laugh', 'land', 'applause'], perSecond: 0.03, near: 30, far: 90 }] },
    station: { add: [{ kind: 'sfx', names: ['lid-up', 'lid-down', 'chime'], perSecond: 0.08, near: 6, far: 30 }] },
  },
};
