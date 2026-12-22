// Carillon's sound (content/drums/carillon.md, section 2 "Sound"): the drum's music and its Hollow, and each region's
// streets. Data only: fields as in src/drums/README.md, "Sound". Day names are the clock's (profile.js): the visit
// runs Wednesday, Thursday, Friday, Saturday.

// The Belfry's twelve, treble first, in F major (bells are metal: they keep their pitch in heliox).
const TWELVE = [72, 70, 69, 67, 65, 64, 62, 60, 58, 57, 55, 53];
// A practice tower's six, half-muffled with felt on the clappers.
const SIX = [69, 67, 65, 64, 62, 60];
// The Thursday peal: rounds and changes, slow (a row of twelve takes 3.12 s at the Belfry), 19:00 to 22:00.
const thursday = (level, lp) => Object.assign({ kind: 'bells', notes: TWELVE, pattern: 'changes', row: 3.12, touch: 0, level, hours: [19, 22], days: ['Thursday'] }, lp ? { lp } : {});

export const SOUND = {
  bright: 0.15,                                     // heliox voices, bright and thin-edged
  voice: { range: 1.1 },
  music: {
    tonic: 'F', mode: 'ionian', tempo: 0.92,
    mix: { choir: 1.6, bell: 1.4, drum: 0.45, flute: 0.85, pluck: 0.8 },
    timbre: { flute: 'soft' },
    // Sing It Back, the naming round: "Here is your name. / Here it is again. / Hold it, and sing it back."
    theme: [[65, 1], [69, 1], [72, 2], [70, 1], [69, 1], [67, 2], [69, 1], [72, 1], [77, 2], [76, 1], [74, 1], [72, 2],
      [74, 1], [72, 1], [70, 1], [69, 1], [67, 2], [72, 2], [69, 1], [67, 1], [65, 1], [64, 1], [65, 4]],
    themeChords: ['Dm', 'Am', 'Dm', 'Am', 'G', 'Am', 'Am', 'Dm'],      // as degrees of D Dorian: F, C, F, C, Bb, C, C, F
  },
  beds: {
    // after five the small choirs are out on the Reach terraces and the booked choir lawns light their rings
    'hollow-dusk': { add: [{ kind: 'music', cue: 'choir', level: 0.55, duty: 0.6, lp: 2200 }] },
    'hollow-night': { add: [{ kind: 'music', cue: 'choir', level: 0.3, duty: 0.4, lp: 1500, hours: [19, 23] }] },
  },
};

