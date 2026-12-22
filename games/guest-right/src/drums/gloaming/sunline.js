// Gloaming's painted dusk on the sunline (content/drums/gloaming.md sections 2, 7 and 9): three hours of colour from
// 17:00, a different three hours every night, composed by a lamp-painter and played once. In the last forty minutes the
// line goes out from both ends toward the middle; then lamp-night. The profile's clock gives the hours (dawn 07:00 to
// 10:00, noon 10:00 to 17:00, dusk 17:00 to 20:00); this module takes the sunline's colour over during the dusk through
// the Hollow's hook (game.hollow.sunTint, as Chervil's Spindle does for Oona's dawn). Plain dawn is left plain.
//
// For later builders: DUSKS holds the four palettes, duskAt(day, minute, cut) the colour, strength and how much of the
// line has gone at a minute of a day's dusk (for a follow court's ceiling at a third, a supper hall's follow strip, the
// rehearsal drum's model at sixty times), and game.dusk is { DUSKS, at, tonight, cut }: set game.dusk.cut = 4 when the
// fresh eye has cut four minutes from Sefa's dusk (its ending then begins at minute 136).
import { clamp, lerp, smoothstep } from '../../core/util.js';

// a colour of light from a hex: linear, its strongest channel at one, with a little white left in it
function light(hex, white) {
  const n = parseInt(hex.slice(1), 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); });
  const m = Math.max(c[0], c[1], c[2]) || 1, w = white === undefined ? 0.12 : white;
  return c.map((v) => lerp(v / m, 1, w));
}
// A dusk is a list of keys [minute, colour, strength]: strength is the light against full noon (1). `ends` is the minute
// its ending begins (the line starts going out), `name` and `ends on` what the boards say.
const NOON = light('#fff6ec', 0.6);                 // the plain noon it starts from
export const DUSKS = {
  // day one: Hesk, "ends on green". Late gold deepening, a cold white with the land gone pale, the white thinning toward
  // grey-green, then forty minutes of sea-green as the line goes out (Three Nights' palette, adopted)
  hesk: { name: 'Hesk', endsOn: 'green', ends: 140, keys: [
    [0, NOON, 1], [8, light('#e8b04a'), 0.9], [60, light('#d8963a'), 0.64], [64, light('#f2fff8', 0.4), 0.62], [100, light('#f2fff8', 0.4), 0.5],
    [140, light('#b8d8c8', 0.2), 0.32], [142, light('#6fc9a8'), 0.3], [180, light('#1f5a52', 0.05), 0.06]] },
  // day two: Marrin Ude's sixty-second, "ends on gold". Honey, amber into rose-gold, then gold to the last
  ude: { name: 'Ude', endsOn: 'gold', ends: 140, keys: [
    [0, NOON, 1], [8, light('#f0c870'), 0.9], [90, light('#f0c870'), 0.56], [115, light('#e09a5a'), 0.44], [140, light('#c8706a'), 0.32],
    [146, light('#e8b04a'), 0.3], [180, light('#c8963a', 0.04), 0.06]] },
  // day three: Sefa Arunde's first, "ends on plain". Late gold, rose, lilac into blue hour, the colour draining back to
  // plain white, and the line goes out in white with no colour at all
  sefa: { name: 'Sefa', endsOn: 'plain', ends: 140, keys: [
    [0, NOON, 1], [8, light('#e8c46a'), 0.9], [40, light('#e8c46a'), 0.76], [46, light('#d48a8f'), 0.72], [70, light('#d48a8f'), 0.62],
    [76, light('#b3a3c8'), 0.56], [110, light('#2a3452', 0.18), 0.3], [140, light('#eef3f1', 0.6), 0.34], [180, light('#eef3f1', 0.6), 0.08]] },
  // any later night: Ilunga, "ends on rose" (the Scorebook notice in section 3.5)
  ilunga: { name: 'Ilunga', endsOn: 'rose', ends: 140, keys: [
    [0, NOON, 1], [8, light('#e8c46a'), 0.9], [70, light('#e8b04a'), 0.62], [76, light('#f2fff8', 0.4), 0.6], [120, light('#f2fff8', 0.4), 0.42],
    [140, light('#d48a8f'), 0.32], [180, light('#8a4a5a', 0.05), 0.06]] },
};
export function duskOf(day) { return day === 1 ? DUSKS.hesk : day === 2 ? DUSKS.ude : day === 3 ? DUSKS.sefa : DUSKS.ilunga; }

