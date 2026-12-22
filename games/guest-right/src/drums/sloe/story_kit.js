// story_kit.js: small helpers shared by Sloe's story files. Speakers: a line with s: '' is narration; a line whose
// speaker is a slate ("Aud's slate", "Your slate") is shown with that name and makes no voice, because nobody says it.

export const NARR = '';
export const YOURS = 'Your slate';
export const AUDS = "Aud's slate";
export const YRSAS = "Yrsa's slate";

// The story machinery shows a line with no speaker under the owner's name; a line of narration is said with no name at
// all, through a call step. narrate() turns every { s: NARR, t } in a script into that (once per script).
const DONE = new WeakMap();
export function narrate(script) {
  if (!Array.isArray(script)) return script;
  if (DONE.has(script)) return DONE.get(script);
  const out = script.map((x) => (x && x.s === NARR && x.t !== undefined ? { call: async (g) => {
    const t = typeof x.t === 'function' ? String(x.t(g)) : x.t;
    if (g.ui && g.ui.say) await g.ui.say(null, [t]);
  } } : x));
  DONE.set(script, out); DONE.set(out, out);
  return out;
}
export const F = (g) => g.flags || (g.flags = {});
export const has = (g, id) => !!(g.inv && g.inv.has && g.inv.has(id));
export const day = (g) => (g.clock ? g.clock.day : 1);
export const hr = (g) => (g.clock ? g.clock.hours : 12);
export const dayName = (g) => (g.clock && g.clock.dayName ? g.clock.dayName() : '');
// a line picked by the time of day, so a person does not say the same thing twice in a row
export function byTime(g, list, salt) { const t = Math.floor(((g.time || 0) + (salt || 0) * 7) / 11); return list[((t % list.length) + list.length) % list.length]; }

// where the player has just been: a drum's name, or '' (a visit begun at the title came from nowhere in particular)
export function cameFrom(g) {
  const t = g.travel; if (!t || !t.cameFrom || !t.nameOf) return '';
  return t.nameOf(t.cameFrom) || '';
}
// the drums visited before this one, by name, not counting this one
export function beenNames(g) {
  const t = g.travel; if (!t || !t.been || !t.nameOf) return [];
  let b = {}; try { b = t.been() || {}; } catch (e) { b = {}; }
  return Object.keys(b).filter((id) => id !== 'sloe').map((id) => t.nameOf(id)).filter(Boolean);
}
// the line the player chalked on the Long Slate (the landmark keeps it in the save as sloe.slate.line), or ''
export function lineText(g) {
  const fl = F(g)['sloe.line']; if (typeof fl === 'string' && fl) return fl;
  try { const o = g.save && g.save.get ? g.save.get('sloe.slate.line', null) : null; return o && typeof o.text === 'string' ? o.text : ''; } catch (e) { return ''; }
}
// whether the player is in Sloe's home block, Rowanfall (0:0:3)
export function cellHere(g) {
  try { const c = g.city && g.city.cellOfPlayer ? g.city.cellOfPlayer() : null; return c ? c.L + ':' + c.i + ':' + c.j : ''; } catch (e) { return ''; }
}
export const inHome = (g) => cellHere(g) === '0:0:3';
export const zonePlace = (g) => (g.zone ? (g.zone.place || g.zone.id || '') : '');
// the region (city region id) of the block the player stands in, or ''
export function regionHere(g) {
  try {
    const c = cellHere(g); if (!c || !g.city || !g.city.info) return '';
    const p = c.split(':').map(Number); const info = g.city.info({ L: p[0], i: p[1], j: p[2] });
    return (info && (info.regionId || (info.region && info.region.id))) || '';
  } catch (e) { return ''; }
}