export const REGION_SOUND = {
  // The famous thing in full: a rehearsal through a wall, a pitch pipe, sheets and chalk, a practice tower some
  // evenings, and on Thursdays from seven to ten the bells, rounds and changes, slow.
  peal: {
    add: [
      { kind: 'music', cue: 'choir', level: 0.45, lp: 700, duty: 0.6 },
      thursday(1.6),
      { kind: 'bells', notes: SIX, pattern: 'changes', row: 1.9, touch: 36, rest: 70, level: 0.45, lp: 1100, hours: [18, 21.5] },
      { kind: 'bells', notes: [77], pattern: 'random', every: 90, level: 0.35, hours: [9, 20] },
      { kind: 'sfx', names: ['flute-note'], every: 50, gain: 0.35, near: 8, far: 30, hours: [17, 22] },
      { kind: 'sfx', names: ['paper', 'chalk', 'lid-down'], perSecond: 0.12, near: 6, far: 25 },
    ],
    beds: { court: { add: [{ kind: 'music', cue: 'choir', level: 0.7, duty: 0.6, hours: [18.5, 19.5] }] } },
    at: [{ hours: [19, 22], days: ['Thursday'], crowd: 1.1, beds: { court: { add: [{ kind: 'music', cue: 'choir', level: 0.6, duty: 0.5, lp: 1800 }] } } }],
  },
  // Dry, close, felt: a kettle three doors off and, very far away, a choir. The day sleepers are in from eight till
  // four, and after ten the street is all but empty.
  felt: {
    crowd: 0.45, bright: -0.35, level: 0.85, tunes: 0.4,
    reverb: 'felt', surface: { tile: 'felt', stone: 'felt', wood: 'felt' },
    voice: { talk: 0.6, range: 0.8 },
    add: [
      { kind: 'music', cue: 'choir', level: 0.15, lp: 380, duty: 0.4 },
      { kind: 'sfx', names: ['pour', 'cup', 'lid-down'], every: 22, gain: 0.5, near: 10, far: 26 },
      thursday(0.35, 480),
    ],
    beds: { hall: { crowd: 0.5 }, court: { crowd: 0.6 } },
    at: [
      { hours: [8, 16], crowd: 0.3 },
      { hours: [22, 7], crowd: 0.12, level: 0.7, beds: { arcade: 'quiet' } },
    ],
  },
  // Chairs, cups, laughter, the soft clap of a sign made hard, and no music cue. Most talk is signed, so few voices;
  // the Thursday bells come up through the floor, felt more than heard.
  hands: {
    own: true, tunes: 0, talk: 0.4, crockery: 1.3, bright: 0.2,
    voice: { talk: 0.12, range: 1.3 },
    add: [
      { kind: 'sfx', names: ['laugh', 'cup', 'clunk', 'plate'], perSecond: 0.25, near: 4, far: 22 },
      { kind: 'sfx', names: ['drum-tap'], perSecond: 0.15, gain: 0.25, near: 3, far: 14, lp: 900 },
      { kind: 'chalk', level: 0.6 },
      { kind: 'sfx', names: ['lamp-click'], every: 30, gain: 0.6, near: 5, far: 20 },
      thursday(1.0, 180),
    ],
    beds: { hall: { talk: 0.35, crockery: 1.4 } },
  },
  // Children, the laundries humming, the lending counter's stamp, the band in the court at the weekend, and a block
  // choir of an evening coming through a wall slightly flat.
  lending: {
    crowd: 1.15, kids: 1.6, bright: 0.1,
    add: [
      { kind: 'music', cue: 'choir', level: 0.3, lp: 900, duty: 0.5, pitch: 0.985, hours: [19.5, 21.5] },
      { kind: 'sfx', names: ['paper', 'lid-up', 'lid-down', 'ball-bounce'], perSecond: 0.2, near: 5, far: 28 },
      { kind: 'sfx', names: ['knock'], every: 25, gain: 0.45, near: 6, far: 24 },
      { kind: 'machine', machine: 'fan', level: 0.25, lp: 400 },
      { kind: 'music', cue: 'court-evening', level: 0.7, duty: 0.7, days: ['Saturday'], hours: [17, 22] },
      thursday(0.25, 700),
    ],
    at: [{ hours: [23, 7], kids: 0.1, crowd: 0.5 }],
  },
  // The station's bed near the rings, cabs, a busker's long flute, hatch shutters at shift change; awake all night,
  // and on Saturday at a quarter past three the Long Answer coming in at the broth hatch.
  ringside: {
    crowd: 0.95, hum: 1.4, events: 1.3, bright: 0.05,
    reverb: { felt: 'room', ring: 'station' }, surface: { stone: 'metal' },
    beds: { arcade: { as: 'station', level: 0.75 }, court: { crockery: 1.2 } },
    add: [
      { kind: 'music', cue: 'busker', level: 0.6, duty: 0.5, lp: 2600 },
      { kind: 'sfx', names: ['cab-go', 'cab-stop', 'hatch'], perSecond: 0.08, near: 10, far: 40 },
      { kind: 'sfx', names: ['shutter', 'hatch'], perSecond: 0.5, near: 8, far: 30, hours: [5.9, 6.25] },
      { kind: 'sfx', names: ['shutter', 'hatch'], perSecond: 0.5, near: 8, far: 30, hours: [13.9, 14.25] },
      { kind: 'sfx', names: ['shutter', 'hatch'], perSecond: 0.5, near: 8, far: 30, hours: [21.9, 22.25] },
      { kind: 'steps', surface: 'metal', level: 0.7 },
    ],
    at: [
      { hours: [0, 6], crowd: 0.7 },
      { hours: [3.25, 4.5], days: ['Saturday'], add: [{ kind: 'music', cue: 'choir', level: 0.4, lp: 1400, duty: 0.9 }] },
    ],
  },
  // Quiet, cups, and in the afternoon an elders' choir singing slowly and well; the Thursday bells from far below.
  listening: {
    crowd: 0.5, crockery: 1.3, kids: 0.3, bright: -0.1, level: 0.9,
    voice: { pitch: 0.96, range: 0.85 },
    beds: { arcade: { as: 'quiet', crockery: 1.4 } },
    add: [
      { kind: 'music', cue: 'choir', level: 0.55, lp: 2400, duty: 0.7, hours: [14, 17.5] },
      { kind: 'sfx', names: ['cup', 'lid-down', 'book'], perSecond: 0.1, near: 5, far: 22 },
      thursday(0.4, 650),
    ],
  },
};
