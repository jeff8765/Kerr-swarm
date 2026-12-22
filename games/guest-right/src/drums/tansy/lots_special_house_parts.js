// special.house: the props a house stamps (content/drums/tansy.md, section 5). Drawn at the origin, front toward +z,
// feet on y = 0.
import { defineProp } from '../../world/props.js';
import { shadeHex } from '../../core/util.js';

export const HOUSE_PROPS = ['tansy.guestbed', 'tansy.bedside', 'tansy.hook', 'tansy.memberdoor', 'tansy.bellrope', 'tansy.balustrade'];

// A guest room's bed: a plain frame, a mattress, a blanket in the house's colour turned down, a pillow. p: { wood, cloth, made }
defineProp('tansy.guestbed', (g, p) => {
  const wood = p.wood || '#6a4a32', cloth = p.cloth || '#8c4a4f';
  g.mat('wood', wood); g.box(-0.48, 0.18, -1.0, 0.48, 0.32, 1.0, { bevel: 0.015 });
  for (const x of [-0.44, 0.44]) for (const z of [-0.96, 0.96]) g.box(x - 0.035, 0, z - 0.035, x + 0.035, 0.2, z + 0.035, { faces: 'xXzZ' });
  g.box(-0.48, 0.18, -1.06, 0.48, 0.92, -1.0, { bevel: 0.012 });
  g.mat('weave', '#f2ece0'); g.box(-0.45, 0.32, -0.98, 0.45, 0.46, 0.98, { bevel: 0.04 });
  g.mat('weave', '#f6f2ea'); g.box(-0.34, 0.46, -0.94, 0.34, 0.56, -0.62, { bevel: 0.05 });
  g.mat('weave', cloth); g.box(-0.47, 0.44, p.made === false ? 0.1 : -0.5, 0.47, 0.5, 1.0, { bevel: 0.03 });
  g.mat('weave', shadeHex(cloth, 1.35)); g.box(-0.47, 0.5, p.made === false ? 0.1 : -0.5, 0.47, 0.505, p.made === false ? 0.3 : -0.32, { faces: 'Y' });
  return { solid: [[-0.48, 0, -1.06, 0.48, 0.5, 1.0]], tier: 's' };
});

// The bedside shelf: a lidded jug from the hot tap, a lamp with a dimmer knob, a slip book. p: { shade, lit }
defineProp('tansy.bedside', (g, p) => {
  g.mat('wood', p.wood || '#7a5a3a'); g.box(-0.2, 0, -0.16, 0.2, 0.6, 0.16, { bevel: 0.01 }); g.mat('wood', '#3a2a1e'); g.box(-0.17, 0.3, 0.161, 0.17, 0.32, 0.165, { faces: 'Z' });
  g.mat('glaze', '#e8e2d4'); g.lathe(0.09, 0.02, [[0.06, 0.6], [0.075, 0.68], [0.06, 0.78], [0.045, 0.8]], { segs: 10 }); g.mat('glaze', '#8796b8'); g.lathe(0.09, 0.02, [[0.05, 0.8], [0.03, 0.83], [0, 0.84]], { segs: 8 });
  g.mat('cast', '#b8913a'); g.cyl(-0.09, 0.6, -0.04, 0.05, 0.02, { segs: 8 }); g.box(-0.095, 0.62, -0.045, -0.085, 0.9, -0.035, { faces: 'xXzZ' });
  g.mat('paper', p.shade || '#f2e2c0', { emissive: p.lit || 0.25 }); g.lathe(-0.09, -0.04, [[0.11, 0.84], [0.06, 0.98]], { segs: 10, capBottom: false, capTop: false });
  g.mat('paper', '#8796b8'); g.box(-0.16, 0.6, 0.04, -0.02, 0.615, 0.13); g.mat('paper', '#f4efe2'); g.box(-0.155, 0.615, 0.045, -0.025, 0.618, 0.125, { faces: 'Y' });
  return { solid: [[-0.2, 0, -0.16, 0.2, 0.6, 0.16]], tier: 's' };
});

