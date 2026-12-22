// Development entry: loads each place module on its own, so one broken file does not stop the rest.
// (The release build bundles the same lists statically; see tools/build.py.)
//
// One drum to a page load (src/core/profile.js says which: ?drum=sloe). Its profile is loaded first, because the
// game's own modules read it as they load; then the game; then the places every drum has (src/places.json) and the
// drum's own (src/drums/<id>/places.json).
import { DRUM_ID, setProfile } from './core/profile.js';

async function start() {
  const v = '?v=' + Date.now();
  const list = async (url) => { try { const r = await fetch(url, { cache: 'no-store' }); return r.ok ? await r.json() : []; } catch (e) { console.error('[dev] ' + url + ': ' + (e && e.message)); return []; } };
  try { const m = await import('./drums/' + DRUM_ID + '/profile.js' + v); setProfile(m.profile); }
  catch (e) { console.error('[dev] the profile of ' + DRUM_ID + ' did not load: ' + (e && e.stack ? e.stack : e)); }
  // ?hollowtest=<name>: this page's Hollow comes from out/hollowtest/<name>.js (export const hollow = { ... }), to try the
  // Hollow's options on any drum without changing its folder (src/drums/README.md, "The Hollow")
  try {
    const ht = new URLSearchParams(window.location.search).get('hollowtest');
    if (ht && /^[\w-]+$/.test(ht)) { const m = await import('../out/hollowtest/' + ht + '.js' + v); setProfile({ hollow: m.hollow }); console.log('[dev] hollowtest: the Hollow of out/hollowtest/' + ht + '.js'); }
  } catch (e) { console.error('[dev] hollowtest did not load: ' + (e && e.stack ? e.stack : e)); }
  const { boot } = await import('./main.js');
  const paths = (await list('src/places.json')).concat(await list('src/drums/' + DRUM_ID + '/places.json'));
  const places = [];
  // modules loaded for the props they define, which the generated city of any drum uses (src/props.json): their places are not built
  for (const p of await list('src/props.json')) { if (paths.indexOf(p) >= 0) continue; try { await import('./' + p + v); } catch (e) { console.error('[dev] failed to load ' + p + ': ' + (e && e.stack ? e.stack : e)); } }
  for (const p of paths) {
    try {
      const head = await fetch('src/' + p, { method: 'HEAD', cache: 'no-store' }); if (!head.ok) continue;      // not written yet
      const m = await import('./' + p + v); if (m.place) places.push(m.place); else console.error('[dev] ' + p + ' exports no place');
    } catch (e) { console.error('[dev] failed to load ' + p + ': ' + (e && e.stack ? e.stack : e)); }
  }
  const opt = async (path, name) => { try { const m = await import(path + v); return m[name]; } catch (e) { console.warn('[dev] ' + path + ' not loaded: ' + (e && e.message)); return null; } };
  const createUI = await opt('./ui/ui.js', 'createUI');
  const createAudio = await opt('./audio/audio.js', 'createAudio');
  await boot({ places, createUI, createAudio });
}
start();
