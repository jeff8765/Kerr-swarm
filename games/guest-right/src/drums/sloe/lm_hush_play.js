// What Hush allows (lm_hush.js wires it): a bed of near-silence by zone with the few sounds the design lets in, each
// placed (brushes at the raking hours, spoons and lids and chalk at breakfast, out-loud voices behind the speaking
// room's doors), and the second set piece: take a rake from the shed and rake the day's pattern into a ring of grit.
// Flag sloe.hush.raked (and sloe.hush.pattern, the pattern and the day it was raked).
import { RAKE_RING, C } from './lm_hush_parts.js';
import { RAKE } from './lm_hush_words.js';
import { PI, say, toast, choose, sfx, custom, flag, hours, dayNo, within, zoneBed, ownMesh } from './lm_horns_kit.js';
import { discDecal } from './lm_hush_parts.js';
import { BREAKFAST } from './lm_hush_hall.js';

const wait = (ms) => new Promise((res) => setTimeout(res, ms));
export const ZONES = ['sloe-hush', 'sloe-hush-lobby', 'sloe-hush-arcade', 'sloe-hush-wood', 'sloe-hush-hall', 'sloe-hush-talkroom', 'sloe-hush-galleries'];
export const raking = (game) => within(hours(game), 6, 7) || within(hours(game), 21, 23);

export function startPlay(ctx) {
  const { game, s } = ctx;
  const brush = { kind: 'sfx', names: ['brush'], every: 3.5, near: 4, far: 30 };
  const beds = {
    lobby: { bed: 'quiet', room: 'felt', sound: { own: true, crowd: 0.05, talk: 0, kids: 0, tunes: 0, steps: 0.4, level: 0.6, bright: -0.5 } },
    arcade: { bed: 'quiet', room: 'felt', sound: { own: true, crowd: 0.1, talk: 0, kids: 0.05, tunes: 0, steps: 0.5, level: 0.7, bright: -0.4, add: [{ kind: 'chalk', level: 0.7 }, { kind: 'sfx', names: ['paper', 'cup', 'scissors'], every: 11, near: 5, far: 22 }] } },
    arcadeShut: { bed: 'quiet', room: 'felt', sound: { own: true, crowd: 0, talk: 0, kids: 0, tunes: 0, steps: 0.2, level: 0.45, bright: -0.6 } },
    wood: { bed: 'quiet', room: 'open', sound: { own: true, crowd: 0.03, talk: 0, kids: 0, tunes: 0, steps: 0.3, air: 0.4, level: 0.55, bright: -0.3, add: [{ kind: 'air', level: 0.4 }] } },
    rake: { bed: 'quiet', room: 'open', sound: { own: true, crowd: 0.03, talk: 0, kids: 0, tunes: 0, steps: 0.3, air: 0.4, level: 0.6, bright: -0.3, add: [{ kind: 'air', level: 0.4 }, brush] } },
    hall: { bed: 'quiet', room: 'felt', sound: { own: true, crowd: 0.04, talk: 0, kids: 0, tunes: 0, steps: 0.3, level: 0.5, bright: -0.4 } },
    breakfast: { bed: 'hall', room: 'felt', sound: { own: true, crowd: 0.15, talk: 0, kids: 0, tunes: 0, crockery: 0.6, steps: 0.5, level: 0.7, bright: -0.2, add: [{ kind: 'chalk', level: 1.0 }, { kind: 'sfx', names: ['cutlery', 'cup', 'lid-up', 'lid-down', 'ladle'], perSecond: 1.4, near: 3, far: 26 }] } },
    talk: { bed: 'shop', room: 'room', sound: { own: true, crowd: 0.7, talk: 1.4, kids: 0, tunes: 0, level: 0.9, bright: 0.1, add: [{ kind: 'sfx', names: ['laugh'], every: 9, near: 3, far: 10 }] } },
    galleries: { bed: 'quiet', room: 'felt', sound: { own: true, crowd: 0.04, talk: 0, kids: 0.05, tunes: 0, level: 0.5, bright: -0.5 } },
  };
  ctx.bed = zoneBed(s, game, 'sloe-hush', ZONES, beds, (gm, z) => {
    const h = hours(gm);
    if (z.id === 'sloe-hush-lobby') return 'lobby';
    if (z.id === 'sloe-hush-arcade') return within(h, 8, 20) ? 'arcade' : 'arcadeShut';
    if (z.id === 'sloe-hush-talkroom') return 'talk';
    if (z.id === 'sloe-hush-hall') return within(h, BREAKFAST[0], BREAKFAST[1]) ? 'breakfast' : 'hall';
    if (z.id === 'sloe-hush-galleries') return raking(gm) ? 'rake' : 'galleries';
    return raking(gm) || ctx.raking ? 'rake' : 'wood';
  });
  // the few placed sounds that are always there: the hall's pass, the shed's door on its felt stop
  s.loop('hum-lamp', 198.4, 1.2, 0, { vol: 0.08, radius: 6 });
  rakeRing(ctx);
}

