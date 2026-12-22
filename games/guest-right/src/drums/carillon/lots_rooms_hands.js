// Carillon's hand room (room.hands): sign classes for the hearing, a deaf club's evenings, an interpreter's desk
// (content/drums/carillon.md, section 5). Chairs in a half circle facing a bright plain wall; a mirror along one side; a
// slate with the week's signs; a chart of the forty; light at 4000 K. Use: learn one of six signs (kept in
// game.flags.carillon_signs, The forty hands), read the chart, read the vote board for the brighter streets (finds
// light-for-hands), press the lamp-push, read the deaf club notice. In hand quarters the teacher is deaf and signs;
// in lending quarters a hearing teacher takes a children's class after school.
import { registerLot, say } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { frameOf, shell, windowBed } from '../../places/lots_shops_food_kit.js';
import { C, where, palOf, pickBy, fullName, hourOf, dayName, within, spanWords, find, custom, persist, tally, signed, speaker, meter, sfxAt } from './lots_shops_kit.js';
import { runner, cShell } from './lots_shops_parts.js';

const SIGNS = [
  ['thank_you', 'THANK YOU', 'Flat hand from the chin, out and down toward the person.', 'Toward me. You are thanking me, so toward me.'],
  ['again', 'AGAIN', 'Bent hand turns over and taps the open palm.', 'A conductor uses it. So does every child at supper.'],
  ['wait', 'WAIT', 'Both hands up, palms out, fingers moving a little.', 'Across a piece, it means hold. Across a table, it means hold.'],
  ['eat', 'EAT', 'Fingers bunched, tapped twice at the mouth.', 'Twice. Once is a question. Twice is supper.'],
  ['home', 'HOME', 'Bunched fingers at the cheek, then the hand opens flat, like a roof.', 'The roof is the important part.'],
  ['sing', 'SING', 'One hand sweeps up and over the other palm in a long arc.', 'Bigger. You are in Carillon. Bigger.'],
];
const HOURS = { hands: [9, 22], lending: [15, 20] }, HOURS0 = [10, 21];
const TALK = {
  hands: [['Every child learns forty at school. The choir hands.', 'In here the forty become four hundred.'], ['The streets out there are brighter than yours. We vote it every year.', 'You cannot read a hand in the dark.'], ['Deaf club is Fridays after supper. Cards. You may come if you keep up.'], ['The bells come through the floor. The tenor is a pressure in the knees.']],
  lending: [['After school: the children\'s class. They know more signs than I do by Saturday.'], ['Forty signs for the hearing, Tuesdays. Children free. Adults free. Patience not included.'], ['The mirror is for the children. They pull faces in it. Faces are half of signing, so I let them.']],
};

