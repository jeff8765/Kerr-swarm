// The Long Slate seen from the Hollow, and the way up to it (content/drums/sloe.md, sections 6 and 7).
//
// At start-up, once the Hollow is built: the slate painted on the front wall's picture, 1,200 to 1,247.5 m up and 240 m
// round, a dark band with pale chalk in it and the Counts lighter in the middle, so the slate the player stands at is
// the slate they saw from the floor; and on the front apron, under it, the pavilion of the front Spindle lift, whose lift
// climbs to the Long Slate on the Tenth (lm_slate.js, which loads when the player comes near the pavilion).
import { sign } from '../../world/signs.js';
import { lamp } from '../../world/kit.js';
import { heightAt } from '../../world/land.js';
import { Rng } from '../../core/util.js';

const SLATE_THETA = 4.6, R = 300, H = 47.5, LEN = 240;
const wrap = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };
// the pavilion, on the apron under the lift doors (slate x -17.5), and where the lift sets you down (y from the ground)
export const FOOT = { x: wrap(SLATE_THETA - 17.5 / R) * 1500, z: 26, y: 0 };

export const place = {
  id: 'sloe-lm-slate-wall', name: 'The Long Slate on the front wall', order: 46, always: true,
  async build(game) {
    if (!game.hollow) return;                      // a run without the Hollow (only=...)
    paintWall(game);
    pavilion(game);
  },
};

function paintWall(game) {
  const W = game.hollow.walls; if (!W) return;
  W.paint('front', (ctx, w) => {
    w.frame(wrap(SLATE_THETA) * 1500);
    const cy = -1500, a0 = LEN / 2 / R, sector = (r0, r1, p0, p1, col) => {
      ctx.fillStyle = col; ctx.beginPath();
      ctx.arc(0, cy, r1, Math.PI / 2 - p1, Math.PI / 2 - p0); ctx.arc(0, cy, r0, Math.PI / 2 - p0, Math.PI / 2 - p1, true); ctx.closePath(); ctx.fill();
    };
    sector(R - H, R, -a0, a0, '#2e3438');
    // a pale haze of chalk lines over the face, thicker low down where people can reach
    const r = new Rng(47);
    for (let i = 0; i < 220; i++) {
      const y = Math.pow(r.next(), 1.8) * (H - 2) + 1, p = r.f(-a0 + 0.02, a0 - 0.02), len = r.f(4, 18) / R;
      ctx.strokeStyle = 'rgba(236,234,224,' + r.f(0.12, 0.35).toFixed(2) + ')'; ctx.lineWidth = r.f(0.5, 1.4);
      ctx.beginPath(); ctx.arc(0, cy, R - y, Math.PI / 2 - p - len, Math.PI / 2 - p); ctx.stroke();
    }
    // the Counts, in its birch frame, and the coping along the top
    sector(R - 39, R - 6, -15 / R, 15 / R, '#c9c2ae');
    sector(R - 38, R - 7, -14 / R, 14 / R, '#3c4448');
    for (let k = 0; k < 4; k++) sector(R - 13 - k * 3.8 - 2.2, R - 13 - k * 3.8, -11 / R, 11 / R, 'rgba(236,234,224,0.7)');
    sector(R - H - 0.7, R - H, -a0, a0, '#b9b6a8');
    // the terrace's edge along the foot
    sector(R - 0.6, R + 0.6, -a0 - 0.01, a0 + 0.01, '#c4c0b0');
  });
}

