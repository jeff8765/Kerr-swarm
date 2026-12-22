// Carillon's station ring and Hollow, as data for the station kit and the land (src/drums/README.md, "The station" and
// "The Hollow"; content/drums/carillon.md, sections 7 and 8). A later builder may replace either with a hand-dressed one.

// Station Ring Two, the Keel, decks 1 to 4: a platform round the drum, glide cars in berths behind glass, galleries
// of cab doors, a ring counter, a guest desk under a felt canopy, and the Ledger.
export const STATION = {
  plan: 'gallery', decks: 2, length: 70, width: 22,
  pal: { main: '#50627a', dark: '#2f3b68', wall: '#e8dfcb', dado: '#6e5a48', brass: '#b07a3e', yellow: '#e0ac6c', floor: '#c8c0ae', border: '#6e5a48',
    edge: '#e2ce6d', wood: '#6e5a48', gallery: '#4a2b4e', letters: '#e0ac6c', desk: '#7a5534' },
  walls: { mat: 'plaster', tint: '#e8dfcb', dado: { h: 1.2, mat: 'stone', tint: '#6e5a48' } },
  floor: { mat: 'terrazzo', tint: '#cfc6b4', edge: '#e2ce6d', border: '#6e5a48' },
  ceiling: { mat: 'felt', tint: '#bcb2a1' },
  lamp: { K: 3100, power: 1, kind: 'globe', tint: '#b07a3e' },
  plants: ['fern', 'fine'],
  sign: { text: 'Carillon · Station Ring Two', sub: 'Bell Row · the Ledger · the guest desk' },
  capsule: { body: '#7a5534', band: '#e8dfcb', number: 'BELL ROW 4' },
  berths: { screen: 'glass', dest: ['TO THE NEXT DRUM ALONG', 'BELL ROW · OUTBOUND', 'ARRIVING', 'BELL ROW · INBOUND', 'THE 07:40 · PLATFORM SIX'] },
  board: {
    title: 'Glide departures', from: 'from Carillon, Station Ring Two',
    lines: ['Bell Row, both ways, every few seconds', 'Commuters: the 07:40 goes from platform six this week', 'The trains run till one'],
    read: ['The departures are chalked beside the Ledger in bronze letters. Nobody calls the cars; a bell rings once as each one goes.'],
  },
  desk: {
    name: 'The guest desk', sign: 'GUEST DESK', signSub: 'keys · Hollow tickets · ear plugs', prompt: 'Talk to the clerk',
    lines: [
      'Welcome to Carillon. Three nights in a Margin flat, a seat at any hall, and a Hollow ticket with your key.',
      'The ticket is a lottery. Most draw an hour on the lawns. This one has drawn a guest seat at the Window, first round on Friday. That happens about once a month at this desk. Go.',
      'You will be asked what part you sing. "None" is an answer. So is "I carry the soup".',
      'Ear plugs. Everybody gets them. You will see why on Thursday.',
      'Straight up. Treacleloft, decks 16 to 21. The lending hall serves at one. Tell the cook I sent you; she will feed you anyway.',
    ],
  },
  counter: {
    name: 'The ring counter', sign: 'RING COUNTER', signSub: 'pepper broth · a rice ball · a lozenge',
    lines: [
      'The hatch is chalked: "Pepper broth · a rice ball · a lozenge for the throat, whether or not you sing".',
      'A cup of Mill broth, rich and peppery, the choirs’ favourite before a long piece; a sticky rice ball; a ginger lozenge in a twist of paper.',
      'The counter hand: "Drink it here. Glide cars don’t take hot soup."',
    ],
  },
  notices: [
    { kind: 'board', title: 'CARILLON · THE LEDGER · STATION RING FOUR', lines: ['Shares 200,000,000', 'People 195,201,640', 'Margin 4,798,360', 'Places 90,000,000 · held by the drum 2,162,000',
      'Born since Booking Day 1,176,300', 'Died since Booking Day 1,174,100', 'Guests tonight 388,240'] },
    { kind: 'chalk', title: 'SELKIE · SENT AND ANSWERED', lines: ['Last Friday · sent 19:30 · answer began Saturday 03:04', 'This Friday · sent 19:30 · answer due Saturday 03:17',
      'Selkie is about 28 AU away and going.', 'The gap grows by 13 minutes a week.', 'Pieces sent since the Passing began: 72 · Answers: 72'] },
    { kind: 'plate', text: 'Here hung the Count', sub: 'for two years and eleven months, about five hundred and twenty years ago. Taken down by vote. We kept the gap.' },
    { kind: 'notice', title: 'Guest desk', lines: ['We have ear plugs, maps, Hollow tickets', 'and one left glove.', 'Nobody knows whose.'] },
    { kind: 'notice', title: 'Commuters', lines: ['The 07:40 to the next drum along', 'goes from platform six this week.'] },
  ],
  lobby: { name: 'The cab galleries', lines: ['Three galleries of cab doors, felt round every one. A cab from any of them goes anywhere in the drum.'] },
  stop: { sub: 'the glide platform, the Ledger, the guest desk' },
};

// The Hollow (section 7): a great choir bowl from which the Reach runs down to Coda Lake, the Little Bowl across the
// lake, lawns set with choir lawns, the Long Orchard overhead, Lento Wood at the front and Sally Wood at the back.
// x is metres spinward from the great bowl's meridian, z along the axis from the front wall.
const reach = [[60, 1640], [220, 1800], [300, 2000], [420, 2150], [520, 2250]];
const wander = [[-1500, 900], [-1250, 1500], [-1600, 2100], [-1300, 2500], [-1200, 2900]];
const legs = (pts, o) => pts.slice(1).map((p, k) => Object.assign({ kind: 'canal', from: pts[k], to: p }, o));
// a scatter of choir lawns ringed with knee-high lamps, on the loose grid of about 600 m round by 400 m along
const lawns = [[-1200, 1250], [-600, 1050], [600, 1250], [-600, 2050], [1200, 1650], [-1800, 1650], [1800, 2450], [-2400, 2450], [2400, 1250], [-2400, 850], [1200, 2850], [0, 2850]];