// A coat hook on a board with a hanger, and a guest's bag under it with a luggage label. p: { bag, coat }
defineProp('tansy.hook', (g, p) => {
  g.mat('wood', '#5a3a30'); g.box(-0.25, 1.6, -0.02, 0.25, 1.7, 0, { faces: 'ZyYxX' });
  g.mat('cast', '#b8913a'); g.tube([[0, 1.65, 0], [0, 1.65, 0.07], [0, 1.69, 0.09]], 0.008, { segs: 4 });
  if (p.coat) { g.mat('weave', p.coat); g.box(-0.2, 0.75, 0.02, 0.2, 1.6, 0.12, { bevel: 0.05 }); }
  if (p.bag) { g.mat('weave', p.bag); g.box(-0.22, 0, 0.12, 0.22, 0.32, 0.36, { bevel: 0.05 }); g.mat('paper', '#f4efe2'); g.box(0.12, 0.2, 0.361, 0.2, 0.26, 0.364, { faces: 'Z' }); }
  return { cast: false, tier: 's' };
});

// A member's door on the gallery: a panelled leaf in the house's door colour, a brass plate, a little lamp, a card
// on the handle if they are asleep. p: { door, lit, card }
defineProp('tansy.memberdoor', (g, p) => {
  const d = p.door || '#34466e';
  g.mat('wood', '#3a2a22'); g.box(-0.5, 0, 0, -0.44, 2.1, 0.06); g.box(0.44, 0, 0, 0.5, 2.1, 0.06); g.box(-0.5, 2.04, 0, 0.5, 2.12, 0.06);
  g.mat('paint', d); g.box(-0.44, 0, 0.0, 0.44, 2.04, 0.04, { faces: 'Z' });
  g.mat('paint', shadeHex(d, 1.25)); for (const y of [0.25, 1.15]) g.box(-0.34, y, 0.04, 0.34, y + 0.72, 0.05, { faces: 'ZxXyY' });
  g.mat('cast', '#c9a24e', { rough: -0.3 }); g.box(-0.12, 1.55, 0.05, 0.12, 1.62, 0.055, { faces: 'Z' }); g.ball(0.33, 1.0, 0.07, 0.025, 0.025, 0.025, { segs: 6, rings: 4 });
  g.mat('paper', '#f2e2c0', { emissive: p.lit ? 2.4 : 0.1, lamp: true }); g.ball(0, 2.3, 0.09, 0.07, 0.06, 0.06, { segs: 8, rings: 4 });
  if (p.card) { g.mat('paper', p.card); g.box(0.27, 0.78, 0.07, 0.39, 0.94, 0.072, { faces: 'Z' }); }
  return { cast: false, tier: 's' };
});

// The bell rope by the house door: a brass bracket, a cord with a tassel, the bell under it. p: { cord }
defineProp('tansy.bellrope', (g, p) => {
  g.mat('cast', '#b8913a', { rough: -0.3 }); g.box(-0.04, 2.6, -0.02, 0.04, 2.7, 0.14); g.lathe(0, 0.12, [[0.09, 2.38], [0.1, 2.46], [0.07, 2.56], [0.02, 2.6]], { segs: 12 });
  g.mat('weave', p.cord || '#e7b22b'); g.tube([[0, 2.38, 0.12], [0, 1.3, 0.12]], 0.012, { segs: 5 });
  g.lathe(0, 0.12, [[0.012, 1.3], [0.04, 1.2], [0.045, 1.08], [0.02, 1.05]], { segs: 8 });
  return { cast: false, tier: 's' };
});

// A run of gallery balustrade: a capping rail on turned balusters, `w` long. p: { w, wood, felt }
defineProp('tansy.balustrade', (g, p) => {
  const w = p.w || 2, wood = p.wood || '#5a3a30', n = Math.max(2, Math.round(w / 0.16));
  g.mat('wood', wood, { rough: -0.1 }); g.box(-w / 2, 1.0, -0.06, w / 2, 1.06, 0.06, { bevel: 0.01 }); g.box(-w / 2, 0.0, -0.05, w / 2, 0.08, 0.05);
  g.mat('wood', shadeHex(wood, 1.15)); for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n; g.box(x - 0.018, 0.08, -0.018, x + 0.018, 1.0, 0.018, { faces: 'xXzZ' }); }
  if (p.felt) { g.mat('felt', p.felt, { sway: 0.1 }); g.box(-w / 2 + 0.05, 0.3, 0.06, w / 2 - 0.05, 0.98, 0.075, { faces: 'zZ' }); }
  return { solid: [[-w / 2, 0, -0.06, w / 2, 1.06, 0.06]], tier: 's' };
});
