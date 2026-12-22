// The skate hall's own waltz (content/drums/rue.md §5 skatehall: "waltzes after four"), three in a bar, played on the
// band organ from the gallery. Sixteen bars in D: a reed tune, a plucked oom-pah-pah under it, a chime on each bar's
// first beat in the last four. Written here; nothing borrowed.
const D = [50, 57, 62], A = [45, 57, 61], G = [43, 55, 59];
const TUNE = [
  [69, 2], [66, 1], [69, 1], [74, 2], [73, 2], [71, 1], [69, 3],
  [67, 2], [64, 1], [67, 1], [73, 2], [71, 2], [69, 1], [66, 3],
  [71, 2], [67, 1], [71, 1], [76, 2], [74, 2], [69, 1], [66, 3],
  [64, 1], [66, 1], [67, 1], [69, 1], [71, 1], [73, 1], [76, 2], [73, 1], [74, 3],
];
const BARS = [D, D, A, A, A, A, D, D, G, G, D, D, A, A, A, D];
const BASS = [];
for (const c of BARS) BASS.push([c[0], 1], [c[1], 1], [c[2], 1]);
const CHIME = [];
for (let b = 0; b < 16; b++) CHIME.push(b >= 12 ? [BARS[b][2] + 12, 1] : [null, 1], [null, 2]);

export function waltz(pos) {
  return {
    bpm: 138, beatsPerBar: 3, loop: true, pos, radius: 26, vol: 0.55,
    parts: [{ voice: 'reed', notes: TUNE, vol: 1 }, { voice: 'pluck', notes: BASS, vol: 0.75 }, { voice: 'chime', notes: CHIME, vol: 0.35 }],
  };
}