export const HOLLOW = {
  seed: 31, relief: 0.9, base: 'lawn',
  kinds: {
    lawn: { tree: 0.02, clump: [0.66, 0.55], trees: [['lime', 0.6], ['park', 0.4]] },
    wood: { tree: [0.55, 0.3], trees: [['lime', 0.45], ['park', 0.35], ['birch', 0.2]], canopy: [0.035, 0.07, 0.03] },
    sallywood: { like: 'wood', tint: [176, 196, 140], trees: [['willow', 0.65], ['alder', 0.35]], canopy: [0.05, 0.08, 0.035] },
    orchard: { trees: [['apple', 1]], rows: true },
    garden: { steps: 1.2 },
  },
  trees: {
    lime: { like: 'park', crown: '#8fae58', far: '#7f9e4c' },
    willow: { like: 'birch', crown: '#a8c070', leaf: '#b4c87a', h: 1.1, w: 1.3 },
    alder: { like: 'park', crown: '#5f7d3c', h: 0.9 },
  },
  ends: [{ kind: 'wood', depth: 750, wobble: 120, at: 'front' }, { kind: 'sallywood', depth: 750, wobble: 120, at: 'back' }],
  patchwork: null,
  areas: [
    { kind: 'meadow', z: [750, 900], wobble: 40 }, { kind: 'meadow', z: [2850, 3000], wobble: 40 },
    { kind: 'lawn', x: [-400, 400], z: [400, 750], tree: 0 },                          // the Mirror's clearing in Lento Wood
    { kind: 'orchard', x: [3300, 4712], z: [900, 2800], wobble: 30 },                  // the Long Orchard, hanging overhead
    { kind: 'orchard', x: [-4712, -3900], z: [900, 2800], wobble: 30 },
    { kind: 'garden', x: [-3800, -3000], z: [1000, 2700], wobble: 20 },                // the Allotment Steps
    { kind: 'ground', x: [-900, -300], z: [2300, 2900] },                              // spinball pitches and the kite field
    { kind: 'garden', disc: [0, 1560, 140] },                                          // terraced beds round the bowl
    { kind: 'paved', disc: [0, 1560, 90], flatten: 0.6 },                              // the choir bowl and its rim walk
    { kind: 'sand', x: [300, 400], z: [2350, 2850], wobble: 25 },                      // Coda Lake's anti shore
  ],
  greens: [
    { x: 0, z: 1560, r: 88, kind: 'paved', name: 'The choir bowl', place: 'carillon-choirs', flatten: 1, margin: 0.1 },
    { x: 1180, z: 2700, r: 24, kind: 'paved', name: 'The Little Bowl', flatten: 1, margin: 0.2 },
  ],
  wall: { kind: 'paved', depth: 20 },
  paths: { step: 170, wander: 60, skip: 0.4, width: 1.8, tex: 'gravel', tint: [206, 196, 176], lamps: 0.35, edge: { w: 0.5, tint: [110, 90, 72] } },
  water: [
    ...legs(reach, { width: 26, edge: 'stone', name: 'the Reach' }),
    { kind: 'lake', x: 700, z: 2600, rx: 380, rz: 600, wobble: 0.25, edge: 'grass', name: 'Coda Lake' },
    { kind: 'pool', disc: [-2600, 1100, 60], edge: 'beach', name: 'the Three Pools' },
    { kind: 'pool', disc: [-2600, 1350, 60], edge: 'beach', name: 'the Three Pools' },
    { kind: 'pool', disc: [-2600, 1600, 60], edge: 'beach', name: 'the Three Pools' },
    ...legs(wander, { width: 12, edge: 'bank', name: 'the Wandering Water' }),
    { kind: 'mirror', rect: [-300, 460, 300, 540], corner: 6, edge: 'stone', name: 'the Mirror' },
    { kind: 'pond', x: 2800, z: 3150, r: 75, edge: 'grass', name: 'the Sallow Pond' },
  ],
  light: { kNoon: 5600, kLow: 2400, tint: '#fff4e2', glowSky: [0.95, 0.85, 0.7] },
  // "A kilometre of it": up out of the pavilion at (-680, 1410) among a clump of limes, looking spinward to the bowl
  spawn: { x: -673, z: 1412, yaw: 1.79, px: -680, pz: 1410 },
  zone: { name: 'The Hollow', sub: 'Carillon · open by ticket, seven till eleven', place: 'hollow' },
  reserve: [{ x: 0, z: 1560, r: 150, name: 'the choir bowl' }, { x: 1180, z: 2700, r: 40, name: 'the Little Bowl' }],
  pavilion: { tints: ['#7a5534', '#4a2b4e', '#50627a'], stone: '#e8dfcb', roof: '#6e5a48' },
  features: [
    { kind: 'lamps', x: 0, z: 1560, r: 92, n: 24, K: 2800 },
    { kind: 'benches', x: 0, z: 1560, r: 96, n: 12 },
    ...lawns.map(([x, z]) => ({ kind: 'lamps', x, z, r: 16, n: 10, K: 2800, power: 0.6, ground: 'green', groundR: 17 })),
  ],
};