// The dusk of `day` at `minute` (0 at 17:00, 180 at 20:00): { c: [r, g, b], k: strength, ends, gone: 0..1 of the line out }.
// `cut` minutes come out before the ending, so it begins that much sooner (Sefa's four, section 9).
export function duskAt(day, minute, cut) {
  const d = duskOf(day), ks = d.keys, ends = d.ends - (d === DUSKS.sefa ? (cut || 0) : 0);
  // before the ending, time runs as composed; a cut shortens the middle so the ending keeps its forty minutes
  const t = minute < ends ? minute * d.ends / ends : d.ends + (minute - ends) * (180 - d.ends) / (180 - ends);
  let a = ks[0], b = ks[ks.length - 1];
  for (let i = 0; i < ks.length - 1; i++) if (t >= ks[i][0] && t <= ks[i + 1][0]) { a = ks[i]; b = ks[i + 1]; break; }
  const f = b[0] > a[0] ? smoothstep(a[0], b[0], clamp(t, a[0], b[0])) : 0;
  const c = [lerp(a[1][0], b[1][0], f), lerp(a[1][1], b[1][1], f), lerp(a[1][2], b[1][2], f)];
  // the whole dusk also falls toward the night, so the light at the end is a sixth of noon's, not a third
  return { c, k: lerp(a[2], b[2], f) * lerp(1, 0.45, clamp(t / 180, 0, 1)), ends, gone: clamp((minute - ends) / (180 - ends), 0, 1), name: d.name, endsOn: d.endsOn };
}

export const place = {
  id: 'gloaming-sunline', name: 'Gloaming: the painted dusk', order: 3, always: true,
  build(game) {
    const api = { DUSKS, cut: 0, at: (day, minute) => duskAt(day, minute, api.cut), tonight: () => duskOf(game.clock.day) };
    game.dusk = api;
    // the line, in 64 texels from its front end to its back and 32 round it (src/render/pipeline.js sunData)
    const paint = (D, clock) => {
      const m = clamp((clock.hours - 17) * 60, 0, 180), sun = Math.max(clock.sun(), 0.012);
      const p = duskAt(clock.day, m, api.cut), half = 0.5 * (1 - p.gone), soft = 0.025;
      for (let i = 0; i < 64; i++) {
        const u = i / 63;
        // going out from both ends toward the middle at a slow walk (0.59 m a second on the real line)
        const lit = p.gone <= 0 ? 1 : p.gone >= 1 ? 0 : clamp((half - Math.abs(u - 0.5)) / soft + 0.5, 0, 1);
        const s = p.k * lit / sun;
        for (let j = 0; j < 32; j++) { const q = (j * 64 + i) * 4; D[q] = p.c[0] * s; D[q + 1] = p.c[1] * s; D[q + 2] = p.c[2] * s; D[q + 3] = 1; }
      }
      if (game.pipeline && game.pipeline.sunTex) game.pipeline.sunTex.needsUpdate = true;
    };
    game.events.on('prerender', () => {
      const H = game.hollow; if (!H) return;
      const h = game.clock.hours, on = h >= 17 && h < 20;
      if (on && H.sunTint !== paint && !H.sunTint) { H.sunTint = paint; H.inited = false; }
      else if (!on && H.sunTint === paint) { H.sunTint = null; H.inited = false; }
    });
  },
};