async function buildHands(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'room.hands', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan, 'hands'), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, bs = r.sign(), doorSide = r.i(-1, 1) * 0.8;
  const deaf = rid === 'hands', kids = rid === 'lending';
  const hours = HOURS[rid] || HOURS0, open = () => within(hourOf(game), hours), openNow = open();
  const friday = dayName(game) === 'Friday' && hourOf(game) >= 19;
  const SH = cShell(shell, s, F, lot, pal, rid, { emblem: 'star', doorLx: doorSide * (iw - 1.4), frieze: C.violet, awningOn: false, wall: '#e8e4da', dado: { h: 0.9, mat: 'paint', tint: C.pewter },
    glow: { sky: '#f4f2f8', ground: '#c8c4c0', power: openNow ? 0.45 : 0.15 } });
  const doorLx = SH.doorLx, clip = SH.clip, teacher = speaker(fullName(lot.seed, 'teach').split(' ')[0], deaf ? 'hands' : rid);
  const talk = (lines) => say(game, teacher, deaf ? lines.map((l) => signed(l)) : lines);
  await tick();

  // ---- the window: violet lamp in the corner, a card of the week's sign ----
  for (const [l0, l1] of SH.beds) windowBed(s, F, l0, l1, { body: pal.frame, valance: C.violet, cloth: C.cream });
  await tick();

  // ---- the bright plain wall at the back, the half circle of chairs facing it ----
  const pw = Math.min(2 * iw - 1.2, 5.0);
  F.draw(s, 'structure', (g) => { g.mat('paint', '#f4f2ee', { rough: 0.1 }); g.box(-pw / 2, 0.9, bq - 0.04, pw / 2, 2.6, bq - 0.01, { faces: 'z' }); g.mat('wood', C.pewter); g.box(-pw / 2 - 0.03, 2.6, bq - 0.06, pw / 2 + 0.03, 2.64, bq, { faces: 'zyY' }); });
  for (const dx of [-0.32, 0.32]) F.light(s, dx * pw, 2.75, bq - 1.2, { K: 4000, power: openNow ? 0.85 : 0.2, range: 4.5, clip, lamp: true });
  const cq = Math.max(2.6, bq - 3.4), rad = Math.min(2.4, iw - 0.8, bq - cq - 0.4 + 1.8), nC = deaf ? 9 : kids ? 10 : 7;
  for (let k = 0; k < nC; k++) {
    const a = -1.15 + 2.3 * k / (nC - 1), x = Math.sin(a) * rad, q = bq - 1.2 - Math.cos(a) * rad * 0.85;
    if (q < 1.2) continue;
    F.prop(s, kids && k % 2 ? 'stool' : 'chair', x, 0, q, -a * 0.9, kids && k % 2 ? { wood: C.primrose, h: 0.42 } : { wood: C.brown });
    if (openNow && k % 3 !== 2) F.spot(s, 'sit', x, kids && k % 2 ? 0.42 : 0.45, q, -a * 0.9, { tags: ['room', 'hands', kids ? 'child' : 'learner', 'class'] });
  }
  F.spot(s, 'counter', 0, 0, bq - 0.7, Math.PI, { tags: ['room', 'hands', 'teacher'] });
  await tick();

  // ---- the mirror along one side, the slate and the chart on the other ----
  const mx = bs * (iw - 0.03), mq0 = 1.2, mq1 = Math.max(mq0 + 1.6, Math.min(bq - 1.0, mq0 + 4.0));
  F.draw(s, 'deco', (g) => {
    g.mat('wood', C.pewter); g.box(mx - bs * 0.04, 0.5, mq0 - 0.04, mx, 2.1, mq1 + 0.04, { faces: bs > 0 ? 'xzZyY' : 'XzZyY' });
    g.mat('brushed', '#d8dce4', { rough: -0.6 }); g.box(mx - bs * 0.05, 0.54, mq0, mx - bs * 0.04, 2.06, mq1, { faces: bs > 0 ? 'x' : 'X' });
    g.mat('wood', C.ash); g.box(mx - bs * 0.3, 0.8, mq0, mx - bs * 0.04, 0.84, mq1, { faces: 'yYxX' });
  });
  if (openNow && (kids || r.chance(0.5))) for (const q of [mq0 + 0.6, mq0 + 1.4]) F.spot(s, 'browse', mx - bs * 0.7, 0, q, bs * Math.PI / 2, { tags: ['room', 'hands', kids ? 'child' : 'learner', 'mirror'] });
  const ox = -bs * (iw - 0.01), wk = (lot.seed + (game.clock ? game.clock.day : 1)) % SIGNS.length;
  F.sign(s, { kind: 'chalk', title: 'This week', lines: [SIGNS[wk][1], SIGNS[(wk + 1) % 6][1], SIGNS[(wk + 3) % 6][1], kids ? 'and please, WAIT' : 'and the forty'] }, ox, 1.7, mq0 + 0.6, bs * Math.PI / 2, { w: 0.7, h: 0.75 });
  F.sign(s, { kind: 'poster', title: 'Choir hands, forty', lines: ['stop · again · louder · softer', 'breathe · wait · late · early', 'yes · no · home · eat · water', 'tired · good · from the top...'] }, ox, 1.75, mq0 + 1.9, bs * Math.PI / 2, { w: 1.0, h: 0.8 });
  F.sign(s, { kind: 'notice', title: deaf ? 'Brighter streets' : 'Deaf club', lines: deaf ? ['The vote is Booking Day.', '250 lux brighter, 17 hours.', '50 kWh a day for the block.', 'Last year: 96 in a hundred.'] : ['Fridays after supper.', 'Cards.', 'Hearing welcome', 'if they keep up.'] }, ox, 1.6, mq0 + 3.1, bs * Math.PI / 2, { w: 0.62, h: 0.62 });
  await tick();

  // ---- the interpreter's desk by the door, the lamp-push, violet lamps ----
  const ix = -bs * (iw - 1.0), iq = Math.max(1.0, mq0 - 0.1);
  F.prop(s, 'table', ix, 0, iq + 3.9 < bq - 1 ? iq + 3.9 : bq - 1.4, 0, { w: 1.1, d: 0.6, h: 0.74, wood: C.brown });
  const dq = iq + 3.9 < bq - 1 ? iq + 3.9 : bq - 1.4;
  F.prop(s, 'chair', ix - bs * 0.1, 0, dq + 0.55, Math.PI, { wood: C.brown });
  F.draw(s, 'detail', (g) => { g.mat('diffuser', C.violet, { emissive: openNow ? 2.2 : 0.6 }); g.ball(ix + 0.35, 0.86, dq, 0.08, { segs: 8 }); g.mat('cast', C.pewter); g.cyl(ix + 0.35, 0.74, dq, 0.05, 0.05, { segs: 8 }); g.mat('paper', '#f3ead6'); g.box(ix - 0.35, 0.74, dq - 0.15, ix - 0.05, 0.75, dq + 0.12, { faces: 'Y' }); });
  F.spot(s, 'work', ix - bs * 0.1, 0, dq + 0.55, Math.PI, { tags: ['room', 'hands', 'interpreter'] });
  const lpq = 0.6, lpx = doorLx + (doorLx > 0 ? -0.75 : 0.75);
  let flash = 0; const lw = F.L(lpx, lpq + 1.2), fl = s.light({ at: [lw[0], 2.4, lw[1]], color: C.violet, power: 0, range: 6, clip });
  F.draw(s, 'detail', (g) => { g.mat('cast', C.pewter); g.box(lpx - 0.06, 1.3, 0.16, lpx + 0.06, 1.46, 0.2); g.mat('diffuser', C.violet, { emissive: 2.0 }); g.cyl(lpx, 1.38, 0.2, 0.03, 0.02, { segs: 8 }); });
  s.every((dt) => { if (flash <= 0) return; flash -= dt; const on = Math.floor(flash * 3) % 2 === 0 && flash > 0 ? 1.4 : 0; fl.color[0] = 0.55 * on; fl.color[1] = 0.45 * on; fl.color[2] = 0.9 * on; });
  F.lamp(s, 'globe', 0, H, D * 0.42, { drop: 0.6, K: 4000, power: openNow ? 1.0 : 0.2, clip, range: 6.5 });
  runner(s, F, doorLx, 0.4, 0, cq - 0.6, C.pewter, 'felt');
  await tick();

  // ---- paths ----
  if (openNow) F.path(s, [[doorLx, -0.7], [doorLx, 1.0], [0, cq - 1.0], [0, bq - 0.7]], { width: 1.0 });
  if (openNow) F.path(s, [[0, cq - 1.0], [mx - bs * 0.7, (mq0 + mq1) / 2]], { width: 0.9 });

  // ---- things to do ----
  F.interact(s, 0, 1.4, bq - 1.6, { radius: 1.6, prompt: () => (open() ? 'Learn a sign' : 'The bright wall'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, ['The wall is lit for nobody. Open ' + spanWords(hours) + '.']); return; }
    const got = gm.flags.carillon_signs || (gm.flags.carillon_signs = {});
    const next = SIGNS.find((sg, i) => !got[SIGNS[(i + lot.seed) % 6][0]]) ? SIGNS[[0, 1, 2, 3, 4, 5].map((i) => (i + lot.seed) % 6).find((i) => !got[SIGNS[i][0]])] : SIGNS[(lot.seed + tally(gm, 'carillon_hands_again', 1)) % 6];
    const fresh = !got[next[0]]; got[next[0]] = true; custom(gm, 'The forty hands');
    const n = SIGNS.filter((sg) => got[sg[0]]).length;
    await say(gm, teacher, [(deaf ? signed(next[1] + '.') : next[1] + '.'), next[2], (deaf ? signed(next[3]) : next[3]), fresh ? 'You copy it until the teacher nods. You know ' + n + ' of the six.' : 'You know that one. The teacher makes you do it again anyway.']);
    persist(gm);
  } });
  F.interact(s, ox + bs * 0.4, 1.7, mq0 + 1.9, { radius: 1.0, priority: -0.05, prompt: 'Read the chart of the forty', onUse: (gm) => { custom(gm, 'The forty hands'); return say(gm, 'Choir hands, forty', ['"Stop, again, louder, softer, breathe, wait, late, early, yes, no, home, eat, water, tired, good, from the top..."', 'Every Carillon child learns them at school, so a choir can talk across a piece and a ringer across the bells.']); } });
  F.interact(s, ox + bs * 0.4, 1.6, mq0 + 3.1, { radius: 1.0, priority: -0.05, prompt: deaf ? 'Read the vote board' : 'Read the deaf club notice', onUse: async (gm) => {
    if (deaf) { find(gm, 'light-for-hands'); await say(gm, 'Brighter streets', ['"Hand quarters light their avenue and street 250 lux brighter for 17 hours a day."', '"2,930 square metres times 250 lux, at 250 lumens a watt, is about 2.9 kW. Seventeen hours: 50 kWh a day for the block. 0.017 a head, a ninth of a cup of coffee each."', '"You cannot read a hand in the dark. Vote on Booking Day."']); }
    else await say(gm, lot.name, ['"Deaf club, Fridays after supper. Cards. Hearing welcome if they keep up."', friday ? 'It is Friday, and the cards are already out on the big table.' : 'Below it: "Forty signs for the hearing, Tuesdays. Children free. Adults free. Patience not included."']);
  } });
  F.interact(s, lpx, 1.4, 0.5, { radius: 0.8, priority: 0.05, prompt: 'Press the lamp-push', onUse: async (gm) => {
    flash = 2.0; const c = F.L(lpx, 0.3); sfxAt(gm, s, 'lamp-click', c[0], 1.4, c[1], { vol: 0.4 });
    await say(gm, lot.name, ['The lamps in the room blink violet twice. Every head turns to the door.', deaf ? signed('Hello. Come in. Sit, we are on HOME.') : 'In a hand room the door has a lamp, not a bell.']);
  } });
  F.interact(s, ix, 1.4, dq + 0.2, { radius: 1.1, kind: 'talk', prompt: () => (open() ? (deaf ? 'Talk to the interpreter' : 'Talk to the teacher') : 'The interpreter\'s desk'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, ['A violet lamp, a pad, a card: "Interpreter, by booking. Clinic, court, namings."']); return; }
    const set = TALK[deaf ? 'hands' : kids ? 'lending' : 'lending'], k = tally(gm, 'carillon_hands_talk.' + info.key, 1) + Math.floor(hourOf(gm) / 3);
    if (deaf) await say(gm, speaker('The interpreter', 'peal'), ['I speak for ' + teacher.name + ', who teaches here.'].concat(set[(lot.seed + k) % set.length].map((l) => '"' + l + '"')));
    else await talk(set[(lot.seed + k) % set.length]);
  } });

  s.zoneBox({ id: lot.id, place: 'carillon-room-hands', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? (kids ? 'the children\'s class' : friday ? 'deaf club · cards' : 'the forty become four hundred') : 'shut till ' + spanWords(hours).split(' till ')[0]), ambience: 'quiet', cell: info.key, use: lot.use, front: lot.front });
  void shadeHex; void pickBy;
  M.done(rid + ' signs ' + F.signMs.toFixed(1) + ' ms');
}

registerLot('room.hands', buildHands);
export const place = { id: 'carillon-lots-rooms-hands', name: 'Carillon: the hand room', order: 2, always: true, build() {} };