// ---------------------------------------------------------------------------------------------------------------
// the front Spindle lift's pavilion: a felt roof on birch posts round the lift's doors, at the foot of the wall
// ---------------------------------------------------------------------------------------------------------------
function pavilion(game) {
  const W = game.world, f = W.frames.get('hollow'); if (!f) return;
  const x = FOOT.x, z = FOOT.z;
  let y = 0; try { y = heightAt(x, z); for (const [dx, dz] of [[-4, -3], [4, -3], [-4, 4], [4, 4]]) y = Math.max(y, heightAt(x + dx, z + dz)); } catch (e) { y = 0; }
  FOOT.y = y + 0.18;
  const s = W.scope('sloe-slate-foot', f), g = s.g, w = 9, d = 7, Ht = 3.6, clip = [x - w / 2 - 1, y - 1, z - 1, x + w / 2 + 1, y + Ht + 2, z + d + 1];
  s.structure(() => {
    g.mat('stone', '#b9b6a8'); g.box(x - w / 2, y - 1.2, z - 0.4, x + w / 2, y + 0.18, z + d, { bevel: 0.03, aoBottom: 0.6 });
    g.mat('slate', '#2e3438'); g.box(x - 2.2, y + 0.18, z - 0.4, x + 2.2, y + Ht, z + 0.2);
    g.mat('cast', '#b8913a', { rough: -0.15 }); g.box(x - 0.8, y + 0.2, z + 0.2, x - 0.01, y + 2.6, z + 0.25); g.box(x + 0.01, y + 0.2, z + 0.2, x + 0.8, y + 2.6, z + 0.25);
    g.mat('wood', '#dcdccf'); for (const [px, pz] of [[-w / 2 + 0.3, 0], [w / 2 - 0.3, 0], [-w / 2 + 0.3, d - 0.3], [w / 2 - 0.3, d - 0.3]]) g.box(x + px - 0.1, y + 0.18, z + pz - 0.1, x + px + 0.1, y + Ht, z + pz + 0.1);
    g.mat('felt', '#3a4a40'); g.box(x - w / 2 - 0.4, y + Ht, z - 0.6, x + w / 2 + 0.4, y + Ht + 0.35, z + d + 0.4, { bevel: 0.08 });
  });
  s.solid(x - w / 2, y - 1.2, z - 0.4, x + w / 2, y + 0.18, z + d, { surf: 'stone' });
  s.solid(x - 2.2, y + 0.18, z - 0.6, x + 2.2, y + Ht, z + 0.25);
  for (const [px, pz] of [[-w / 2 + 0.3, 0], [w / 2 - 0.3, 0], [-w / 2 + 0.3, d - 0.3], [w / 2 - 0.3, d - 0.3]]) s.post(x + px, z + pz, 0.12, y, y + Ht);
  sign(s, { kind: 'plate', text: 'THE FRONT SPINDLE LIFT', lines: ['up the wall · every named tier', 'the Long Slate · the Tenth · 1,200 m'] }, x, y + 3.0, z + 0.22, { face: 'Z', w: 2.2, h: 0.55, glow: 0.6 });
  sign(s, { kind: 'street', text: 'The Long Slate', sub: 'up the wall · a tenth of a g' }, x, y + Ht + 0.7, z + d + 0.42, { face: 'Z', w: 3.6, h: 0.7 });
  lamp(s, 'panel', x, y + Ht - 0.02, z + d / 2, { w: 1.2, d: 0.5, K: 3000, power: 0.6, clip });
  s.interact({ x, y: y + 1.3, z: z + 1.0, radius: 1.6, prompt: 'Take the Spindle lift up to the Long Slate', onUse: async (gm) => {
    const fr = gm.world.frames.get('sloe-slate');
    if (!fr) { if (gm.ui) gm.ui.toast('The lift is coming down. Try again in a moment.', { kind: 'info' }); return; }
    if (gm.busy) return;
    gm.busy++;
    try {
      if (gm.sfxAt) gm.sfxAt('chime', f, x, y + 2.4, z + 0.4);
      if (gm.ui && gm.ui.fade) await gm.ui.fade(true, 0.6);
      gm.player.place(fr, -17.5, 0, 1.8, Math.PI, 0);
      if (gm.ui && gm.ui.fade) await gm.ui.fade(false, 0.8);
      if (gm.ui) gm.ui.toast('Twelve hundred metres up the end wall, lighter all the way, until you weigh a tenth of what you did.', { kind: 'info' });
    } finally { gm.busy--; }
  } });
  s.finish();
}
