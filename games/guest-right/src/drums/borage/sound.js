// Borage's sound (content/drums/borage.md, section 2): water and paper. A court jet splashing, bid slips going into a slot,
// lids, cups, footsteps on terrazzo, voices bright in heliox; on fair nights, from a court or two away, a fair organ and
// the clack of the shies. Fields as in src/drums/README.md "Sound".

// the fair nights: Fridays and Saturdays from 18:00 to 01:00 (and every night at Lanternfold, which is a landmark's own)
const FAIR = { days: ['Friday', 'Saturday'], hours: [18, 1] };

export const SOUND = {
  crowd: 0.95, bright: 0.15,
  voice: { talk: 0.8, pitch: 1.02, range: 1.05 },
  surface: { wood: 'stone' },
  // the fair organ's waltz is the one tune everybody in Borage could hum: G major, a little quick, the flute as a reed
  music: { tonic: 'G', mode: 'ionian', tempo: [1.0, 1.1], mix: { flute: 1.2, bell: 1.1, drum: 0.7, choir: 0.8 }, timbre: { flute: 'reed', pad: 'soft' }, wander: true,
    theme: [[67, 1], [71, 1], [74, 2], [72, 1], [71, 1], [69, 2], [67, 1], [69, 1], [71, 1], [72, 1], [74, 3], [null, 1],
      [76, 1], [74, 1], [72, 1], [71, 1], [69, 2], [71, 1], [69, 1], [67, 1], [66, 1], [64, 1], [66, 1], [67, 4]],
    themeChords: ['Dm', 'Am', 'Dm', 'Am', 'G', 'Am', 'G', 'Dm'] },
  layers: {
    jets: { kind: 'water', water: 'fountain', level: 0.35 },
    slips: { kind: 'sfx', names: ['shutter', 'paper'], every: 7, near: 5, far: 22, gain: 0.5 },
    organ: { kind: 'music', cue: 'court-evening', level: 0.4, lp: 1400, duty: 0.7 },
    shies: { kind: 'sfx', names: ['drum-tap', 'ball-bounce', 'ball-throw', 'laugh'], perSecond: 0.18, near: 12, far: 45 },
  },
  add: ['jets', 'slips', { kind: 'sfx', names: ['lid-down', 'cup'], every: 8, near: 5, far: 20 }],
  beds: {
    // the Hollow: fountains on every square, and the far bank's six canals
    'hollow-day': { water: 1.8, add: [{ kind: 'water', water: 'fountain', level: 0.8 }, { kind: 'water', water: 'lap', level: 0.4 }, { kind: 'sfx', names: ['splash', 'laugh'], perSecond: 0.1, near: 15, far: 60 }] },
    'hollow-dusk': { water: 1.6, add: [{ kind: 'water', water: 'fountain', level: 0.7 }, { kind: 'music', cue: 'reel', level: 0.25, lp: 1600, duty: 0.6 }] },
    'hollow-night': { water: 1.2, crowd: 0.3, add: [{ kind: 'water', water: 'lap', level: 0.35 }] },
    station: { crowd: 1.1, add: [{ kind: 'sfx', names: ['shutter'], every: 3, near: 8, far: 30, gain: 0.6 }] },
  },
};

export const REGION_SOUND = {
  // proud: it is the fair. On fair nights the organ and the shies carry a court or two.
  lantern: {
    crowd: 1.15, kids: 1.3, bright: 0.25,
    at: [Object.assign({}, FAIR, { crowd: 1.4, add: ['organ', 'shies', { kind: 'sfx', names: ['applause', 'cheer'], perSecond: 0.05, near: 15, far: 50 }], beds: { court: { as: 'feast' } } })],
  },
  // busy: tile and steam, lids and pours, two arrivals a day
  arrivals: {
    crowd: 1.1, crockery: 1.6, steps: 1.2, reverb: { room: 'tile', felt: 'tile' }, surface: 'tile',
    add: [{ kind: 'sfx', names: ['lid-up', 'lid-down', 'pour', 'ladle'], perSecond: 0.25, near: 4, far: 18 }],
    beds: { hall: { crockery: 1.8 } },
  },
  // makers: chains settling, scissors on lantern cloth, a test jet into its trough, the lamps' hum
  gantry: {
    crowd: 0.8, hum: 1.4, tunes: 0.4, bright: 0.1, reverb: { ring: 'hall', felt: 'hall' }, surface: { stone: 'metal', '*': 'metal' },
    add: [{ kind: 'sfx', names: ['scissors', 'brush', 'pluck', 'clunk'], perSecond: 0.2, near: 5, far: 25 }, { kind: 'sfx', names: ['splash'], every: 9, near: 6, far: 20 }],
    beds: { shop: { crowd: 1.3 } },
  },
  // quiet and green: leaves brushed, cans poured, chalk on the slate; loud once a day, at the six o'clock water
  evens: {
    crowd: 0.7, tunes: 0, kids: 0.8,
    add: [{ kind: 'sfx', names: ['brush', 'pour', 'chalk'], every: 6, near: 5, far: 20 }],
    at: [{ hours: [18, 19], crowd: 1.3, talk: 1.4 }],
  },
  // ordinary: children, washing, the choir that is not very good
  weekday: {
    crowd: 1.0, kids: 1.25,
    at: [{ hours: [19.5, 21], add: [{ kind: 'music', cue: 'choir', level: 0.4, lp: 1600, duty: 0.6 }] }],
  },
  // the other side of the day: felt on the ceilings, quiet after eight, and Lanternfold's organ faint from 21:40
  early: {
    reverb: 'felt', surface: 'felt', tunes: 0.3, crowd: 0.8,
    at: [
      { hours: [20, 4], crowd: 0.1, kids: 0, beds: { arcade: 'quiet', court: 'flat' }, add: [{ kind: 'music', cue: 'court-evening', level: 0.12, lp: 500, duty: 0.8, hours: [21.6, 1] }] },
      { hours: [4, 7], crowd: 0.9, add: [{ kind: 'sfx', names: ['cup', 'lid-down', 'pour'], every: 5, near: 4, far: 16 }] },
    ],
    voice: { talk: 0.5, range: 0.85 },
  },
  // elders and tea: cups, a slow lift, talk all afternoon
  lease: {
    crowd: 0.8, talk: 1.15, crockery: 1.3, kids: 0.4, surface: 'carpet',
    beds: { court: { as: 'terrace' } },
    voice: { talk: 0.9, pitch: 0.97, range: 1.0 },
  },
};