// ---------------------------------------------------------------------------------------------------------------
// the ring by the shed, painted in the atlas, raked by the player
// ---------------------------------------------------------------------------------------------------------------
function paintRake(c, w, h, pat, frac) {
  c.fillStyle = '#b4ae9e'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { const x = (i * 97.31) % w, y = (i * 53.77) % h; c.fillStyle = i % 3 ? 'rgba(90,80,60,0.12)' : 'rgba(255,255,255,0.18)'; c.fillRect(x, y, 2, 2); }
  const cx = w / 2, cy = h / 2, R = w / 2;
  const draw = (fn) => { c.save(); c.beginPath(); c.arc(cx, cy, R, 0, PI * 2); c.clip(); c.lineWidth = 3; fn(); c.restore(); };
  const groove = () => { c.strokeStyle = 'rgba(70,62,48,0.55)'; c.stroke(); c.strokeStyle = 'rgba(255,252,240,0.35)'; c.translate(1.5, 1.5); c.stroke(); c.translate(-1.5, -1.5); };
  draw(() => {
    const k = Math.max(0, Math.min(1, frac));
    if (pat === 'rings' || pat === 'old') {
      const n = 11; for (let i = 2; i < n; i++) { if (pat === 'rings' && i / n > k + 0.15) continue; c.beginPath(); c.arc(cx, cy, R * i / n, 0, PI * 2); if (pat === 'old') { c.strokeStyle = 'rgba(70,62,48,0.18)'; c.stroke(); } else groove(); }
    } else if (pat === 'waves') {
      for (let j = -12; j <= 12; j++) { if ((j + 12) / 24 > k) break; c.beginPath(); for (let x = 0; x <= w; x += 6) { const y = cy + j * (h / 24) + Math.sin(x / w * PI * 4) * 6; x ? c.lineTo(x, y) : c.moveTo(x, y); } groove(); }
    } else if (pat === 'spiral') {
      c.beginPath(); const turns = 6, N = 400; for (let i = 0; i <= N * k; i++) { const t = i / N, a = t * turns * PI * 2, r = R * (1 - t * 0.9); const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; i ? c.lineTo(x, y) : c.moveTo(x, y); } groove();
    } else if (pat === 'lines') {
      for (let j = -12; j <= 12; j++) { if ((j + 12) / 24 > k) break; c.beginPath(); c.moveTo(0, cy + j * (h / 24)); c.lineTo(w, cy + j * (h / 24)); groove(); }
    }
  });
  c.fillStyle = '#5f5044'; c.beginPath(); c.arc(cx, cy, R * 0.13, 0, PI * 2); c.fill();
}
function rakeRing(ctx) {
  const { game, s } = ctx, R = RAKE_RING;
  if (!game.atlas) return;
  const st = ctx.rakeState = { pat: 'old', frac: 1 };
  st.rect = game.atlas.add(256, 256, (c, w, h) => paintRake(c, w, h, st.pat, st.frac), 'sloe-hush.rake');
  st.redraw = () => { if (game.atlas.redraw) game.atlas.redraw(st.rect, (c, w, h) => paintRake(c, w, h, st.pat, st.frac)); };
  ownMesh(s, (G) => { G.atlas(st.rect.page, { rough: 0.95 }); discDecal(G, R.r - 0.04, 0, 0.078, 0, st.rect, 48); }, [R.x, 0, R.z], { radius: R.r, far: 60 });
  void C;
}

export function setupRake(ctx) {
  const { game } = ctx;
  ctx.rakePrompt = (gm) => (raking(gm) ? RAKE.prompt : 'Look in the rakers\' shed');
  ctx.rake = async (gm) => {
    if (ctx.mode) return;
    if (!raking(gm)) return say(gm, 'The rakers\' shed', [RAKE.shut]);
    const today = dayNo(gm), was = (gm.flags && gm.flags['sloe.hush.pattern']) || '';
    const [lastPat, lastDay] = was.split('@');
    if (+lastDay === today) return say(gm, 'The rakers\' shed', ['Your ring is raked for today. ONE A DAY. The raker by the door nods at it, which is the same as saying so.']);
    const p = gm.player, st = ctx.rakeState;
    ctx.mode = 'rake'; ctx.raking = true; p.locked = true;
    try {
      await say(gm, 'A raker', [RAKE.intro]);
      p.place(ctx.f, RAKE_RING.x - RAKE_RING.r - 0.9, 0, RAKE_RING.z, PI / 2, -0.55);
      const pat = await choose(gm, 'The ring', 'Which pattern today?', RAKE.strokes);
      if (!pat) { toast(gm, 'You hand the rake back. The raker hangs it up in its place, the fourteenth.'); return; }
      for (let i = 1; i <= 3; i++) {
        const go = await choose(gm, 'The ring', i === 1 ? 'Rake the first band, from the edge in.' : i === 2 ? 'The second band.' : 'The last band, up to the trunk.', [{ label: 'Rake', value: true }, { label: 'Stop here', value: false }]);
        if (!go) break;
        for (let k = 0; k < 4; k++) { sfx(gm, 'brush', ctx.f, RAKE_RING.x, 0.2, RAKE_RING.z, { vol: 0.35 }); await wait(420); }
        if (st) { st.pat = pat; st.frac = i / 3; st.redraw(); }
      }
      if (!st || st.frac < 0.99) { toast(gm, 'You leave the ring half raked. By morning somebody will have finished it in your pattern, exactly.'); return; }
      toast(gm, RAKE.done, 'info', 6);
      await wait(2200);
      const same = lastPat === pat && +lastDay === today - 1;
      toast(gm, same ? RAKE.again : RAKE.check, 'gain', 7);
      flag(gm, 'sloe.hush.raked'); flag(gm, 'sloe.hush.pattern', pat + '@' + today); custom(gm, 'Callings');
    } finally { p.locked = false; ctx.mode = null; ctx.raking = false; }
  };
  void game;
}
