// A drum's sound in figures: renders beds offline (tools/audio-dev.html, window.audioDrumTest) with a drum profile's
// `sound` and each of its regions' `sound`, and prints level and brightness per bed, with the layers built.
//
//   node tools/audio-drum.mjs src/drums/sloe/profile.js                       the usual beds, drum-wide and per region
//   node tools/audio-drum.mjs src/drums/sloe/profile.js arcade,court,hall     only these beds
//   node tools/audio-drum.mjs src/drums/sloe/profile.js --hour 21 --day Thursday     at an hour (for layers that keep hours)
//   node tools/audio-drum.mjs src/drums/sloe/profile.js --hour 11.99 --hour-rate 0.002     the clock moving (bells that strike)
//   node tools/audio-drum.mjs src/drums/sloe/profile.js --music title,arrival  the drum's music instead
//   node tools/audio-drum.mjs src/drums/sloe/profile.js shop --voice            also dialogue babble in each region's voice
//   node tools/audio-drum.mjs --zone <id | place | name | here> --q "drum=sloe&cell=1:9:7&lot=special.listening" [--hour 14]
//                                                                              a zone of the real game (tools/audio-zone.mjs)
//   node tools/audio-drum.mjs chervil --work [names] [--param 0.8]                the small work loops, at 1.4 m
//   node tools/audio-drum.mjs chervil --pitched                                the pitched voices: bells, peals, horns
//   node tools/audio-drum.mjs chervil                                          Chervil's own beds, for comparison
//
// Needs the dev server on port 5190 (python tools/serve.py). Exits 1 on any failure (errors, NaN, clipping).

import puppeteer from 'puppeteer-core';

// a zone of the real game instead (tools/audio-zone.mjs reads the same arguments)
if (process.argv.includes('--zone')) await import('./audio-zone.mjs');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const URL = 'http://localhost:5190/tools/audio-dev.html';
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const prof = args[0] || 'chervil';
const positional = args.filter((a, i) => i > 0 && !a.startsWith('--') && !args[i - 1].startsWith('--'));
const beds = positional[0] ? positional[0].split(',') : undefined;
const hour = opt('--hour') !== undefined ? +opt('--hour') : undefined;
const day = opt('--day');
const music = opt('--music');
const seconds = opt('--seconds') !== undefined ? +opt('--seconds') : undefined;

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 1200000, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
let code = 1;
try {
  const page = await browser.newPage();
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  const missing = [];
  page.on('response', (r) => { if (r.status() >= 400 && !/favicon/.test(r.url())) missing.push(r.status() + ' ' + r.url()); });
  await page.goto(URL, { waitUntil: 'load' });
  await page.waitForFunction('window.audioDevReady === true', { timeout: 15000 });
  const res = await page.evaluate(async (o) => {
    let sound = null, regions = [];
    if (o.prof !== 'chervil') {
      const m = await import('/' + o.prof.replace(/^\/+/, ''));
      const p = m.profile || {};
      sound = p.sound || null;
      regions = (p.regions || []).filter((r) => r.sound).map((r) => ({ id: r.id, sound: r.sound }));
    }
    if (o.pitched) return window.audioPitched({ match: o.match });
    if (o.work) return window.audioWork({ names: o.beds, param: o.param });
    if (o.music) return window.audioDrumMusic({ sound, cues: o.music.split(','), seconds: o.seconds });
    return window.audioDrumTest({ sound, regions, beds: o.beds, hour: o.hour, hourRate: o.hourRate, day: o.day, seconds: o.seconds, voice: o.voice });
  }, { prof, beds, hour, day, music, seconds, voice: args.includes('--voice'), pitched: args.includes('--pitched'), match: opt('--match'), work: args.includes('--work'), param: opt('--param') !== undefined ? +opt('--param') : undefined, hourRate: opt('--hour-rate') !== undefined ? +opt('--hour-rate') : undefined });
  const pad = (s, n) => String(s).padEnd(n);
  const num = (x, d, n) => (x === undefined || x === null ? '' : Number.isFinite(x) ? x.toFixed(d) : '-inf').padStart(n);
  console.log(pad('where', 13) + pad('bed', 13) + pad('built', 12) + 'rms dB'.padStart(8) + 'peak dB'.padStart(8) + 'cent Hz'.padStart(9) + '  layers / mix');
  for (const r of res.rows) {
    const mix = r.mix ? Object.entries(r.mix).filter(([, v]) => v !== 1).map(([k, v]) => k + ' ' + (+v).toFixed(2)).join(', ') : '';
    const NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
    const pcs = r.chroma ? 'strongest pitch classes ' + r.chroma.map((v, i) => [v, NAMES[i]]).sort((a, b) => b[0] - a[0]).slice(0, 7).map(([v, n]) => n + ' ' + v.toFixed(2)).join(' ') : '';
    const extra = [pcs, (r.layers || []).join(' '), mix, r.bright ? 'bright ' + r.bright : '', r.level !== undefined && r.level !== 1 ? 'level ' + r.level : ''].filter(Boolean).join(' | ');
    if (r.kind === 'work') { console.log(pad(r.name, 14) + num(r.rmsDb, 1, 8) + num(r.peakDb, 1, 8) + String(r.centroid ?? '').padStart(9) + '  active ' + Math.round((r.active || 0) * 100) + '%' + (r.fail && r.fail.length ? '  FAIL ' + r.fail.join('; ') : '')); continue; }
    if (r.kind === 'pitched') { console.log(pad(r.name, 38) + num(r.rmsDb, 1, 8) + num(r.peakDb, 1, 8) + String(r.centroid ?? '').padStart(9) + '  notes sounding at the end ' + r.tonal + ', peals ' + r.peals + (r.beats !== null && r.beats !== undefined ? ', beats called ' + r.beats : '') + (r.fail && r.fail.length ? '  FAIL ' + r.fail.join('; ') : '')); continue; }
    console.log(pad(r.kind, 13) + pad(r.name, 13) + pad(r.built || '', 12) + num(r.rmsDb, 1, 8) + num(r.peakDb, 1, 8) + String(r.centroid ?? '').padStart(9) + '  ' + extra + (r.fail && r.fail.length ? '  FAIL ' + r.fail.join('; ') : ''));
  }
  // a missing favicon is the browser's business
  for (let i = errs.length - 1; i >= 0; i--) if (/Failed to load resource/.test(errs[i]) && !missing.length) errs.splice(i, 1);
  for (const m of missing) errs.push('missing: ' + m);
  if (errs.length) { console.log('console errors:'); for (const e of errs) console.log('  ' + e); }
  const fails = res.rows.filter((r) => r.fail && r.fail.length).length;
  console.log(`${res.rows.length} renders, ${fails} failing`);
  code = fails || errs.length ? 1 : 0;
} catch (e) {
  console.error('audio-drum failed:', e.message);
} finally {
  await browser.close();
}
process.exit(code);
