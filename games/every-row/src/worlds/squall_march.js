// Squall, Weather Row: the other end of the mile. Squall votes every year to keep the paddles that make its swell
// (wander-year.md, Day 103 and Method: Half-g waves; 15-canon.js, Squall), and votes for them by a mile. If the count is
// 71 to 29, the other end of the mile is 29 in every hundred of two hundred million: fifty eight million Squallers who
// would like the lake flat, and they are as much Squall as the surfers. This is their march, on the afternoon of the
// vote: four thousand of them down Tern Avenue with placards, into a court where the count board hangs and the other
// side is waiting along the terraces in sea blue. They lose every year and bring sandwiches.
//
// The flight begins low in the march at shoulder height, going spinward against it in the one lane the marshals keep
// clear, with the placards coming on overhead and a shopper crossing the march with bags; rises just over the
// heads (never to the gallery) until the avenue shows full under its bunting, teal ribs and orange main, to where its
// own ceiling hides the floor climbing round the drum; meets children running the other way with flags; turns slowly
// past the gallery, where the neighbours watch from the rail, some clapping, some with their arms folded, a few with
// blue cards; comes down into the march at head height for ten seconds, a little faster than it, past an old man whose
// card is a tally of his marches, a child on shoulders holding hers upside down, a surfer with a board, two friends
// sharing a flask across the argument, a band of five, a dog in a yellow coat; goes on low into the court, past the
// sandwich trestles and the rings of people eating on the floor, a sandwich handed over the rope to a heckler, the
// sleeper in his chair; then lifts to the count board and leaves through the O of the march's own banner, ONE DAY.
//
// y = 0 is the floor of deck 150 and of the court. Tern Avenue is cut through two decks (its nave 7 m high, a gallery
// on deck 151 at y = 4 along both sides); the court is cut up through six (y = 0 to 24).
//
// The sums, and what is drawn from them:
// - Deck 150 stands 3,000 - 4 x 149 = 2,404 m from the axis: 0.80 g. It moves at V = 0.0572 x 2,404 = 137.5 m/s.
//   Walking at u, you weigh 2u/V more going spinward and that much less going anti. The march goes at 0.7 m/s, so
//   going anti everyone weighs 1.0% less: seven hundred grams off a seventy kilo marcher. It is far enough already, so
//   the march goes anti, and a marshal's board says so. (The flight's first leg goes spinward against it.)
// - The paddles (wander-year.md, Method): a 1.5 m swell along a 500 m paddle line carries 0.5 to 1 MW, three hours a
//   day: 1.5 to 3 MWh a day. Shared by two hundred million that is 7.5 to 15 millionths of a kWh a head a day, against
//   a wallet of 21.6. It is not the kays, and a placard says so with the number on it. (1 MW is the park light of six
//   blocks at 160 kW a block, of the drum's sixty-odd thousand.)
// - 29 in a hundred of two hundred million is fifty eight million. The board shows last year's count, 71 to 29, and
//   the votes cast so far today, going up some four thousand a second (180 million votes over twelve hours of polls).
// - There is no wind in a drum: the air turns with it. So a banner is carried stretched between two poles, and hangs
//   dead. A flag on a staff stands out only while its bearer moves: heliox is 0.40 kg/m3 (drum-transport.md), so at the
//   march's 0.7 m/s the air pushes on a flag with 0.1 Pa, against the 0.3 N a square metre that a light silk flag weighs
//   at 0.8 g. It hangs some 18 degrees back from the staff, and that is all. A child running at 3.4 m/s meets 2.3 Pa,
//   seven times the flag's weight, and the flag streams nearly level. Both are drawn so.
// - The nave is 7 m high. From the eye the floor ahead climbs round the drum until the ceiling cuts it off, at about
//   (2R)^0.5 x ((H - e)^0.5 + H^0.5), some 345 m from shoulder height: the march runs on up the curve out of sight.
//   As drawn the march is some 3,400 people, about 0.6 a square metre over 14 m of nave for 380 m and on through the
//   court; the card's four thousand counts everyone who walked it in the afternoon.
// - The running children go spinward at 3.4 m/s, so they weigh 2u/V = 6.8/137.5, nearly 5%, more while they run.
// - The march keeps time with the flight. Seen through the last world's opening its clock is the time to the
//   crossing (negative, reaching nought as the flight comes through), so it is exactly where the flight expects it.
// - The march is some 3,400 kit people, too many to draw in full: everyone is sorted into bands along the avenue and
//   the court, and each band is drawn by the kit only while the flight is near it; the rest of the time it is a far
//   figure of some twenty triangles that walks the same line, shown only where the kit is not drawing that person.
//
// Invented here (the docs give Squall its swell, its paddles, its yearly vote "by a mile", its motto, Paddleside and
// Breakwater, and Gloaming's saying about it):
// - Tern Avenue, its nave and galleries, the court, its board and where they stand; that the vote's day has a march;
//   the Flat Water side, its colours (signal yellow and black) and the other side's sea blue; that the march goes on
//   past the board and out by the anti street
// - every placard, banner, notice and shop card, the sandwiches, the marshals and their sashes, the drum, the count of
//   votes cast so far, the polls' hours, and the count of 71 to 29 (the docs say only "by a mile")
// - the shops the kit fills in, and the trades and cards on them
// - every particular person: the old man and his sixty one marches, the child on shoulders, the surfer, the two
//   friends and their flask, the band and its tune, the dog and its coat, the shopper, the running children, the
//   heckler and the rope, the trestles and the rings of eaters, the sleeper and his slate, the gallery's watchers
import {
  Scene, Group, Mesh, ShaderMaterial, BufferGeometry, Float32BufferAttribute, CanvasTexture, NoColorSpace,
  LinearMipmapLinearFilter, LinearFilter, ClampToEdgeWrapping, Vector3, FrontSide,
} from 'three';
import { makePath } from '../core/path.js';
import { makeFrame, deckRadius, DEG } from '../kit/drum.js';
import { G, BEND_PARS, CLIP_PARS, CLIP_FRAG } from '../kit/mats.js';
import { makeDeck, finish, street, atrium, frontage, Run, PALETTES } from '../kit/deck.js';
import { SKIN, CLOTH, crowd, drifters } from '../kit/folk.js';
import { makeRng, smoothstep, clamp } from '../core/rng.js';
import { shade, mixc, rgb } from '../kit/geo.js';

// ---------------------------------------------------------------- the place
const DECK = 150;
// the court's floor, and where the avenue and the anti street meet it (flat metres in the frame of deck 150)
const CX0 = -34, CX1 = 34, CZ0 = -26, CZ1 = 26, DEPTH = 6, STEP = 2, STOREYS = 6;
const AV0 = CX1 + DEPTH, AV1 = 500;              // Tern Avenue runs spinward from the court's outer wall
const NAVE = 8, AISLE = 11, NAVE_H = 7, GAL = 4; // half widths of the nave and of the whole avenue; heights
const ST0 = CX0 - DEPTH, ST1 = -320, STW = 10;    // the anti street the march goes on into
const V = 0.7;                                   // the march's pace, m/s, anti
const KID = 3.4;                                 // children running with flags
const PRE = 16;                                  // seconds the march walks before the crossing (portal.openFor)

// the march's colours: signal yellow and black, and a good deal of everything else
const YELLOW = '#f2c21b', BLACK = '#1f1f1d', SEA = '#2f72b3';
const MARCH_TOPS = [YELLOW, YELLOW, YELLOW, '#e8b416', BLACK, BLACK, '#f0d04a', ...CLOTH];
const BLUE_TOPS = [SEA, SEA, SEA, '#3f86c6', '#24598f', '#5a9bd3', '#2a6aa0', ...CLOTH.slice(0, 6)];

// ---------------------------------------------------------------- the words
// Every placard in the march, front and back drawn from this list. Grounds: y yellow, k black, w white card,
// c cardboard, b sea blue (the other side, carried in the march by people who came anyway). Fonts: h hand, p painted
// capitals, i italic, s plain.
const MARCH_WORDS = [
  ['FLAT WATER', 'y', 'p'], ['THREE HOURS IS A LOT OF LAKE', 'y', 'h'], ['MY GRAN SWAM HERE', 'w', 'h'],
  ['IT IS NOT THE KAYS', 'k', 'p'], ['I JUST LIKE IT QUIET', 'c', 'h'], ['LET THE LAKE LIE DOWN', 'y', 'h'],
  ['ONE CALM HOUR. THAT IS ALL.', 'w', 'h'], ['SOME OF US FLOAT ON OUR BACKS', 'c', 'h'], ['A FLAT LAKE IS STILL A LAKE', 'y', 'p'],
  ['THE PADDLES CAN HAVE TUESDAYS', 'w', 'h'], ['SWIMMERS ARE SQUALL TOO', 'k', 'p'], ['FIFTY EIGHT MILLION OF US', 'y', 'p'],
  ['29 AND PROUD', 'k', 'p'], ['I WANT TO SEE THE FAR BANK IN IT', 'w', 'i'], ['LET THE SUNLINE SHOW IN THE LAKE', 'c', 'h'],
  ['I HAVE NEVER STOOD UP AND I NEVER WILL', 'y', 'h'], ['ELEVEN TRIES IS TEN TOO MANY', 'w', 'h'], ['SURFERS, PLEASE STOP WAVING', 'c', 'h'],
  ['WAVES ARE JUST WATER SHOWING OFF', 'y', 'h'], ['THE LAKE IS TIRED', 'k', 'h'], ['WE LOSE EVERY YEAR. WE ENJOY IT.', 'w', 'h'],
  ['SAME TIME NEXT YEAR', 'y', 'p'], ['THIRTY FOURTH MARCH. THIRTY FOURTH LOSS.', 'k', 'p'], ['STILL HERE', 'y', 'p'],
  ['FLAT IS A SHAPE TOO', 'c', 'h'], ['I CAME FOR THE SANDWICHES', 'w', 'h'], ['NOT SURE WHAT THIS IS. NICE WALK.', 'c', 'h'],
  ['I AM ONLY HERE FOR MY SISTER', 'w', 'h'], ['IS IT LUNCH YET', 'c', 'h'], ['ALSO THE LIFTS ON 150 ARE SLOW', 'w', 'h'],
  ['MORE BENCHES ON TERN AVENUE', 'y', 'h'], ['SOMEONE HAS MY LADDER', 'c', 'h'], ['JOIN THE DECK 150 CHOIR', 'w', 'i'],
  ['LOST: ONE BLUE GLOVE', 'w', 'h'], ['KEEP THE SWELL', 'b', 'p'], ['ACTUALLY I SURF', 'b', 'h'],
  ['I SURF BUT I MISS MY GRAN\'S LAKE', 'w', 'h'], ['BOTH, PLEASE', 'w', 'h'], ['SWELL ON EVEN DAYS. FLAT ON ODD.', 'y', 'h'],
  ['0.000015 KAYS A HEAD. WE KNOW.', 'k', 'p'], ['ANTI IS DOWNHILL', 'y', 'h'], ['STAND UP SLOWLY. OR NOT AT ALL.', 'w', 'h'],
  ['QUIET WATER FOR THE OLD', 'y', 'i'], ['LET THE CHILDREN SEE THEIR FACES IN IT', 'w', 'h'], ['TERN AVENUE SAYS FLAT', 'k', 'p'],
  ['GLOAMING SAYS WE WOULD PADDLE THE SUNLINE', 'c', 'h'], ['MY TEA GOES SIDEWAYS ENOUGH', 'w', 'h'], ['CALM', 'y', 'p'],
  ['NOBODY ASKED THE LAKE', 'c', 'h'], ['I WAS HERE LAST YEAR TOO', 'y', 'h'], ['LOSING SINCE BEFORE YOU WERE BORN', 'w', 'h'],
  ['A BATH IS NOT THE SAME', 'c', 'h'], ['WE WOULD LIKE A WORD WITH THE PADDLES', 'y', 'h'], ['SEE YOU AT THE COUNT', 'k', 'h'],
  ['MILLPOND. JUST SAYING.', 'w', 'i'], ['THREE HOURS. EVERY DAY. THINK ABOUT IT.', 'y', 'h'], ['LOWER THE PRICE OF TEA', 'c', 'h'],
];
// on the terraces, the side that wins
const BLUE_WORDS = [
  ['KEEP THE SWELL', 'b', 'p'], ['SURF OR SULK', 'b', 'p'], ['SEVENTY ONE PER CENT', 'b', 'p'], ['ELEVEN TRIES. WORTH IT.', 'b', 'h'],
  ['THE SWELL IS SQUALL', 'b', 'p'], ['SEE YOU NEXT YEAR', 'b', 'h'], ['WAVES OR NOTHING', 'b', 'p'], ['HELLO MUM', 'w', 'h'],
  ['SAVE US A SANDWICH', 'b', 'h'], ['GOOD WALK THOUGH', 'b', 'h'], ['THREE HOURS IS NOT ENOUGH', 'b', 'h'], ['STILL NOT THE KAYS', 'b', 'h'],
  ['WE ARE ALL SQUALL', 'w', 'p'], ['STAND UP SLOWLY', 'b', 'i'],
];
// held by the smallest marchers
const SMALL_WORDS = [['FLAT', 'y', 'h'], ['MY DAD MADE ME', 'w', 'h'], ['CALM PLEASE', 'c', 'h']];
// carried between two poles, and hung over the terrace rails
const BANNER_WORDS = [
  ['TERN AVENUE FLAT WATER SOCIETY', 'y', 'p'], ['THE TWENTY NINE PER CENT', 'k', 'p'],
  ['DECK 150 OPEN WATER SWIMMERS. CALM WATER, PLEASE.', 'w', 'p'], ['BREAKWATER FOR FLAT WATER', 'y', 'p'],
  ['PADDLESIDE AGAINST THE PADDLES', 'k', 'p'], ['WE LOST LAST YEAR. WE ARE BACK.', 'y', 'h'],
  ['KEEP THE SWELL', 'b', 'p'], ['SURF OR SULK', 'b', 'p'],
];
const GROUNDS = {
  y: { ground: YELLOW, ink: BLACK, edge: '#c99a12' }, k: { ground: BLACK, ink: YELLOW, edge: '#3a3a36' },
  w: { ground: '#efeadc', ink: '#1d1d1b', edge: '#d6d0c0' }, c: { ground: '#b8925e', ink: '#1d1a16', edge: '#8f6f45' },
  b: { ground: SEA, ink: '#f4f1e8', edge: '#245a8f' },
};
// some hands write in red or blue on a white card
const INKS_W = ['#1d1d1b', '#1d1d1b', '#b0281f', '#21508f', '#1d1d1b'];

// ---------------------------------------------------------------- the lettering: one canvas, painted by hand
// 2048 x 3072: eighty placards of 256 x 160, eight banners of 1024 x 192, the big banner at 2048 x 512, a white patch
// for everything that is only a colour. It is kept as painted (a plain texture) and turned into light in the shader.
const AW = 2048, AH = 3072, PW = 256, PH = 160, BWPX = 1024, BHPX = 192, BIG_Y = 2368, WHITE = [8, 2904, 48, 48];
const BIG_W = 20, BIG_H = 5;                     // the big banner, metres
const O_U = 2.95, O_V = 3.05, O_R1 = 1.75, O_R0 = 1.25;      // its O: centre (from the banner's top left) and radii, metres
const FONT = {
  h: (px) => `500 ${px}px 'Caveat', 'Segoe Print', cursive`,
  p: (px) => `500 ${px}px 'Barlow Condensed', 'Arial Narrow', Arial, sans-serif`,
  i: (px) => `italic 600 ${px}px 'Cormorant Garamond', Georgia, serif`,
  s: (px) => `500 ${px}px 'Barlow', 'Segoe UI', Arial, sans-serif`,
};
const sentence = (t) => t.charAt(0) + t.slice(1).toLowerCase().replace(/\bi\b/g, 'I').replace(/\b(squall|gloaming|tern|avenue|breakwater|paddleside)\b/g, (w) => w.charAt(0).toUpperCase() + w.slice(1));

// the words broken into n lines of about equal length
function breakLines(words, n) {
  const ws = words.split(' ');
  if (n <= 1 || ws.length < 2) return [words];
  const total = words.length, lines = [];
  let cur = '';
  for (const w of ws) {
    const next = cur ? cur + ' ' + w : w;
    if (cur && lines.length < n - 1 && next.length > total / n + 1.5) { lines.push(cur); cur = w; } else cur = next;
  }
  lines.push(cur);
  return lines;
}

// One placard or banner, lettered by hand into (x, y, w, h). spec: [words, ground, font]; rng makes each one its own.
function letter(cx, x, y, w, h, spec, rng, o = {}) {
  const g = GROUNDS[spec[1]], fk = spec[2];
  cx.save();
  cx.beginPath(); cx.rect(x, y, w, h); cx.clip();
  cx.fillStyle = g.ground; cx.fillRect(x, y, w, h);
  // the ground is never flat: brush strokes on a painted board, fibres and creases on card
  for (let i = 0; i < 14; i++) {
    cx.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
    if (spec[1] === 'c') cx.fillRect(x, y + rng() * h, w, 1 + rng() * 3);
    else cx.fillRect(x + rng() * w * 0.3, y + rng() * h, w * (0.4 + 0.6 * rng()), h * (0.03 + 0.08 * rng()));
  }
  if (spec[1] === 'c' && rng() < 0.5) { cx.strokeStyle = 'rgba(60,40,20,0.35)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x + w * rng(), y); cx.lineTo(x + w * rng(), y + h); cx.stroke(); }
  if (!spec[0]) { cx.restore(); return; }
  const ink = spec[1] === 'w' ? INKS_W[Math.floor(rng() * INKS_W.length)] : g.ink;
  const m = Math.min(w, h) * (o.margin || 0.09), aw = w - 2 * m, ah = h - 2 * m;
  // a border drawn round it by some, a hem on a banner
  if (o.hem) { cx.strokeStyle = 'rgba(0,0,0,0.25)'; cx.setLineDash([6, 5]); cx.lineWidth = 2; cx.strokeRect(x + 7, y + 7, w - 14, h - 14); cx.setLineDash([]); }
  else if (rng() < 0.3) { cx.strokeStyle = ink; cx.globalAlpha = 0.8; cx.lineWidth = 2.5 + 2 * rng(); cx.beginPath(); cx.moveTo(x + m * 0.5 + rng() * 3, y + m * 0.5); cx.lineTo(x + w - m * 0.5, y + m * 0.5 + rng() * 4); cx.lineTo(x + w - m * 0.5 - rng() * 3, y + h - m * 0.5); cx.lineTo(x + m * 0.5, y + h - m * 0.5 - rng() * 4); cx.closePath(); cx.stroke(); cx.globalAlpha = 1; }
  let text = spec[0];
  if (fk === 'i' || (fk === 'h' && rng() < 0.45)) text = sentence(text);
  // the number of lines that lets the letters be biggest
  let best = null;
  for (let n = 1; n <= 4; n++) {
    const lines = breakLines(text, n);
    if (lines.length !== n && n > 1) continue;
    cx.font = FONT[fk](100);
    const wide = Math.max(...lines.map((l) => cx.measureText(l).width)) * (fk === 'p' ? 1.06 : 1);
    const px = Math.min(aw / wide * 100, ah / (n * (fk === 'h' ? 0.95 : 1.05)));
    if (!best || px > best.px) best = { lines, px };
  }
  const px = best.px * (o.small ? 0.8 : 1), n = best.lines.length, lh = px * (fk === 'h' ? 0.95 : 1.05);
  cx.translate(x + w / 2, y + h / 2);
  cx.rotate((rng() - 0.5) * (o.hem ? 0.01 : 0.07));
  cx.textAlign = 'center'; cx.textBaseline = 'middle';
  cx.font = FONT[fk](px); cx.fillStyle = ink; cx.strokeStyle = ink; cx.lineJoin = 'round';
  const y0 = -lh * (n - 1) / 2 + (fk === 'h' ? px * 0.04 : px * 0.03);
  for (let i = 0; i < n; i++) {
    const yy = y0 + i * lh + (rng() - 0.5) * px * 0.05, xx = (rng() - 0.5) * aw * 0.03;
    if (fk === 'p') { cx.lineWidth = px * 0.05; cx.strokeText(best.lines[i], xx, yy); }      // painted capitals are heavier
    cx.fillText(best.lines[i], xx, yy);
    if (fk === 'h') { cx.globalAlpha = 0.5; cx.fillText(best.lines[i], xx + px * 0.012, yy + px * 0.01); cx.globalAlpha = 1; }      // a marker goes over its own line
  }
  // under the last line, sometimes, a line drawn twice for emphasis; and on the shortest, a flat line or a wave crossed out
  if (rng() < 0.22) { cx.lineWidth = px * 0.06; cx.beginPath(); cx.moveTo(-aw * 0.32, y0 + (n - 0.45) * lh); cx.quadraticCurveTo(0, y0 + (n - 0.38) * lh + px * 0.06, aw * 0.34, y0 + (n - 0.5) * lh); cx.stroke(); }
  cx.restore();
}

// a flat line, or a wave with a line through it, drawn small in a corner of some placards
function doodle(cx, x, y, w, h, kind, ink) {
  cx.save(); cx.strokeStyle = ink; cx.lineWidth = 4; cx.lineCap = 'round';
  const bx = x + w * 0.72, by = y + h * 0.8, s = w * 0.2;
  cx.beginPath();
  if (kind === 0) { cx.moveTo(bx, by); cx.lineTo(bx + s, by); }
  else { for (let i = 0; i <= 16; i++) { const t = i / 16; cx[i ? 'lineTo' : 'moveTo'](bx + t * s, by + Math.sin(t * Math.PI * 3) * h * 0.05); } cx.moveTo(bx - 2, by + h * 0.08); cx.lineTo(bx + s + 2, by - h * 0.08); }
  cx.stroke(); cx.restore();
}

// The big banner, strung across the court: FLAT WATER, and under it ONE DAY, its O cut out (the geometry leaves the
// hole; the ring of the letter is painted to match it exactly)
function paintBig(cx) {
  const k = AW / BIG_W, y = BIG_Y, rng = makeRng('big banner');
  cx.save();
  cx.fillStyle = YELLOW; cx.fillRect(0, y, AW, BIG_W * k / 4);
  for (let i = 0; i < 40; i++) { cx.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'; cx.fillRect(rng() * AW, y, 2 + rng() * 30, 512); }
  for (const yy of [y + 10, y + 502]) { cx.strokeStyle = 'rgba(0,0,0,0.3)'; cx.setLineDash([10, 8]); cx.lineWidth = 3; cx.beginPath(); cx.moveTo(0, yy); cx.lineTo(AW, yy); cx.stroke(); }
  cx.setLineDash([]);
  cx.fillStyle = BLACK; cx.strokeStyle = BLACK; cx.textBaseline = 'middle'; cx.textAlign = 'center';
  cx.font = FONT.p(86); cx.lineWidth = 4; cx.strokeText('THE FLAT WATER MARCH SAYS', AW / 2, y + 0.68 * k); cx.fillText('THE FLAT WATER MARCH SAYS', AW / 2, y + 0.68 * k);
  // the O
  cx.beginPath(); cx.arc(O_U * k, y + O_V * k, O_R1 * k, 0, Math.PI * 2); cx.arc(O_U * k, y + O_V * k, O_R0 * k, 0, Math.PI * 2, true); cx.fill('evenodd');
  // the rest of the words, their capitals as tall as the O
  const cap = 2 * O_R1 * k, base = y + (O_V + O_R1) * k, left = (O_U + O_R1 + 0.35) * k, right = AW - 0.9 * k;
  cx.font = FONT.p(cap / 0.7); cx.textAlign = 'left'; cx.textBaseline = 'alphabetic';
  const wd = cx.measureText('NE DAY').width, sx = Math.min(1, (right - left) / wd);
  cx.translate(left, base); cx.scale(sx, 1); cx.lineWidth = cap * 0.03; cx.strokeText('NE DAY', 0, 0); cx.fillText('NE DAY', 0, 0);
  cx.restore();
}

// An old man's card: a tally of the marches he has walked, a gate of five for every five years, the newest stroke in
// a fresher marker. Sixty one.
const TALLY = 61;
function paintTally(cx, x, y) {
  const rng = makeRng('tally'), w = PW - 4, h = PH - 4, x0 = x + 2, y0 = y + 2;
  cx.save();
  cx.fillStyle = '#c9a874'; cx.fillRect(x0, y0, w, h);
  for (let i = 0; i < 18; i++) { cx.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(60,40,20,0.1)'; cx.fillRect(x0, y0 + rng() * h, w, 1 + rng() * 3); }
  // taped on, and taped again
  cx.fillStyle = 'rgba(240,235,215,0.55)'; cx.fillRect(x0 + 6, y0 + 4, 26, 10); cx.fillRect(x0 + w - 34, y0 + h - 14, 28, 9);
  cx.fillStyle = '#2a2118'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.font = FONT.h(30);
  cx.fillText('Me, every year', x0 + w / 2, y0 + 20);
  const gw = 38, gh = 30, cols = 6, left = x0 + (w - cols * gw) / 2 + 4;
  cx.lineCap = 'round';
  for (let g = 0; g * 5 < TALLY; g++) {
    const gx = left + (g % cols) * gw, gy = y0 + 44 + Math.floor(g / cols) * (gh + 7), n = Math.min(5, TALLY - g * 5);
    const fade = 0.45 + 0.55 * (g / (TALLY / 5));
    for (let i = 0; i < n; i++) {
      cx.strokeStyle = g * 5 + i === TALLY - 1 ? '#1a3f8f' : `rgba(30,24,18,${fade})`; cx.lineWidth = 3.2;
      cx.beginPath();
      if (i < 4) { const sx = gx + i * 6.5 + (rng() - 0.5) * 1.5; cx.moveTo(sx, gy + (rng() - 0.5) * 2); cx.lineTo(sx + (rng() - 0.5) * 2, gy + gh); }
      else { cx.moveTo(gx - 4, gy + gh - 4); cx.lineTo(gx + 25, gy + 4); }
      cx.stroke();
    }
  }
  cx.restore();
  return { ground: 'c', uv: [(x + 4) / AW, (y + 4) / AH, (x + PW - 4) / AW, (y + PH - 4) / AH] };
}

// Paints everything onto the canvas, a few milliseconds at a time. Returns the layout: where each placard's words are.
function* paintAtlas(cx, clk) {
  const rng = makeRng('placards'), cells = [], banners = [];
  cx.fillStyle = '#808080'; cx.fillRect(0, 0, AW, AH);
  cx.fillStyle = '#ffffff'; cx.fillRect(WHITE[0] - 8, WHITE[1] - 8, WHITE[2] + 16, WHITE[3] + 16);
  const all = [...MARCH_WORDS.map((s) => ['m', s]), ...BLUE_WORDS.map((s) => ['b', s]), ...SMALL_WORDS.map((s) => ['s', s]), ...'ykwcb'.split('').map((k) => ['blank', ['', k, 'h']])];
  for (let i = 0; i < all.length; i++) {
    const [kind, s] = all[i], x = (i % 8) * PW, y = Math.floor(i / 8) * PH;
    letter(cx, x + 2, y + 2, PW - 4, PH - 4, s, rng.fork(i), { small: kind === 's' });
    if (s[0] && s[0].split(' ').length <= 2 && i % 3 === 0) doodle(cx, x, y, PW, PH, i % 2, GROUNDS[s[1]].ink);
    cells.push({ kind, words: s[0], ground: s[1], uv: [(x + 4) / AW, (y + 4) / AH, (x + PW - 4) / AW, (y + PH - 4) / AH] });
    if (clk.due()) { yield 'march: lettering placards'; clk.go(); }
  }
  yield 'march: placards lettered';
  for (let i = 0; i < BANNER_WORDS.length; i++) {
    const s = BANNER_WORDS[i], x = (i % 2) * BWPX, y = 1600 + Math.floor(i / 2) * BHPX;
    letter(cx, x + 3, y + 3, BWPX - 6, BHPX - 6, s, makeRng('banner' + i), { hem: true, margin: 0.14 });
    banners.push({ words: s[0], ground: s[1], uv: [(x + 4) / AW, (y + 4) / AH, (x + BWPX - 4) / AW, (y + BHPX - 4) / AH] });
    if (clk.due()) { yield 'march: lettering banners'; clk.go(); }
  }
  yield 'march: banners lettered';
  paintBig(cx);
  yield 'march: the big banner';
  // three cards of particular people, in the strip at the foot
  const own = {}, at = (i) => [256 * (i + 1), 2900];
  { const [x, y] = at(0); own.tally = paintTally(cx, x, y); }
  { const [x, y] = at(1); letter(cx, x + 2, y + 2, PW - 4, PH - 4, ['FLAT WATER PLEASE', 'w', 'h'], makeRng('child card')); own.child = { ground: 'w', uv: [(x + 4) / AW, (y + 4) / AH, (x + PW - 4) / AW, (y + PH - 4) / AH] }; }
  { const [x, y] = at(2); letter(cx, x + 2, y + 2, PW - 4, PH - 4, ['KEEP THE SWELL', 'b', 'h'], makeRng('small blue card')); own.blue = { ground: 'b', uv: [(x + 4) / AW, (y + 4) / AH, (x + PW - 4) / AW, (y + PH - 4) / AH] }; }
  yield 'march: three cards';
  return { cells, banners, own, white: [(WHITE[0] + WHITE[2] / 2) / AW, (WHITE[1] + WHITE[3] / 2) / AH] };
}

// ---------------------------------------------------------------- things carried: one mesh, moved in its shader
// Placards, banners, flags, sashes, the drum, a pram: everything the march carries goes along with it at the march's
// pace (aVel x the march's clock), rocks a little about the line of march, and bobs with the step. Things at rest
// (the blue placards at the rails, the big banner, the board's frame) are the same with no velocity.
const CARRY_VERT = /* glsl */`
attribute vec3 aBase;     // the pivot: the hands, where a stick is held
attribute vec3 aVel;      // m/s
attribute vec4 aMove;     // rock (radians), rate, phase, bob (m)
attribute vec3 aWave;     // cloth: how far this vertex ripples, where along the cloth it is, how fast the ripple runs
attribute vec3 aCol;
attribute vec2 aLife;     // the march's seconds between which it is there at all
attribute vec4 aOsc;      // a part that swings to and fro: how far (x, y, z), and how fast
uniform float uTime; uniform float uNear;
${BEND_PARS}
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec2 vUv; varying vec3 vCol;
void main() {
  vec3 o = position - aBase, n = normal;
  o *= step(aLife.x, uTime) * step(uTime, aLife.y);
  o += aOsc.xyz * sin(uTime * aOsc.w + aMove.z);
  if (uNear > 0.0) {
    // a figure drawn this simply only where the kit's own people have handed over to it
    vec3 bb = aBase + aVel * uTime, bn = vec3(0.0, 1.0, 0.0);
    kBend(bb, bn);
    if (distance((modelMatrix * vec4(bb, 1.0)).xyz, cameraPosition) < uNear) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  }
  float a = aMove.x * sin(uTime * aMove.y + aMove.z), ca = cos(a), sa = sin(a);
  o = vec3(o.x, o.y * ca - o.z * sa, o.y * sa + o.z * ca);
  n = vec3(n.x, n.y * ca - n.z * sa, n.y * sa + n.z * ca);
  if (aWave.x > 0.0) o.z += aWave.x * sin(aWave.y * 6.0 - uTime * aWave.z + aMove.z * 5.0);
  vec3 p = aBase + o + aVel * uTime;
  p.y += aMove.w * abs(sin(uTime * 3.3 + aMove.z * 4.0));
  vF = p; vFN = n; vUv = uv; vCol = aCol;
  kBend(p, n);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vW = wp.xyz; vN = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const carryFrag = (rig) => /* glsl */`
${CLIP_PARS}
uniform sampler2D tAtlas; uniform float uGlow;
varying vec3 vW; varying vec3 vN; varying vec3 vF; varying vec3 vFN; varying vec2 vUv; varying vec3 vCol;
${rig.glsl}
void main() {
  ${CLIP_FRAG}
  vec3 N = normalize(vN), FN = normalize(vFN);
  if (!gl_FrontFacing) { N = -N; FN = -FN; }
  vec3 t = texture2D(tAtlas, vUv).rgb;
  t = mix(t / 12.92, pow((t + 0.055) / 1.055, vec3(2.4)), step(0.04045, t));
  // card and cloth pass a little light: lit partly as if they faced up
  vec3 up = kUp(vW);
  vec3 c = t * vCol * kLight(vW, normalize(mix(N, up, 0.25)), vF, normalize(mix(FN, vec3(0.0, 1.0, 0.0), 0.25))) + t * vCol * uGlow;
  gl_FragColor = vec4(kAir(c, vW), 1.0);
}`;

const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul3 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit3 = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const along = (p, ...terms) => { let q = p; for (let i = 0; i < terms.length; i += 2) q = add3(q, mul3(terms[i], terms[i + 1])); return q; };
const UP = [0, 1, 0];

class Carry {
  constructor(white) {
    this.white = white;
    // (kept in typed arrays that double as they fill: the march carries some forty thousand triangles)
    this.sizes = { position: 3, normal: 3, uv: 2, aBase: 3, aVel: 3, aMove: 4, aWave: 3, aCol: 3, aLife: 2, aOsc: 4 };
    this.O = [0, 0, 0, 0];
    this.a = {}; this.cap = 4096; this.n = 0;
    for (const k in this.sizes) this.a[k] = new Float32Array(this.cap * this.sizes[k]);
    this.L = [-1e5, 1e5];
    this.item([0, 0, 0]);
  }
  /** what the faces drawn next belong to: a pivot, a velocity, and how they rock and bob */
  item(base, vel = [0, 0, 0], move = [0, 0, 0, 0]) { this.B = base; this.Vv = vel; this.M = move; this.O = [0, 0, 0, 0]; return this; }
  /** what is drawn next swings by (dx, dy, dz) at rate (radians a second); osc() with nothing stops it */
  osc(dx = 0, dy = 0, dz = 0, rate = 0) { this.O = [dx, dy, dz, rate]; return this; }
  get tris() { return this.n / 3; }
  grow() {
    this.cap *= 2;
    for (const k in this.sizes) { const b = new Float32Array(this.cap * this.sizes[k]); b.set(this.a[k]); this.a[k] = b; }
  }
  // one triangle; uvs: three [u, v] or null for the white patch; waves: three [amp, s, rate] or null
  tri(p, q, r, col, uvs, waves) {
    if (this.n + 3 > this.cap) this.grow();
    const n = unit3(cross3(sub3(q, p), sub3(r, p))), c = rgb(col), A = this.a, B = this.B, Vv = this.Vv, M = this.M, L = this.L;
    for (let i = 0; i < 3; i++) {
      const v = i === 0 ? p : i === 1 ? q : r, j = this.n++, t = uvs ? uvs[i] : this.white;
      A.position[j * 3] = v[0]; A.position[j * 3 + 1] = v[1]; A.position[j * 3 + 2] = v[2];
      A.normal[j * 3] = n[0]; A.normal[j * 3 + 1] = n[1]; A.normal[j * 3 + 2] = n[2];
      A.uv[j * 2] = t[0]; A.uv[j * 2 + 1] = t[1];
      A.aBase[j * 3] = B[0]; A.aBase[j * 3 + 1] = B[1]; A.aBase[j * 3 + 2] = B[2];
      A.aVel[j * 3] = Vv[0]; A.aVel[j * 3 + 1] = Vv[1]; A.aVel[j * 3 + 2] = Vv[2];
      A.aMove[j * 4] = M[0]; A.aMove[j * 4 + 1] = M[1]; A.aMove[j * 4 + 2] = M[2]; A.aMove[j * 4 + 3] = M[3];
      if (waves) { const w = waves[i]; A.aWave[j * 3] = w[0]; A.aWave[j * 3 + 1] = w[1]; A.aWave[j * 3 + 2] = w[2]; }
      A.aCol[j * 3] = c[0]; A.aCol[j * 3 + 1] = c[1]; A.aCol[j * 3 + 2] = c[2];
      A.aLife[j * 2] = L[0]; A.aLife[j * 2 + 1] = L[1];
      A.aOsc[j * 4] = this.O[0]; A.aOsc[j * 4 + 1] = this.O[1]; A.aOsc[j * 4 + 2] = this.O[2]; A.aOsc[j * 4 + 3] = this.O[3];
    }
  }
  // a quad, corners counter-clockwise seen from its front
  quad(p, q, r, s, col, uvs, waves) { this.tri(p, q, r, col, uvs && [uvs[0], uvs[1], uvs[2]], waves && [waves[0], waves[1], waves[2]]); this.tri(p, r, s, col, uvs && [uvs[0], uvs[2], uvs[3]], waves && [waves[0], waves[2], waves[3]]); }
  // a square rod from a to b
  rod(a, b, r, col) {
    const d = unit3(sub3(b, a)), s = unit3(Math.abs(d[1]) > 0.9 ? cross3(d, [1, 0, 0]) : cross3(d, UP)), t = cross3(d, s);
    const ring = (o) => [add3(o, add3(mul3(s, r), mul3(t, r))), add3(o, add3(mul3(s, -r), mul3(t, r))), add3(o, add3(mul3(s, -r), mul3(t, -r))), add3(o, add3(mul3(s, r), mul3(t, -r)))];
    const A = ring(a), B = ring(b);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; this.quad(A[i], A[j], B[j], B[i], col); }
  }
  // an upright board: centre C, facing F (horizontal), w across, h high; front and back lettered from two uv rects
  board(C, F, w, h, front, back, edge, thick = 0.016, colF = '#ffffff', colB = '#ffffff') {
    const R = [F[2], 0, -F[0]], t = thick / 2;
    const P = (a, b, c) => along(C, R, a, UP, b, F, c);
    const uv = (r) => [[r[0], r[3]], [r[2], r[3]], [r[2], r[1]], [r[0], r[1]]];
    this.quad(P(-w / 2, -h / 2, t), P(w / 2, -h / 2, t), P(w / 2, h / 2, t), P(-w / 2, h / 2, t), colF, front ? uv(front) : null);
    this.quad(P(w / 2, -h / 2, -t), P(-w / 2, -h / 2, -t), P(-w / 2, h / 2, -t), P(w / 2, h / 2, -t), colB, back ? uv(back) : null);
    this.quad(P(-w / 2, h / 2, t), P(w / 2, h / 2, t), P(w / 2, h / 2, -t), P(-w / 2, h / 2, -t), edge);
    this.quad(P(w / 2, -h / 2, t), P(w / 2, -h / 2, -t), P(w / 2, h / 2, -t), P(w / 2, h / 2, t), edge);
    this.quad(P(-w / 2, -h / 2, -t), P(-w / 2, -h / 2, t), P(-w / 2, h / 2, t), P(-w / 2, h / 2, -t), edge);
  }
  // a box, axis aligned in flat co-ordinates
  box(x0, y0, z0, x1, y1, z1, col) {
    const c = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0];
    this.quad(c(0, 1, 0), c(0, 1, 1), c(1, 1, 1), c(1, 1, 0), col);           // top
    this.quad(c(0, 0, 1), c(0, 0, 0), c(1, 0, 0), c(1, 0, 1), col);           // bottom
    this.quad(c(0, 0, 0), c(0, 1, 0), c(1, 1, 0), c(1, 0, 0), shade(col, 0.92));  // -z
    this.quad(c(1, 0, 1), c(1, 1, 1), c(0, 1, 1), c(0, 0, 1), shade(col, 0.92));  // +z
    this.quad(c(0, 0, 1), c(0, 1, 1), c(0, 1, 0), c(0, 0, 0), shade(col, 0.85));  // -x
    this.quad(c(1, 0, 0), c(1, 1, 0), c(1, 1, 1), c(1, 0, 1), shade(col, 0.85));  // +x
  }
  mesh(rig, frame, tex, clock, glow = 0, near = 0) {
    const g = new BufferGeometry(), A = this.a;
    for (const k in this.sizes) g.setAttribute(k, new Float32BufferAttribute(A[k].subarray(0, this.n * this.sizes[k]), this.sizes[k]));
    const mat = new ShaderMaterial({
      uniforms: { ...rig.uniforms, uClip: G.uClip, uTime: clock, uBend: { value: new Vector3(frame.a0, frame.z0, frame.floorR) }, tAtlas: { value: tex }, uGlow: { value: glow }, uNear: { value: near } },
      vertexShader: CARRY_VERT, fragmentShader: carryFrag(rig), side: FrontSide,
    });
    const m = new Mesh(g, mat);
    m.frustumCulled = false;
    return m;
  }
}

// ---------------------------------------------------------------- Tern Avenue
// A nave 16 m wide and two decks high, a gallery on deck 151 along each side over an aisle, and the fronts of both
// decks behind them. Its ceiling has deep ribs every twelve metres on the gallery's columns, two rows of lamp panels,
// the warm loop and a water main.
function* avenue(deck, rng) {
  const pal = deck.pal, k = deck.glowK, run = new Run(0, 0, 0, 0);
  const floorCol = '#6c7378', aisleCol = '#7d8387', soffit = '#c3d0cc', ceil = '#c4d6d1', rib = '#2f6f78';
  // Squall's weather on the gallery fronts, bay by bay: storm teal, slate, sea, and now and then the sunline's amber
  const FASCIA = ['#2f6f78', '#3b5a73', '#2f6f78', '#4f86a0', '#3b5a73', '#c98f2e'];
  // (the first two metres are under the court's first terrace, which crosses the avenue's mouth like a bridge: only
  // the floor and the terrace's underside are the avenue's there)
  const cuts = [AV0, AV0 + 2];
  for (let u = AV0 + 10; u < AV1; u += 8) cuts.push(u);
  cuts.push(AV1);
  for (let i = 0; i < cuts.length - 1; i++) {
    const u0 = cuts[i], u1 = cuts[i + 1], P = deck.pen(run, (u0 + u1) / 2, 'av'), g = P.g, mouth = i === 0, slab = FASCIA[i % FASCIA.length];
    P.f.tint(0.5).floor(u0, -NAVE, u1, NAVE, 0, floorCol, { emit: 0.75 });
    P.f.tint(1).floor(u0, NAVE, u1, AISLE + 0.3, 0, aisleCol, { emit: 0.6 }).floor(u0, -AISLE - 0.3, u1, -NAVE, 0, aisleCol, { emit: 0.6 }).tint(0);
    // a band of darker setts down the middle of the nave, where the trolley's rails would be on any other day
    P.f.tint(0.5).floor(u0, -0.45, u1, 0.45, 0.004, shade(floorCol, 0.82), { emit: 0.5 }).tint(0);
    if (mouth) {
      g.floor(u0, -AISLE - 0.3, u1, AISLE + 0.3, GAL - 1.0, soffit, { down: true, emit: 0.18 });
      g.quad([u1, GAL - 1.0, AISLE + 0.3], [u1, GAL - 1.0, -AISLE - 0.3], [u1, GAL, -AISLE - 0.3], [u1, GAL, AISLE + 0.3], '#2f6f78');
      // and under the court's first terrace, where the march goes in: the sunline's amber in bands, lamps across
      for (let z = -AISLE; z < AISLE - 0.01; z += 2) g.floor(AV0 - DEPTH + 0.05, z, u1, z + 2, GAL - 1.03, Math.round(z / 2) % 2 ? '#e7b84a' : '#f0cf6e', { down: true, emit: 0.55 });
      for (const x of [AV0 - 4.5, AV0 - 1.5]) { g.floor(x - 0.2, -AISLE + 1, x + 0.2, AISLE - 1, GAL - 1.06, '#fff4e0', { down: true, emit: 4 * k }); deck.glow([{ p: [x, GAL - 1.15, -4], color: '#fff0d8', power: 1.2 * k, size: 0.8 }, { p: [x, GAL - 1.15, 4], color: '#fff0d8', power: 1.2 * k, size: 0.8 }]); }
      P.done();
      continue;
    }
    P.f.tint(1).floor(u0, NAVE, u1, AISLE + 0.3, GAL, aisleCol, { emit: 0.5 }).floor(u0, -AISLE - 0.3, u1, -NAVE, GAL, aisleCol, { emit: 0.5 }).tint(0);
    for (const sd of [-1, 1]) {
      const zi = sd * NAVE, zo = sd * AISLE;
      g.floor(u0, Math.min(zi, zo), u1, Math.max(zi, zo), GAL - 1.0, soffit, { down: true, emit: 0.18 });
      // the gallery's slab edge, and its balustrade: a low wall with a rail on it
      const face = (y0, y1, z, c) => (sd < 0 ? g.quad([u0, y0, z], [u1, y0, z], [u1, y1, z], [u0, y1, z], c) : g.quad([u1, y0, z], [u0, y0, z], [u0, y1, z], [u1, y1, z], c));
      face(GAL - 1.0, GAL, zi, slab);
      face(GAL - 1.0, GAL - 0.9, zi - sd * 0.004, YELLOW);
      // and its rail: a kerb, glass, posts, a rail on top
      g.box(u0, GAL, Math.min(zi, zi + sd * 0.16), u1, GAL + 0.14, Math.max(zi, zi + sd * 0.16), shade(slab, 0.85), { skip: 'b' });
      g.box(u0, GAL + 0.95, Math.min(zi - sd * 0.02, zi + sd * 0.18), u1, GAL + 1.02, Math.max(zi - sd * 0.02, zi + sd * 0.18), '#3d4549');
      for (let x = u0 + 0.75; x < u1; x += 1.5) g.box(x - 0.025, GAL + 0.14, zi + sd * 0.06, x + 0.025, GAL + 0.95, zi + sd * 0.11, '#4a5256', { skip: 'tb' });
      const zg = zi + sd * 0.08;
      if (sd < 0) P.gl.quad([u0, GAL + 0.14, zg], [u1, GAL + 0.14, zg], [u1, GAL + 0.95, zg], [u0, GAL + 0.95, zg], pal.glass);
      else P.gl.quad([u1, GAL + 0.14, zg], [u0, GAL + 0.14, zg], [u0, GAL + 0.95, zg], [u1, GAL + 0.95, zg], pal.glass);
    }
    g.floor(u0, -AISLE - 0.3, u1, AISLE + 0.3, NAVE_H, ceil, { down: true, emit: 0.26 * k });
    // the air main down the middle, in the buoys' orange
    g.box(u0, NAVE_H - 0.72, -0.42, u1, NAVE_H - 0.02, 0.42, '#d9603f', { skip: 't' });
    // the warm loop and a main, along the ceiling over the gallery's edge
    for (const sd of [-1, 1]) {
      const z = sd * (NAVE + 0.9);
      g.box(u0, NAVE_H - 0.32, z - 0.14, u1, NAVE_H - 0.06, z + 0.14, '#a8553a', { skip: 't' });
      g.box(u0, NAVE_H - 0.26, z + sd * 0.4 - 0.09, u1, NAVE_H - 0.08, z + sd * 0.4 + 0.09, pal.metal, { skip: 't' });
    }
    P.done();
    if (deck.clk.due()) { yield 'march: avenue'; deck.clk.go(); }
  }
  // piers under the galleries every six metres, columns over them every twelve, and the ribs the columns carry
  for (let x = AV0 + 3; x < AV1; x += 6) {
    const P = deck.pen(run, x, 'av'), g = P.g, big = Math.round((x - AV0 - 3) / 6) % 2 === 0;
    for (const sd of [-1, 1]) {
      const z = sd * (NAVE + 0.2);
      g.box(x - 0.24, 0, z - 0.24, x + 0.24, GAL - 1.0, z + 0.24, '#5d8a8f', { skip: 't' });
      g.box(x - 0.3, 0, z - 0.3, x + 0.3, 0.35, z + 0.3, '#9da2a3', { skip: 'b' });
      if (big) {
        g.box(x - 0.2, GAL + 1.0, z - 0.2, x + 0.2, NAVE_H, z + 0.2, '#5d8a8f', { skip: 'tb' });
        // the haunch where the rib leaves the column
        g.box(x - 0.18, NAVE_H - 1.2, Math.min(z, z - sd * 1.3), x + 0.18, NAVE_H - 0.55, Math.max(z, z - sd * 1.3), rib, { skip: 't' });
      }
    }
    if (big) g.box(x - 0.18, NAVE_H - 0.62, -AISLE, x + 0.18, NAVE_H, AISLE, rib, { skip: 't' });
    P.done();
  }
  yield 'march: piers';
  // lamps: two rows of panels down the nave; panels under the gallery slabs; and over the gallery walks
  const lampX = [];
  for (let x = AV0 + 6; x < AV1 - 2; x += 6) lampX.push(x);
  const P = deck.pen(run, 0, 'av');
  for (const x of lampX) {
    const Q = deck.pen(run, x, 'av');
    // (long troughs, bay to bay, hung under the ceiling: a lit strip in a teal case)
    for (const z of [-3.6, 3.6]) {
      Q.g.floor(x - 2.5, z - 0.2, x + 2.5, z + 0.2, NAVE_H - 0.36, '#f6f4ee', { down: true, emit: 4.4 * k });
      for (const s of [-1, 1]) Q.g.box(x - 2.55, NAVE_H - 0.42, z + s * 0.2 - 0.03, x + 2.55, NAVE_H - 0.02, z + s * 0.2 + 0.03, '#2f6f78', { skip: 't' });
      deck.glow([{ p: [x, NAVE_H - 0.42, z], color: '#fff6e8', power: 2.2 * k, size: 1.1 }]);
    }
    for (const z of [-9.6, 9.6]) {
      Q.g.floor(x - 0.5, z - 0.18, x + 0.5, z + 0.18, GAL - 1.03, '#fff2dc', { down: true, emit: 4 * k });
      Q.g.floor(x - 0.5, z - 0.18, x + 0.5, z + 0.18, NAVE_H - 0.03, '#fff2dc', { down: true, emit: 3.6 * k });
      deck.glow([{ p: [x, GAL - 1.08, z], color: '#ffe9cc', power: 1.5 * k, size: 0.6 }]);
    }
    Q.done();
  }
  P.done();
  deck.lattice({ origin: [lampX[0], NAVE_H - 0.1, -3.6], spacing: [6, 7.2], count: [lampX.length, 2], color: '#f7f3ea', power: 1.25, reach: 7.5, drop: (NAVE_H - 0.1) / 0.75 + 0.05 });
  deck.lattice({ origin: [lampX[0], GAL - 1.08, -9.6], spacing: [6, 19.2], count: [lampX.length, 2], storeys: 2, rise: GAL, color: '#fff0dc', power: 0.85, reach: 3.6, drop: 3.9 });
  yield 'march: lamps';
  // the far end, round the drum out of sight
  { const Q = deck.pen(run, AV1, 'av'); Q.g.quad([AV1, 0, -AISLE], [AV1, 0, AISLE], [AV1, NAVE_H, AISLE], [AV1, NAVE_H, -AISLE], '#c9ccc9'); Q.done(); }

  // the fronts, both decks, both sides
  const near = (x0, x1) => ({ from: x0, to: x1 });
  const rows = {};
  const fill = { mix: { shop: 2, home: 1.4, wall: 0.35, stall: 0.3 }, lit: 0.85, awnings: 0.35, blades: 0.45, numbers: 12 };
  const galFill = { mix: { home: 2, shop: 1, wall: 0.3 }, lit: 0.7, awnings: 0.2, blades: 0.4, numbers: 300 };
  const given = {
    back: [
      { ...near(46, 52), kind: 'shop', name: 'Broth', sub: ['With sea lettuce', 'Marchers 0.4'], goods: 'pots', awning: [YELLOW, '#2a2a28'], lit: 1, open: true },
      { ...near(52, 56), kind: 'wall', notice: ['The vote', 'Today, eight till eight.', 'The count at nine,', 'in the Court.'], bench: true },
      { ...near(56, 62), kind: 'shop', name: 'Boards mended', sub: ['This shop surfs.', 'Sandwiches half price', 'to marchers anyway.'], goods: 'none', awning: false, blade: 'Boards', ground: SEA, ink: '#f4f1e8', lit: 1 },
      { ...near(62, 68), kind: 'shop', name: 'Tea', goods: 'tea', awning: true, lit: 1, open: true },
      { ...near(74, 78), kind: 'wall', notice: ['Swell hour', 'Today, as every day,', 'noon till three.', 'Boards at Paddleside.'], bench: false },
      { ...near(84, 90), kind: 'shop', name: 'Shut for the march', sub: ['Back after the count.', 'Probably.'], goods: 'books', awning: false, blade: false, lit: 0.5, open: false },
      { ...near(96, 100), kind: 'stair', sub: 'Up 151, down 149' },
    ],
    front: [
      { ...near(44, 50), kind: 'shop', name: 'Pastry', goods: 'bread', awning: true, lit: 1, open: true },
      { ...near(50, 56), kind: 'stall', name: 'Placards mended', goods: 'paper', lit: 1 },
      { ...near(56, 60), kind: 'wall', notice: ['Tern Avenue', 'The march leaves at two', 'and goes anti.', 'It is far enough already.'], noticeStyle: 'chalk', bench: true },
      { ...near(60, 66), kind: 'shop', name: 'Swimming things', sub: ['Caps, goggles', 'and flat water', 'when we get it.'], goods: 'cloth', awning: [SEA, '#efeadc'], lit: 1 },
      { ...near(72, 76), kind: 'stair', sub: 'Up 151, down 149' },
      { ...near(80, 86), kind: 'shop', name: 'Lamps', goods: 'lamps', lit: 1 },
      { ...near(90, 94), kind: 'wall', notice: ['Lost', 'One blue glove,', 'last year, here.', 'Still hoping.'], bench: false },
    ],
  };
  const sides = [['back', AISLE, 0, fill, given.back], ['front', -AISLE, 2, fill, given.front]];
  for (const [nm, z, turn, f, fr] of sides) {
    const r = new Run(0, 0, z, turn);
    rows[nm] = yield* frontage(deck, r, { from: r.u(AV0), to: r.u(AV1), height: GAL - 1.0, fronts: fr, fill: f, part: 'avf' });
    const rg = new Run(0, GAL, z, turn);
    rows[nm + 'G'] = yield* frontage(deck, rg, { from: rg.u(AV0 + 2), to: rg.u(AV1), height: NAVE_H - GAL, fronts: [], fill: galFill, part: 'avg' });
  }
  // its name, on the piers at the court's end
  for (const sd of [-1, 1]) deck.sign(['Tern Avenue', 'Deck 150'], { at: [AV0 + 3, 2.1, sd * (NAVE + 0.2) - sd * 0.25], n: [0, -sd], w: 0.9, h: 0.5, style: 'plate', font: 'cond', font2: 'serif', head: true });
  return rows;
}

// ---------------------------------------------------------------- the march
// Everyone in it walks anti at V, as one body, on the march's own clock (see update()). The kit walks a line and
// starts it over every aDrift.w seconds; given a loop far longer than anyone watches (LOOP) and a phase well inside
// it, a walker simply walks: where they are at clock c is start + velocity x c. The phase is spread so that no two
// keep step.
const LOOP = 4000;
function marcher(deck, list, x, z, o = {}) {
  const ph = o.phase === undefined ? 0.1 + 0.75 * (((Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1 + 1) % 1) : o.phase;
  const sp = o.speed || V, y = o.y || 0, loop = o.loop || LOOP;
  const it = {
    p: [x + sp * ph * loop, y, z], yaw: -Math.PI / 2, drift: [-sp, 0, 0, loop], phase: ph,
    color: o.color, child: !!o.child, pose: o.pose, skin: o.skin, scale: o.scale || (o.child ? 1 : 0.94 + 0.12 * (((x * 7.31 + z * 3.7) % 1 + 1) % 1)),
  };
  list.push(it);
  return it;
}

// Lay out the marchers at the march's clock 0, then keep a lane clear wherever the camera is low enough to meet them.
// marchers: [{ x, z, child, top, carry }] carry: what they may carry ('any', 'none'), decided by the camera.
function* layMarch(deck, path, rng) {
  const out = [], dk = clamp(deck.density, 0.6, 1.2);
  const lanes = [];
  for (let z = -6.75; z <= 6.76; z += 0.9) lanes.push(z);
  const front = lanes.map(() => 9 + rng.f(-4, 4));                 // where each outer file's head is in the court at clock 0
  for (let li = 0; li < lanes.length; li++) {
    const zl = lanes[li], inner = Math.abs(zl) < 3.4;
    const end = inner ? -58 : front[li];
    for (let x = 420 + rng.f(0, 1.6); x > end; x -= rng.f(1.3, 2.2) / Math.min(1, dk)) {
      if (rng() < 0.035 || (x > 230 && rng() < 0.3)) continue;
      const z = zl + rng.f(-0.2, 0.2), xx = x + rng.f(-0.3, 0.3);
      if (xx < ST0 + 0.5 && Math.abs(z) > STW / 2 - 1.3) continue;    // the anti street is narrower than the nave
      out.push({ x: xx, z, child: rng() < 0.11, top: MARCH_TOPS[Math.floor(rng() * MARCH_TOPS.length)], carry: 'any' });
    }
    if (deck.clk.due()) { yield 'march: laid out'; deck.clk.go(); }
  }
  // the camera, wherever it is low: a marcher at x0 when the clock reads 0 is at x0 - V t at the flight's second t
  const cam = [];
  for (let t = 0; t <= path.duration; t += 0.2) { const p = path.flat(t); if (p.y < 4.3) cam.push([t, p.x, p.y, p.z]); }
  let lo = 1e9, hi = -1e9;
  for (const [t, cx] of cam) { lo = Math.min(lo, cx + V * t); hi = Math.max(hi, cx + V * t); }
  const near = (m, r, dz, ymax) => {
    if (m.x < lo - 2 || m.x > hi + 2) return false;
    for (const [t, cx, cy, cz] of cam) {
      if (cy > ymax || Math.abs(m.z - cz) > dz) continue;
      const lo = m.x - V * t - r, hi = m.x - V * t + r;
      if (cx > lo && cx < hi) return true;
    }
    return false;
  };
  const kept = [];
  for (const m of out) {
    if (near(m, 1.0, 1.05, 2.7)) continue;                         // nobody walks into the lens
    if (near(m, 1.3, 1.2, 3.6)) m.carry = 'none';                  // no placard over the lane
    else if (near(m, 1.5, 2.0, 3.6)) m.carry = 'high';             // and beside it, held high
    if (m.carry === 'any' && near(m, 1.5, 1.6, 4.3)) m.carry = 'noflag';      // and no flag
    kept.push(m);
    if (deck.clk.due()) { yield 'march: a lane for the camera'; deck.clk.go(); }
  }
  kept.near = near;
  return kept;
}

// What the march carries, as built at clock 0 for someone at (x, z) facing anti (-x). Each piece moves at -V.
const WOOD = '#8a6a45', MOVE = (rng, rock, bob) => [rock * rng.f(0.6, 1.2), rng.f(1.4, 2.6), rng() * 6.283, bob];
function placard(C, rng, x, z, front, back, o = {}) {
  const F0 = o.F || [-1, 0, 0], R0 = [F0[2], 0, -F0[0]], y0 = o.y0 || 0;
  const side = rng() < 0.5 ? -1 : 1, a = rng.f(-0.22, 0.22), ca = Math.cos(a), sa = Math.sin(a), F = [F0[0] * ca + F0[2] * sa, 0, -F0[0] * sa + F0[2] * ca];
  const w = o.w || rng.f(0.5, 0.82), h = w / 1.615, low = !o.w && !o.high && rng() < 0.12;
  const yb = o.y || (low ? 1.42 : rng.f(2.1, 2.5)), vel = o.vel || [-V, 0, 0];
  const H = along([x, y0 + 1.0, z], F0, 0.3, R0, side * 0.1), B = along([x, y0 + yb, z], F0, 0.36, R0, side * 0.04 + rng.f(-0.05, 0.05));
  C.item(H, vel, MOVE(rng, o.rock === undefined ? 0.07 : o.rock, 0.025));
  const k = rng.f(0.86, 1.04), tint = [k, k, k * rng.f(0.95, 1.0)];
  C.board(B, F, w, h, front.uv, back.uv, GROUNDS[front.ground].edge, 0.016, tint, tint);
  if (!low) C.rod([H[0], H[1] - 0.12, H[2]], along(B, UP, -h / 2 + 0.04, F, -0.022), 0.014, WOOD);
}
// a flag on a staff: honest about the air (see the sums at the top). theta is how far it stands out from the staff
function flag(C, rng, x, z, theta, o = {}) {
  const y0 = o.y0 || 0, vel = o.vel || [-V, 0, 0], top = (o.top || 2.9) + y0, L = o.len || 0.85, hh = o.hoist || 0.55, sx = x - 0.12;
  const H = [x - 0.22, (o.hand || 0.95) + y0, z];
  C.item(H, vel, MOVE(rng, 0.03, 0.025));
  C.rod([H[0], H[1] - 0.1, z], [sx, top + 0.06, z], 0.013, '#5a4a3a');
  const d = [Math.sin(theta), -Math.cos(theta)], amp = o.amp || 0.03, rate = o.rate || 3;
  const P = (s, v) => [sx + d[0] * L * s, top - hh * v + d[1] * L * s, z];
  const half = (v0, v1, col) => {
    const q = [P(0, v1), P(1, v1), P(1, v0), P(0, v0)], w = [[0, 0, rate], [amp, 1, rate], [amp, 1, rate], [0, 0, rate]];
    C.quad(q[0], q[1], q[2], q[3], col, null, w); C.quad(q[3], q[2], q[1], q[0], col, null, [w[3], w[2], w[1], w[0]]);
  };
  half(0, 0.5, o.colA || YELLOW); half(0.5, 1, o.colB || BLACK);
}
// a banner between two poles, carried by two people at z0 and z1: it hangs as it is stretched, and no more
function banner2(C, rng, x, z0, z1, front, back) {
  const w = Math.abs(z1 - z0) - 0.06, h = w / 5.33, zc = (z0 + z1) / 2, top = 2.62;
  C.item([x - 0.28, 0.95, zc], [-V, 0, 0], MOVE(rng, 0.012, 0.02));
  for (const z of [z0, z1]) C.rod([x - 0.28, 0.85, z], [x - 0.22, top + 0.12, z], 0.016, WOOD);
  C.board([x - 0.22, top - h / 2, zc], [-1, 0, 0], w, h, front.uv, back.uv, GROUNDS[front.ground].edge, 0.008);
  C.rod([x - 0.22, top + 0.01, z0], [x - 0.22, top + 0.01, z1], 0.012, WOOD);
}
// a bass drum on the drummer's chest, its heads to either side
function drum(C, rng, x, z) {
  C.item([x - 0.3, 1.05, z], [-V, 0, 0], [0.01, 2, rng() * 6.28, 0.03]);
  const c = [x - 0.36, 1.04, z], r = 0.34, d = 0.17, n = 14, P = (i, s) => { const a = (i / n) * Math.PI * 2; return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, c[2] + s * d]; };
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    C.quad(P(i, -1), P(j, -1), P(j, 1), P(i, 1), i % 2 ? '#a8281e' : '#b8322a');
    C.tri([c[0], c[1], c[2] + d], P(i, 1), P(j, 1), '#efe7d2'); C.tri([c[0], c[1], c[2] - d], P(j, -1), P(i, -1), '#efe7d2');
  }
  for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = P(i, s), b = P(j, s); C.quad(a, b, add3(b, [0, 0, -s * 0.035]), add3(a, [0, 0, -s * 0.035]), '#d9c27a'); }
}
// a pram pushed ahead
function pram(C, rng, x, z, col) {
  C.item([x - 0.3, 1.0, z], [-V, 0, 0], [0, 1, 0, 0.01]);
  C.box(x - 1.2, 0.36, z - 0.27, x - 0.6, 0.78, z + 0.27, col);
  C.box(x - 0.86, 0.78, z - 0.27, x - 0.58, 1.02, z + 0.27, shade(col, 0.8));
  C.rod([x - 0.6, 0.8, z], [x - 0.3, 1.0, z], 0.014, '#3a3b3c');
  for (const [wx, wz] of [[-1.12, -0.26], [-1.12, 0.26], [-0.68, -0.26], [-0.68, 0.26]]) C.box(x + wx - 0.11, 0.02, z + wz - 0.02, x + wx + 0.11, 0.24, z + wz + 0.02, '#2a2a2a');
}
// a marshal's sash, over a black top: left shoulder to right hip, front and back. (Figure space: facing +z, its left +x;
// turned to face anti, (lx, ly, lz) is at (x - lz, ly, z + lx).)
function sash(C, x, z, vel) {
  C.item([x, 1, z], vel, [0, 1, 0, 0]);
  const W = (lx, ly, lz) => [x - lz, ly, z + lx];
  for (const s of [1, -1]) {
    const a = W(0.16 * s, 1.38, 0.128 * s), b = W(-0.13 * s, 0.95, 0.134 * s), d = [0, -0.1, 0];
    C.quad(add3(a, d), add3(b, d), b, a, '#f7cf2a'); C.quad(a, b, add3(b, d), add3(a, d), '#f7cf2a');
  }
}

// ---------------------------------------------------------------- particular people, and what they have with them
// (all built at clock 0 for someone at (x, z) facing anti, moving at vel)
const BRASS = '#d8b25a', SKIN_OF = (i) => SKIN[i % SKIN.length];
// a flat cap
function cap(C, x, y, z, vel, col) {
  C.item([x, y, z], vel, [0, 1, 0, 0]);
  C.box(x - 0.09, y, z - 0.09, x + 0.08, y + 0.055, z + 0.09, col);
  C.box(x - 0.16, y, z - 0.08, x - 0.08, y + 0.02, z + 0.08, shade(col, 0.85));
}
// a surfboard carried under the arm, on its edge, nose forward: a flat outline both sides and a rail round it
function surfboard(C, x, z, vel) {
  C.item([x, 1.0, z], vel, [0.03, 1.8, 1.2, 0.02]);
  const L = 2.05, W = 0.52, yc = 1.02, n = 14, pts = [];
  for (let i = 0; i <= n; i++) {
    const s = i / n, u = -L / 2 + s * L, half = W / 2 * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.85)), 0.7);
    pts.push([u, half]);
  }
  const top = pts.map(([u, hh]) => [x + u, yc + hh, z]), bot = pts.map(([u, hh]) => [x + u, yc - hh, z]);
  const t = 0.035, off = (p, d) => [p[0], p[1], p[2] + d];
  for (let i = 0; i < n; i++) {
    for (const [d, col] of [[t, '#f1ead2'], [-t, '#eadfbf']]) {
      const a = off(top[i], d), b = off(top[i + 1], d), c = off(bot[i + 1], d), e = off(bot[i], d);
      if (d > 0) C.quad(e, c, b, a, col); else C.quad(a, b, c, e, col);
    }
    C.quad(off(top[i], t), off(top[i + 1], t), off(top[i + 1], -t), off(top[i], -t), '#d9cfae');
    C.quad(off(bot[i + 1], t), off(bot[i], t), off(bot[i], -t), off(bot[i + 1], -t), '#d9cfae');
  }
  // a stripe of the sea down it, both faces
  for (const d of [t + 0.002, -t - 0.002]) {
    const a = [x - 0.7, yc - 0.035, z + d], b = [x + 0.75, yc - 0.035, z + d], c = [x + 0.75, yc + 0.035, z + d], e = [x - 0.7, yc + 0.035, z + d];
    if (d > 0) C.quad(a, b, c, e, SEA); else C.quad(e, c, b, a, SEA);
  }
}
// a flask, handed to and fro between two people (z0 and z1), a cup on it
function flask(C, x, z0, z1, vel) {
  const zc = (z0 + z1) / 2;
  C.item([x - 0.28, 1.12, zc], vel, [0, 1, 0.3, 0.01]).osc(0, 0.02, (z1 - z0) * 0.32, 0.9);
  const c = [x - 0.3, 1.1, zc], r = 0.045, h = 0.26, n = 8, P = (i, y, rr = r) => { const a = (i / n) * Math.PI * 2; return [c[0] + Math.cos(a) * rr, y, c[2] + Math.sin(a) * rr]; };
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    C.quad(P(i, c[1]), P(j, c[1]), P(j, c[1] + h), P(i, c[1] + h), i % 2 ? '#7c2a2a' : '#8f3330');
    C.quad(P(i, c[1] + h), P(j, c[1] + h), P(j, c[1] + h + 0.05, r * 1.08), P(i, c[1] + h + 0.05, r * 1.08), '#c9c3b5');
    C.tri([c[0], c[1] + h + 0.05, c[2]], P(j, c[1] + h + 0.05, r * 1.08), P(i, c[1] + h + 0.05, r * 1.08), '#d8d2c4');
  }
  C.osc();
}
// a badge on the chest: a small blue disc, on someone facing (fx, fz)
function badge(C, x, y, z, fx, fz, vel) {
  C.item([x, y, z], vel, [0, 1, 0, 0]);
  const R = [fz, 0, -fx], c = [x + fx * 0.135, y, z + fz * 0.135], n = 8;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
    const p = (a) => along(c, R, Math.cos(a) * 0.04, UP, Math.sin(a) * 0.04);
    C.tri(c, p(a1), p(a0), SEA); C.tri(c, p(a0), p(a1), SEA);
  }
}
// brass: a cone from a to b, radii ra and rb
function cone(C, a, b, ra, rb, col, n = 8) {
  const d = unit3(sub3(b, a)), s = unit3(Math.abs(d[1]) > 0.9 ? cross3(d, [1, 0, 0]) : cross3(d, UP)), t = cross3(d, s);
  const P = (o, r, i) => { const q = (i / n) * Math.PI * 2; return add3(o, add3(mul3(s, Math.cos(q) * r), mul3(t, Math.sin(q) * r))); };
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; C.quad(P(a, ra, i), P(a, ra, j), P(b, rb, j), P(b, rb, i), col); C.quad(P(b, rb, i), P(b, rb, j), P(a, ra, j), P(a, ra, i), shade(col, 0.7)); }
}
// The band, five abreast: trombone (its slide going), cornet, tuba, side drum, clarinet. Caps in yellow.
function band(C, x, zs, vel, rng) {
  const [zt, zc, zu, zd, zl] = zs;
  // trombone: the bell by the left shoulder, the slide out in front of the mouth, going in and out
  C.item([x, 1.5, zt], vel, [0, 1, 0, 0.012]);
  cone(C, [x - 0.15, 1.5, zt + 0.12], [x - 0.75, 1.5, zt + 0.12], 0.016, 0.11, BRASS, 10);
  C.rod([x - 0.15, 1.5, zt + 0.12], [x + 0.05, 1.5, zt + 0.06], 0.009, BRASS);
  C.rod([x + 0.05, 1.5, zt + 0.06], [x - 0.12, 1.53, zt], 0.009, BRASS);
  C.rod([x - 0.12, 1.53, zt], [x - 0.5, 1.53, zt], 0.008, BRASS); C.rod([x - 0.12, 1.45, zt], [x - 0.5, 1.45, zt], 0.008, BRASS);
  C.item([x, 1.5, zt], vel, [0, 1, 0, 0.012]).osc(-0.2, 0, 0, 4.4);
  C.rod([x - 0.45, 1.53, zt], [x - 0.98, 1.53, zt], 0.011, '#e3c46e'); C.rod([x - 0.45, 1.45, zt], [x - 0.98, 1.45, zt], 0.011, '#e3c46e');
  C.rod([x - 0.98, 1.535, zt], [x - 0.98, 1.445, zt], 0.012, '#e3c46e');
  C.osc();
  // cornet
  C.item([x, 1.48, zc], vel, [0.02, 2.2, 1, 0.012]);
  C.rod([x - 0.12, 1.5, zc], [x - 0.3, 1.47, zc], 0.012, BRASS); cone(C, [x - 0.3, 1.47, zc], [x - 0.48, 1.45, zc], 0.02, 0.06, BRASS);
  C.box(x - 0.3, 1.43, zc - 0.04, x - 0.18, 1.5, zc + 0.04, BRASS);
  // tuba: a coil held in front of the body, the bell up
  C.item([x, 1.2, zu], vel, [0, 1, 0, 0.015]);
  const tc = [x - 0.3, 1.15, zu];
  for (let i = 0; i < 10; i++) { const a0 = (i / 10) * Math.PI * 2, a1 = ((i + 1) / 10) * Math.PI * 2; C.rod([tc[0], tc[1] + Math.sin(a0) * 0.22, tc[2] + Math.cos(a0) * 0.22], [tc[0], tc[1] + Math.sin(a1) * 0.22, tc[2] + Math.cos(a1) * 0.22], 0.05, BRASS); }
  cone(C, [tc[0], tc[1] + 0.18, tc[2] + 0.15], [tc[0] - 0.05, tc[1] + 0.62, tc[2] + 0.2], 0.06, 0.24, BRASS, 12);
  // side drum at the hip, two sticks going
  C.item([x, 0.85, zd], vel, [0.01, 2, 2, 0.02]);
  const dc = [x - 0.3, 0.85, zd + 0.12], dn = 10, dP = (i, y) => { const a = (i / dn) * Math.PI * 2; return [dc[0] + Math.cos(a) * 0.19, y, dc[2] + Math.sin(a) * 0.19]; };
  for (let i = 0; i < dn; i++) { const j = (i + 1) % dn; C.quad(dP(i, 0.76), dP(j, 0.76), dP(j, 0.92), dP(i, 0.92), i % 2 ? '#24598f' : '#d9d2bf'); C.tri([dc[0], 0.92, dc[2]], dP(j, 0.92), dP(i, 0.92), '#efe8d6'); }
  for (const [s, ph] of [[-1, 0], [1, Math.PI]]) {
    C.item([x, 0.85, zd], vel, [0, 1, ph, 0]).osc(0, 0.09, 0, 13);
    C.rod([x - 0.12, 1.0, zd + s * 0.12], [x - 0.34, 1.0, zd + 0.12 + s * 0.06], 0.008, '#e8dcc0');
  }
  C.osc();
  // clarinet, down from the mouth
  C.item([x, 1.45, zl], vel, [0.02, 1.7, 2.5, 0.012]);
  C.rod([x - 0.16, 1.52, zl], [x - 0.5, 1.0, zl], 0.014, '#1c1c1c'); cone(C, [x - 0.47, 1.05, zl], [x - 0.53, 0.96, zl], 0.016, 0.04, '#1c1c1c');
  // the caps
  for (const z of zs) cap(C, x - 0.01, 1.6, z, vel, YELLOW);
}
// A dog in a yellow coat, on a lead from someone at (x, zh)
function dog(C, x, z, zh, vel) {
  C.item([x, 0.4, z], vel, [0, 1, 0, 0.02]);
  const brown = '#7a5634', dark = '#4f3722';
  C.box(x - 0.32, 0.3, z - 0.11, x + 0.22, 0.5, z + 0.11, brown);                  // body
  C.box(x - 0.3, 0.34, z - 0.125, x + 0.12, 0.53, z + 0.125, YELLOW);              // the coat
  C.box(x - 0.08, 0.34, z - 0.127, x + 0.0, 0.53, z + 0.127, BLACK);               // its band
  C.box(x - 0.44, 0.44, z - 0.075, x - 0.28, 0.6, z + 0.075, brown);               // head
  C.box(x - 0.54, 0.45, z - 0.05, x - 0.43, 0.53, z + 0.05, dark);                 // muzzle
  for (const s of [-1, 1]) C.box(x - 0.36, 0.56, z + s * 0.05 - 0.025, x - 0.31, 0.66, z + s * 0.05 + 0.025, dark);      // ears
  C.rod([x + 0.21, 0.47, z], [x + 0.36, 0.6, z], 0.018, brown);                    // tail
  // legs, in pairs out of step
  for (const [lx, s, ph] of [[-0.24, -1, 0], [-0.24, 1, Math.PI], [0.14, -1, Math.PI], [0.14, 1, 0]]) {
    C.item([x, 0.4, z], vel, [0, 1, ph, 0]).osc(0.06, 0, 0, 9);
    C.box(x + lx - 0.03, 0.0, z + s * 0.065 - 0.03, x + lx + 0.03, 0.32, z + s * 0.065 + 0.03, brown);
  }
  C.osc();
  C.item([x, 0.4, z], vel, [0, 1, 0, 0.02]);
  C.rod([x - 0.3, 0.52, z], [x - 0.12, 0.92, zh - Math.sign(zh - z) * 0.2], 0.006, '#b0281f');
}
// shopping: two bags, a loaf out of one and leeks out of the other, carried at the sides by someone walking +z
function shopping(C, x, z, vel) {
  C.item([x, 0.7, z], vel, [0.04, 4, 0, 0.015]);
  for (const s of [-1, 1]) {
    const bx = x + s * 0.27, col = s < 0 ? '#e9e1cf' : '#3f6f5a';
    C.box(bx - 0.07, 0.38, z - 0.17, bx + 0.07, 0.74, z + 0.17, col);
    C.rod([bx, 0.74, z - 0.1], [bx, 0.84, z], 0.008, shade(col, 0.7)); C.rod([bx, 0.84, z], [bx, 0.74, z + 0.1], 0.008, shade(col, 0.7));
    if (s < 0) C.rod([bx, 0.6, z - 0.05], [bx + 0.03, 0.98, z - 0.12], 0.035, '#c98f4a');
    else for (const dz of [-0.06, 0, 0.05]) C.rod([bx, 0.6, z + dz], [bx - 0.02, 0.95, z + dz * 2], 0.018, dz ? '#7da04a' : '#e8e8d8');
  }
}
// someone at a rail: clapping (hands meeting in front of the chest), or arms folded. f: which way they face
function clapper(C, x, y, z, f, col, skin, rng) {
  const R = [f[1], 0, -f[0]], c = [x + f[0] * 0.2, y + 1.22, z + f[1] * 0.2], ph = rng() * 6.28, rate = rng.f(10, 13);
  for (const s of [-1, 1]) {
    C.item(c, [0, 0, 0], [0, 1, ph, 0]).osc(-s * R[0] * 0.07, 0, -s * R[2] * 0.07, rate);
    const hc = along(c, R, s * 0.085), el = along([x, y + 1.06, z], R, s * 0.2, [f[0], 0, f[1]], 0.06);
    C.box(hc[0] - 0.04, hc[1] - 0.05, hc[2] - 0.04, hc[0] + 0.04, hc[1] + 0.05, hc[2] + 0.04, skin);
    C.rod(el, along(hc, R, -s * 0.02, UP, -0.03), 0.035, col);
  }
  C.osc();
}
function folded(C, x, y, z, f, col, skin) {
  const R = [f[1], 0, -f[0]], F3 = [f[0], 0, f[1]];
  C.item([x, y + 1.15, z]);
  const a = along([x, y + 1.13, z], F3, 0.17, R, -0.17), b = along([x, y + 1.13, z], F3, 0.17, R, 0.17);
  C.rod(a, b, 0.05, shade(col, 0.95));
  C.rod(along(a, UP, 0.07, F3, -0.02), along(b, UP, 0.07, F3, -0.02), 0.045, col);
  for (const s of [-1, 1]) { const h = along([x, y + 1.18, z], F3, 0.15, R, s * 0.13); C.box(h[0] - 0.035, h[1] - 0.035, h[2] - 0.035, h[0] + 0.035, h[1] + 0.035, h[2] + 0.035, skin); }
  for (const s of [-1, 1]) C.rod(along([x, y + 1.33, z], R, s * 0.2), along([x, y + 1.13, z], F3, 0.12, R, s * 0.19), 0.04, col);
}

// Where the particular people are when the march's clock reads 0 (x, z): the flight comes down into the march at
// about 28 s and overtakes them one by one, a little faster than they walk, between 30 and 40 s
const SP = { old: [88.6, 3.3], shoulders: [87.2, 6.0], surf: [85.8, 3.0], friends: [84.2, 2.5], band: [82.6, 3.4], dog: [81.0, 5.85] };
// the shopper: crosses the march at SHOP_X (march's x at clock 0), from SHOP_Z0 at clock 0, at SHOP_V; gone into a shop at SHOP_GONE
const SHOP_X = 75, SHOP_Z0 = -6.35, SHOP_V = 1.1, SHOP_GONE = 15.5;
function* dressSpecial(deck, C, atlas, special, rng) {
  const P = deck.pacers, vel = [-V, 0, 0], own = atlas.own;
  const flip = (c) => ({ ground: c.ground, uv: [c.uv[2], c.uv[3], c.uv[0], c.uv[1]] });
  const who = (x, z, o) => { const it = marcher(deck, P, x, z, o); if (o.cast) { it.cast = o.cast; it.kind = o.kind || 'stand'; it.look = o.look; } if (o.yaw !== undefined) it.yaw = o.yaw; return it; };
  for (const q of special) {
    const { x, z } = q, si = Math.floor(rng() * SKIN.length);
    if (q.kind === 'old') {
      // sixty one marches: his card says so, a stroke a year, the newest in blue
      who(x, z, { color: '#6b6f5a', skin: SKIN_OF(si), cast: 'a1', look: [si, 8, 1], scale: 0.93 });
      placard(C, rng, x, z, own.tally, own.tally, { w: 0.62, y: 2.0, rock: 0.025 });
      C.item([x, 0.9, z], vel, [0, 1, 0, 0]); C.rod([x - 0.2, 0.86, z - 0.24], [x - 0.42, 0.0, z - 0.27], 0.013, '#3b2a1c');
      cap(C, x - 0.01, 1.5, z, vel, '#6b5a44');
    } else if (q.kind === 'shoulders') {
      who(x, z, { color: '#3f8a7a', skin: SKIN_OF(si) });
      marcher(deck, P, x + 0.1, z, { pose: 'sit', scale: 0.55, y: 1.6, color: '#d9603f', skin: SKIN_OF(si + 1) });
      const c = flip(own.child);
      placard(C, rng, x + 0.2, z, c, c, { w: 0.42, y: 2.48, rock: 0.16 });
    } else if (q.kind === 'surf') {
      // in a wetsuit, the board under the arm on the flight's side
      who(x, z, { color: BLACK, skin: SKIN_OF(si), cast: 'b1', look: [si, 2, 3] });
      surfboard(C, x, z + 0.3, vel);
    } else if (q.kind === 'yellow') {
      // (turned to her friend, on the march's side of her; the flask goes between them)
      who(x, z, { color: YELLOW, skin: SKIN_OF(si), yaw: -Math.PI / 2 - 0.5 });
      flask(C, x - 0.05, z - 0.12, z - 0.68, vel);
    } else if (q.kind === 'badge') {
      const yaw = -Math.PI / 2 + 0.5;
      who(x, z, { color: '#8c8577', skin: SKIN_OF(si), cast: 'b2', look: [si, 4, 2], yaw });
      badge(C, x, 1.3, z, Math.sin(yaw), Math.cos(yaw), vel);
    } else if (q.kind === 'band') {
      who(x, z, { color: '#2f5d3a', skin: SKIN_OF(si), cast: q.i % 2 ? 'a2' : 'a1', look: [si, Math.floor(rng() * 4), 0] });
      if (q.i === 0) band(C, x, [0, 1, 2, 3, 4].map((i) => z - i * 0.9), vel, rng);
    } else if (q.kind === 'owner') {
      who(x, z, { color: '#a34b86', skin: SKIN_OF(si) });
      dog(C, x - 0.3, z - 0.6, z, vel);
    }
  }
  yield 'march: particular people';
}

// Give the march its people and what they carry. Placards are dealt out down the march in turn from a shuffled
// list, so that within twenty metres of anyone no two fronts say the same thing.
function* dressMarch(deck, C, atlas, kept, rng, path) {
  const P = deck.pacers, cells = atlas.cells;
  const march = cells.filter((c) => c.kind === 'm'), blue = cells.filter((c) => c.kind === 'b'), small = cells.filter((c) => c.kind === 's');
  const blank = {}; for (const c of cells) if (c.kind === 'blank') blank[c.ground] = c;
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = b[i]; b[i] = b[j]; b[j] = t; } return b; };
  const fronts = shuffle(march), backs = shuffle(march);
  let fi = 0, bi = 0, nPlac = 0, nFlag = 0;
  const backOf = (f) => {
    if (rng() < 0.3) return blank[f.ground];
    for (let i = 0; i < backs.length; i++) { const c = backs[bi++ % backs.length]; if (c.ground === f.ground && c !== f) return c; }
    return blank[f.ground];
  };
  // the things placed by hand first, and the marchers who would stand in them taken out
  const placed = [];
  const byX = new Map();
  for (const m of kept) { const k = Math.floor(m.x); if (!byX.has(k)) byX.set(k, []); byX.get(k).push(m); }
  const clearOf = (x, z, r) => { for (let k = Math.floor(x - r); k <= Math.floor(x + r); k++) for (const m of byX.get(k) || []) if (!m.gone && Math.abs(m.x - x) < r && Math.abs(m.z - z) < r) m.gone = true; };
  const probe = (x, z) => kept.near({ x, z }, 1.3, 1.45, 3.6) || shopLane(x, z, 1.2);
  // somebody with their shopping, out of a shop on the front side and straight across the march to the back, at the
  // march's x SHOP_X when the clock reads 0: whoever would walk into them is not there
  const shopLane = (x, z, r) => { const t = (z - SHOP_Z0) / SHOP_V; return t > -PRE - 2 && t < 18 && Math.abs(x - (SHOP_X + V * t)) < r; };
  for (const m of kept) if (shopLane(m.x, m.z, 0.75)) m.gone = true;
  // the particular people, where the flight comes down into the march: room made for each
  const special = [];
  const own = (x, z, r, o) => { clearOf(x, z, r); special.push({ x, z, ...o }); };
  own(SP.old[0], SP.old[1], 0.8, { kind: 'old' });
  own(SP.shoulders[0], SP.shoulders[1], 0.8, { kind: 'shoulders' });
  own(SP.surf[0], SP.surf[1], 0.8, { kind: 'surf' }); clearOf(SP.surf[0] - 0.7, SP.surf[1] + 0.3, 0.6); clearOf(SP.surf[0] + 0.7, SP.surf[1] + 0.3, 0.6);
  own(SP.friends[0], SP.friends[1], 0.75, { kind: 'badge' }); own(SP.friends[0] + 0.1, SP.friends[1] + 0.8, 0.75, { kind: 'yellow' });
  for (let i = 0; i < 5; i++) own(SP.band[0], SP.band[1] - i * 0.9, 0.75, { kind: 'band', i });
  own(SP.dog[0], SP.dog[1] + 0.6, 0.75, { kind: 'owner' }); clearOf(SP.dog[0] - 0.3, SP.dog[1], 0.6);
  for (const q of special) for (const m of kept) if (!m.gone && Math.abs(m.x - q.x) < 3 && Math.abs(m.z - q.z) < 1.6 && m.carry !== 'none') m.carry = 'low';
  // banners between two poles, every sixteen metres or so
  for (let x = 47 + rng.f(0, 6); x < 410; x += rng.f(12, 20)) {
    const zc = rng.f(-4.8, 4.8), z0 = zc - 1.55, z1 = zc + 1.55;
    if (probe(x, z0) || probe(x, zc) || probe(x, z1)) continue;
    for (let z = z0; z <= z1 + 0.01; z += 0.5) clearOf(x, z, 0.75);
    const bw = atlas.banners[Math.floor(rng() * 6)], bb = atlas.banners[Math.floor(rng() * 6)];
    banner2(C, rng, x, z0, z1, bw, bb);
    for (const z of [z0, z1]) placed.push({ x, z, top: rng() < 0.5 ? YELLOW : BLACK });
    if (deck.clk.due()) { yield 'march: banners'; deck.clk.go(); }
  }
  // two drummers, one where the flight begins
  for (const [x, z] of [[76, -0.7], [132, 2.4]]) { if (shopLane(x, z, 1.2)) continue; clearOf(x, z, 0.8); drum(C, rng, x, z); placed.push({ x, z, top: BLACK }); }
  // children on shoulders, with very small placards
  for (const [x, z, w] of [[71, -5.1, 1], [101, -3.1, 0], [150, -2.2, 2], [205, 4.4, 1]]) {
    clearOf(x, z, 0.8);
    placed.push({ x, z, top: MARCH_TOPS[Math.floor(rng() * 7)] });
    marcher(deck, P, x + 0.1, z, { pose: 'sit', scale: 0.55, y: 1.6, color: rng() < 0.5 ? YELLOW : '#d9603f' });
    placard(C, rng, x + 0.2, z, small[w], blank[small[w].ground], { w: 0.34, y: 2.5, rock: 0.15 });
  }
  // prams
  for (const [x, z] of [[93, 3.1], [118, -5.6], [176, -1.0], [260, 5.2]]) { clearOf(x, z, 1.3); pram(C, rng, x, z, ['#3f5a6a', '#7a3a32', '#2f4a3a', '#d8cfb8'][Math.floor(rng() * 4)]); placed.push({ x, z, top: CLOTH[Math.floor(rng() * CLOTH.length)] }); }
  // marshals down both edges, in black with a yellow sash
  for (let x = 46 + rng.f(0, 5); x < 415; x += rng.f(9, 14)) {
    // (on the spin side a little further in: the children run between them and the piers)
    const z = rng() < 0.5 ? -rng.f(7.25, 7.45) : rng.f(6.98, 7.08);
    if (shopLane(x, z, 1.2)) continue;
    clearOf(x, z, 0.7);
    sash(C, x, z, [-V, 0, 0]);
    placed.push({ x, z, top: BLACK, marshal: true });
  }
  yield 'march: banners, drums, prams';
  // everyone else, in order down the march
  for (const q of placed) q.placed = true;
  const all = kept.filter((m) => !m.gone).concat(placed).sort((a, b) => a.x - b.x);
  for (const m of all) {
    marcher(deck, P, m.x, m.z, { child: m.child, color: m.top, skin: SKIN[Math.floor(rng() * SKIN.length)] });
    if (m.placed) continue;
    const r = rng(), may = m.carry !== 'none';
    if (m.carry === 'low' && r < 0.27) { const f = fronts[fi++ % fronts.length]; placard(C, rng, m.x, m.z, f, backOf(f), { y: rng.f(2.7, 2.9), high: true }); nPlac++; continue; }
    if (m.carry === 'low') continue;
    if (m.child) { if (may && r < 0.08) placard(C, rng, m.x, m.z, small[Math.floor(rng() * small.length)], blank.w, { w: 0.36, y: 1.5, rock: 0.12 }); continue; }
    if (may && r < 0.27) {
      if (r < 0.006 && m.carry === 'any') {
        // one of each
        placard(C, rng, m.x, m.z - 0.3, march[0], blank.y, { w: 0.5 });
        placard(C, rng, m.x, m.z + 0.3, blue[0], blank.b, { w: 0.5 });
      } else { const f = fronts[fi++ % fronts.length]; placard(C, rng, m.x, m.z, f, backOf(f), m.carry === 'high' ? { y: rng.f(2.65, 2.85), high: true } : {}); }
      nPlac++;
    } else if (m.carry === 'any' && r < 0.285) { flag(C, rng, m.x, m.z, (18 + rng.f(-4, 4)) * DEG); nFlag++; }
    if (deck.clk.due()) { yield 'march: placards'; deck.clk.go(); }
  }
  yield* dressSpecial(deck, C, atlas, special, rng);
  // children running spinward up the edge of the nave with flags, which stand out as they run: they pass the
  // flight at about 18 s and are in front of it when it turns to the shops at 21 s (drawn on their own, and not after
  // KGONE, when the flight has long had its back to them)
  const kids = [];
  for (let i = 0; i < 3; i++) {
    const x = KX0 + i * 1.9 + rng.f(-0.3, 0.3), z = KIDZ + [0, -0.07, 0.07][i];
    const kid = marcher(deck, kids, x, z, { child: true, speed: -KID, color: [YELLOW, '#d9603f', BLACK][i], phase: 0.2 });
    kid.yaw = Math.PI / 2;
    C.L = [-1e5, KGONE];
    flag(C, rng, x + 0.3, z, -80 * DEG, { vel: [KID, 0, 0], top: 1.9, hoist: 0.42, len: 0.72, hand: 0.82, amp: 0.06, rate: 15 });
    C.L = [-1e5, 1e5];
  }
  // the shopper
  const shopper = [];
  { const ph = 0.4, it = { p: [SHOP_X, 0, SHOP_Z0 - SHOP_V * ph * LOOP], yaw: 0, drift: [0, 0, SHOP_V, LOOP], phase: ph, color: '#7a4a2e', skin: SKIN[3], cast: 'b2', kind: 'stand', look: [3, 1, 4], scale: 1.0 };
    shopper.push(it); C.L = [-1e5, SHOP_GONE]; shopping(C, SHOP_X, SHOP_Z0, [0, 0, SHOP_V]); C.L = [-1e5, 1e5]; }
  return { people: all.length + special.length, placards: nPlac, flags: nFlag, kids, shopper };
}

// ---------------------------------------------------------------- the court, the galleries and the terraces
const KIDZ = 7.66, KX0 = 22.3, KGONE = 30;                              // the line the running children take, kept clear of everyone else
function* crowdAround(deck, C0, Cav, atlas, court, rng) {
  let C = C0;
  const cells = atlas.cells, march = cells.filter((c) => c.kind === 'm'), blue = cells.filter((c) => c.kind === 'b');
  const blank = {}; for (const c of cells) if (c.kind === 'blank') blank[c.ground] = c;
  const spots = [], all = spots, still = [0, 0, 0];
  const face = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
  const pickTop = (blueShare) => (rng() < blueShare ? BLUE_TOPS : MARCH_TOPS)[Math.floor(rng() * 8)];
  let bi = 0, mi = 0;
  // the court's floor: the Flat Water people who came before the march, either side of the way kept for it, facing
  // the board or the march; knots talking; some sitting down to eat; a few in blue who came down to watch
  for (let x = CX0 + 2.5; x < CX1 - 1.5; x += rng.f(0.9, 1.6)) for (const sd of [-1, 1]) for (let z = 8.3; z < 24.6; z += rng.f(0.95, 1.7)) {
    const zz = sd * z + rng.f(-0.25, 0.25), xx = x + rng.f(-0.3, 0.3);
    if (xx > SW.rope - 0.6 && xx < CX1 && zz > 8.3 && zz < 23.5) continue;     // the sandwiches
    if (deck.clk.due()) { yield 'march: the court floor'; deck.clk.go(); }
    if (rng() < 0.3 || !deck.clear(xx, 1.3, zz, 1.3)) continue;
    const r = rng();
    if (r < 0.08) { spots.push({ p: [xx, 0, zz], sit: true, yaw: rng() * 6.28, color: pickTop(0.12) }); continue; }
    if (r < 0.14) { spots.push({ p: [xx, 0, zz], child: true, walk: rng.f(0.4, 1.2), color: pickTop(0.1) }); continue; }
    const t = Math.abs(zz) < 12 && rng() < 0.6 ? [xx + rng.f(-3, 3), 0] : [4, 0];
    const yaw = face(xx, zz, t[0], t[1]) + rng.f(-0.4, 0.4);
    spots.push({ p: [xx, 0, zz], yaw, color: pickTop(0.12) });
    if (r > 0.84) {
      const F = [Math.sin(yaw), 0, Math.cos(yaw)], f = march[mi++ % march.length];
      placard(C, rng, xx, zz, f, blank[f.ground], { F, vel: still, rock: 0.05, high: true });
    }
  }
  // marshals standing at the edge of the way kept clear, where the march has not yet reached
  for (let x = CX1 - 3; x > CX0 + 2; x -= rng.f(5, 8)) for (const sd of [-1, 1]) {
    const z = sd * 7.75;
    spots.push({ p: [x, 0, z], yaw: sd > 0 ? Math.PI : 0, color: BLACK });
    const W = (lx, ly, lz) => (sd > 0 ? [x - lx, ly, z - lz] : [x + lx, ly, z + lz]);
    C.item([x, 1, z]);
    for (const s of [1, -1]) { const a = W(0.16 * s, 1.38, 0.128 * s), b = W(-0.13 * s, 0.95, 0.134 * s), d = [0, -0.1, 0]; C.quad(add3(a, d), add3(b, d), b, a, '#f7cf2a'); C.quad(a, b, add3(b, d), add3(a, d), '#f7cf2a'); }
  }
  yield 'march: the court floor';
  // the terraces: the side that wins along the rails, thickest low down, with placards and banners over the rails.
  // On the first terrace over the avenue's mouth, both sides, watching the march come in underneath
  for (let k = 1; k < STOREYS; k++) {
    const share = [0, 0.92, 0.8, 0.55, 0.3, 0.14][k];
    for (const s of ['front', 'back', 'anti', 'spin']) {
      if (s === 'spin' && k > 1) continue;
      const sr = court.sideRun(s, k), r = STEP * k, half = (s === 'front' || s === 'back' ? CX1 : CZ1) + r - 0.6;
      const F = [sr.dir(0, -1)[0], 0, sr.dir(0, -1)[1]];
      for (let u = -half; u < half; u += rng.f(0.7, 1.1)) {
        if (rng() > share) continue;
        if (deck.clk.due()) { yield 'march: terraces'; deck.clk.go(); }
        const p = sr.pt(u, 0, r + 0.86 + rng.f(0, 0.3));
        if (!deck.clear(p[0], p[1] + 1.3, p[2], 2.0) || !deck.clear(p[0], p[1] + 2.2, p[2], 2.6)) continue;
        const blueSide = s === 'spin' ? rng() < 0.45 : rng() < 0.82;
        spots.push({ p, yaw: sr.yaw + Math.PI + rng.f(-0.35, 0.35), child: rng() < 0.08, color: blueSide ? BLUE_TOPS[Math.floor(rng() * (rng() < 0.8 ? 7 : BLUE_TOPS.length))] : MARCH_TOPS[Math.floor(rng() * 7)] });
        if (rng() < 0.3) {
          const f = blueSide ? blue[bi++ % blue.length] : march[mi++ % march.length];
          placard(C, rng, p[0], p[2], f, blank[f.ground], { F, vel: still, y0: p[1], rock: 0.06, high: true, y: rng.f(1.9, 2.3) });
        }
      }
      // and further back, people walking the terrace who have not stopped to look
      for (let u = -half + 2; u < half - 2; u += rng.f(9, 16)) { const p = sr.pt(u, 0, r + 3 + rng.f(0, 2)); if (deck.clear(p[0], p[1] + 1.3, p[2], 2)) spots.push({ p, walk: rng.f(0.6, 1.4), color: CLOTH[Math.floor(rng() * CLOTH.length)] }); }
      if (deck.clk.due()) { yield 'march: terraces'; deck.clk.go(); }
    }
  }
  // cloths over the rails
  // (most of them the other side's: the terraces are theirs today)
  const cloths = [['front', 2, 9, 6], ['back', 3, -14, 7], ['anti', 2, 6, 6], ['back', 1, 20, 7], ['spin', 1, 12, 5], ['front', 4, -20, 7]];
  for (let k = 1; k <= 4; k++) for (const s of ['front', 'back', 'anti']) for (const u of s === 'anti' ? [-17, 16] : [-27, -7, 15, 29]) {
    if (rng() > 0.6 - k * 0.07 || cloths.some((c) => c[0] === s && c[1] === k && Math.abs(c[2] - u) < 7)) continue;
    cloths.push([s, k, u + rng.f(-2, 2), rng() < 0.85 ? 6 + (rng() < 0.5 ? 1 : 0) : [0, 3, 5][Math.floor(rng() * 3)]]);
  }
  for (const [s, k, u, b] of cloths) {
    const sr = court.sideRun(s, k), r = STEP * k, bn = atlas.banners[b], w = 4.8, h = w / 5.33;
    const F = [sr.dir(0, -1)[0], 0, sr.dir(0, -1)[1]], c = sr.pt(u, 0.95 - h / 2, r - 0.02);
    C.item(c);
    C.board(c, F, w, h, bn.uv, blank[bn.ground].uv, GROUNDS[bn.ground].edge, 0.006);
  }
  yield 'march: terraces dressed';
  // the galleries over the aisles, and the aisles under them: neighbours watching, of both minds
  const av = [];
  for (let x = AV0 + 3; x < 330; x += rng.f(0.9, 1.5)) for (const sd of [-1, 1]) {
    const spots = x > 95 ? av : all, busy = x < 150;
    C = x >= 56 ? Cav : C0;
    // (where the flight can see them, the rails are lined: clapping, arms folded, a few small blue cards)
    if (rng() < (busy ? 0.66 : 0.34)) {
      const z = sd * rng.f(8.55, 8.8), isBlue = rng() < 0.35, col = isBlue ? BLUE_TOPS[Math.floor(rng() * 6)] : rng() < 0.4 ? YELLOW : CLOTH[Math.floor(rng() * CLOTH.length)];
      if (deck.clear(x, GAL + 1.3, z, 2.0) && deck.clear(x, GAL + 2.2, z, 2.6)) {
        const child = rng() < 0.1, skin = SKIN[Math.floor(rng() * SKIN.length)], f = [0, -sd], r = rng();
        spots.push({ p: [x, GAL, z], yaw: sd > 0 ? Math.PI : 0, color: col, child, skin });
        if (r < 0.1) { const c = col === YELLOW ? march[mi++ % march.length] : blue[bi++ % blue.length]; placard(C, rng, x, z, c, blank[c.ground], { F: [0, 0, -sd], vel: still, y0: GAL, rock: 0.07, high: true, y: 2.05 }); }
        else if (child || !busy) { /* nothing in their hands */ }
        else if (r < 0.34 && !isBlue) clapper(C, x, GAL, z, f, col, skin, rng);
        else if (r < 0.52) folded(C, x, GAL, z, f, col, skin);
        else if (r < 0.62 && isBlue) { const b = atlas.own.blue; C.item([x, GAL + 1.2, z]); C.board([x, GAL + 1.22, z - sd * 0.24], [0, 0, -sd], 0.34, 0.21, b.uv, blank.b.uv, GROUNDS.b.edge, 0.01); }
      }
    }
    // under the gallery, between the piers (not on the children's line)
    const ux = x - AV0 - 3, pier = Math.abs(ux - Math.round(ux / 6) * 6) < 0.55;
    if (!pier && rng() < 0.36) {
      const z = sd * rng.f(8.5, 8.75);
      if (deck.clear(x, 1.3, z, 1.3)) spots.push({ p: [x, 0, z], yaw: (sd > 0 ? Math.PI : 0) + rng.f(-0.5, 0.5), color: rng() < 0.2 ? BLUE_TOPS[Math.floor(rng() * 6)] : CLOTH[Math.floor(rng() * CLOTH.length)], child: rng() < 0.12 });
    }
    if (sd < 0 && rng() < 0.08) { const z = sd * rng.f(9.6, 10.2); if (sd < 0) spots.push({ p: [x, GAL, z], walk: rng.f(0.5, 1.2), color: CLOTH[Math.floor(rng() * CLOTH.length)] }); }
    if (deck.clk.due()) { yield 'march: galleries'; deck.clk.go(); }
  }
  deck.people(all);
  yield 'march: onlookers';
  return { n: all.length + av.length, av };
}

// Bunting down both sides of the nave, column to column, put up by the march in the morning and, every fourth span,
// by the other side in the night. With no air moving, every pennant hangs straight down from its string.
function bunting(C, rng) {
  C.item([0, 0, 0]);
  // and across the nave, mid bay, high enough to be over everything that walks
  const ACROSS = [YELLOW, BLACK, SEA, '#e9e4d6', '#d9603f', '#3f8a7a', YELLOW, '#4f86a0'];
  for (let x = AV0 + 9; x < AV1 - 6; x += 12) {
    const span = 2 * NAVE - 0.6, z0 = -span / 2, yTop = NAVE_H - 0.62, sag = 0.85 + rng.f(-0.1, 0.1);
    const yAt = (z) => { const f = (z - z0) / span; return yTop - sag * 4 * f * (1 - f); };
    for (let i = 0; i < 12; i++) { const a = z0 + (i / 12) * span, b = z0 + ((i + 1) / 12) * span; C.rod([x, yAt(a), a], [x, yAt(b), b], 0.008, '#e9e4d6'); }
    let j = Math.floor(rng() * 8);
    for (let z = z0 + 0.4; z < z0 + span - 0.3; z += 0.42, j++) {
      const y = yAt(z), w = 0.14, col = ACROSS[j % ACROSS.length];
      const A = [x, y, z - w], B = [x, yAt(z + w), z + w], T = [x, y - 0.34, z];
      C.tri(A, T, B, col); C.tri(B, T, A, col);
    }
  }
  for (let x0 = AV0 + 3; x0 + 12 <= AV1 - 4; x0 += 12) for (const sd of [-1, 1]) {
    const z = sd * 7.85, span = 12, sag = 0.42 + rng.f(0, 0.08), yTop = NAVE_H - 0.75, other = Math.round((x0 - AV0 - 3) / 12) % 4 === 3;
    const yAt = (x) => { const f = (x - x0) / span; return yTop - sag * 4 * f * (1 - f); };
    const N = 10;
    for (let i = 0; i < N; i++) { const a = x0 + (i / N) * span, b = x0 + ((i + 1) / N) * span; C.rod([a, yAt(a), z], [b, yAt(b), z], 0.008, '#e9e4d6'); }
    let j = 0;
    for (let x = x0 + 0.45; x < x0 + span - 0.3; x += 0.38, j++) {
      const y = yAt(x), w = 0.12, col = other ? (j % 2 ? SEA : '#f2f2ee') : (j % 2 ? BLACK : YELLOW);
      const A = [x - w, y, z], B = [x + w, yAt(x + w), z], T = [x, y - 0.3, z];
      C.tri(A, T, B, col); C.tri(B, T, A, col);
    }
  }
}

// ---------------------------------------------------------------- the sandwiches, the board, the banner
// The Flat Water side's trestles in the court's spin corner, behind a rope: paper parcels and flasks, a queue, people
// sat on the floor in rings eating, one asleep in a chair waiting for the count; and over the rope, one of the other
// side being handed a sandwich. (The flight comes along them at about 50 s.)
const SW = { x0: 18.3, x1: 28, zt: 15.6, rope: 16.3 };
function parcel(C, x, y, z, rng) {
  const w = rng.f(0.13, 0.18), d = rng.f(0.09, 0.12), h = rng.f(0.05, 0.07), col = rng() < 0.6 ? '#ccb08a' : '#ece6d6';
  C.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, col);
  C.box(x - 0.006, y + h, z - d / 2 - 0.003, x + 0.006, y + h + 0.004, z + d / 2 + 0.003, '#8a6a45');
}
function flaskAt(C, x, y, z, col) {
  const r = 0.045, h = 0.28, n = 8, P = (i, yy, rr = r) => { const a = (i / n) * Math.PI * 2; return [x + Math.cos(a) * rr, yy, z + Math.sin(a) * rr]; };
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    C.quad(P(i, y), P(j, y), P(j, y + h), P(i, y + h), col);
    C.quad(P(i, y + h), P(j, y + h), P(j, y + h + 0.05, r * 1.05), P(i, y + h + 0.05, r * 1.05), '#c9c3b5');
    C.tri([x, y + h + 0.05, z], P(j, y + h + 0.05, r * 1.05), P(i, y + h + 0.05, r * 1.05), '#d8d2c4');
  }
}
// a sandwich unwrapped on its paper
function opened(C, x, z, rng) {
  const a = rng() * 6.28, R = [Math.cos(a), 0, Math.sin(a)], F = [-Math.sin(a), 0, Math.cos(a)], c = [x, 0.006, z];
  const P = (u, v) => along(c, R, u, F, v);
  C.quad(P(-0.15, 0.15), P(0.15, 0.15), P(0.15, -0.15), P(-0.15, -0.15), '#ece6d6');
  C.box(x - 0.06, 0.006, z - 0.05, x + 0.06, 0.03, z + 0.05, '#e3c993');
  C.box(x - 0.062, 0.03, z - 0.052, x + 0.062, 0.04, z + 0.052, '#79a04a');
  C.box(x - 0.06, 0.04, z - 0.05, x + 0.06, 0.06, z + 0.05, '#e3c993');
}
function sandwiches(deck, C, atlas, rng) {
  const { x0, x1, zt, rope } = SW, spots = [];
  C.item([0, 0, 0]);
  // the trestles, with what is on them
  for (let x = x0 + 1.2; x < x1; x += 2.4) {
    deck.put('tableLong', { p: [x, 0, zt], yaw: 0, color: '#d6c7a6' });
    for (let j = 0; j < 9; j++) { const px = x - 1.05 + j * 0.25 + rng.f(-0.04, 0.04); parcel(C, px, 0.75, zt - 0.22 + rng.f(-0.06, 0.06), rng); if (rng() < 0.6) parcel(C, px + rng.f(-0.03, 0.03), 0.81, zt - 0.22 + rng.f(-0.04, 0.04), rng); }
    for (let j = 0; j < 5; j++) parcel(C, x - 1.0 + j * 0.45, 0.75, zt + 0.1 + rng.f(-0.05, 0.05), rng);
    for (let j = 0; j < 3; j++) flaskAt(C, x - 0.8 + j * 0.75 + rng.f(-0.1, 0.1), 0.75, zt + 0.25, ['#7c2a2a', '#2f5d62', '#c9c3b5', '#2a3f4f', '#b5553f'][Math.floor(rng() * 5)]);
    deck.put('crate', { p: [x + 0.6, 0, zt + 0.85], yaw: rng.f(-0.2, 0.2), color: mixc('#e9dcb0', '#c9a36a', rng()) });
  }
  // two handing out behind the trestles, and a queue along the front
  for (const x of [x0 + 2.4, x0 + 6.4]) spots.push({ p: [x, 0, zt + 0.75], yaw: Math.PI, color: YELLOW });
  for (let i = 0; i < 6; i++) spots.push({ p: [x0 + 1 + i * 1.35 + rng.f(-0.2, 0.2), 0, zt - 1.25 + rng.f(-0.15, 0.15)], yaw: rng.f(-0.3, 0.3), color: rng() < 0.3 ? SEA : MARCH_TOPS[Math.floor(rng() * 8)], child: i === 2 });
  // rings of people sat on the floor eating, a cloth or a coat in the middle with the parcels open on it
  const rings = [[27.4, 10.3, 6], [20.6, 10.1, 5], [29.2, 19.6, 7], [23.4, 19.3, 6], [18.6, 19.9, 5], [25.8, 22.3, 4]];
  for (const [cx, cz, n] of rings) {
    const r = 0.62 + n * 0.05, a0 = rng() * 6.28;
    for (let i = 0; i < n; i++) {
      const a = a0 + (i / n) * Math.PI * 2 + rng.f(-0.15, 0.15), x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      spots.push({ p: [x, 0, z], sit: true, yaw: Math.atan2(cx - x, cz - z) + rng.f(-0.25, 0.25), color: rng() < 0.2 ? BLUE_TOPS[Math.floor(rng() * 6)] : MARCH_TOPS[Math.floor(rng() * MARCH_TOPS.length)], child: rng() < 0.12 });
    }
    const cl = rng() < 0.5 ? '#b5553f' : '#3f6f8f', s = r * 0.55;
    C.quad([cx - s, 0.004, cz + s], [cx + s, 0.004, cz + s], [cx + s, 0.004, cz - s], [cx - s, 0.004, cz - s], cl);
    for (let i = 0; i < n - 1; i++) { const a = rng() * 6.28, q = rng.f(0.1, s * 0.8); opened(C, cx + Math.cos(a) * q, cz + Math.sin(a) * q, rng); }
    flaskAt(C, cx + rng.f(-0.15, 0.15), 0.004, cz + rng.f(-0.15, 0.15), '#2f5d62');
  }
  // the rope, post to post, along the trestles' anti end
  for (let z = 9.4; z < 22.5; z += 2.6) {
    C.rod([rope, 0, z], [rope, 0.95, z], 0.025, '#2a2a28'); C.box(rope - 0.12, 0, z - 0.12, rope + 0.12, 0.05, z + 0.12, '#2a2a28');
    if (z + 2.6 < 22.5) for (let i = 0; i < 6; i++) { const f0 = i / 6, f1 = (i + 1) / 6, y = (f) => 0.9 - 0.16 * 4 * f * (1 - f); C.rod([rope, y(f0), z + f0 * 2.6], [rope, y(f1), z + f1 * 2.6], 0.014, '#9b2a22'); }
  }
  // over the rope: a sandwich handed to one of the other side, who has been heckling and is now eating
  const hz = 13.7, giver = [rope + 0.55, hz], heck = [rope - 0.5, hz + 0.1];
  spots.push({ p: [giver[0], 0, giver[1]], yaw: -Math.PI / 2, color: YELLOW, skin: SKIN[2] });
  spots.push({ p: [heck[0], 0, heck[1]], yaw: Math.PI / 2, color: SEA, skin: SKIN[5] });
  C.rod([giver[0] - 0.12, 1.32, hz - 0.17], [rope + 0.04, 1.13, hz + 0.02], 0.035, YELLOW);
  C.rod([heck[0] + 0.12, 1.32, heck[1] + 0.17], [rope - 0.04, 1.13, hz + 0.04], 0.035, SEA);
  parcel(C, rope - 0.05, 1.1, hz + 0.03, rng);
  const blue = atlas.own.blue;
  placard(C, rng, heck[0] - 0.05, heck[1] + 0.35, blue, atlas.cells.find((c) => c.kind === 'blank' && c.ground === 'b'), { F: [1, 0, 0], vel: [0, 0, 0], rock: 0.02, w: 0.5, y: 1.9, high: true });
  for (const [x, z] of [[rope - 1.6, 15.0], [rope - 1.3, 12.2], [rope - 2.2, 13.6]]) spots.push({ p: [x, 0, z], yaw: Math.PI / 2 + rng.f(-0.4, 0.4), color: BLUE_TOPS[Math.floor(rng() * 7)] });
  // the notice at the trestles, turned to the way in
  const n = [0.78, -0.62], nb = [x1 + 1.4, 0, zt - 0.9];
  deck.put('noticeboard', { p: nb, yaw: Math.atan2(n[0], n[1]), color: '#5f4630' });
  deck.sign(['Sandwiches', 'Cress and miso,', 'or miso and cress.', 'Free to both sides.'], { at: [nb[0] + n[0] * 0.02, 1.375, nb[2] + n[1] * 0.02], n, w: 1.2, h: 0.98, style: 'chalk' });
  // one asleep in a chair at the end of the trestles, with a slate
  // (turned to the way the flight comes in)
  const ch = [x1 + 3.2, 0, zt - 1.2], sy = 2.64, f = [Math.sin(sy), Math.cos(sy)];
  deck.put('chair', { p: ch, yaw: sy - Math.PI, color: '#51627a' });
  spots.push({ p: [ch[0], 0.48, ch[2]], sit: true, yaw: sy, color: BLACK });
  deck.sign(['Wake me', 'for the count'], { at: [ch[0] + f[0] * 0.55 + f[1] * 0.3, 0.28, ch[2] + f[1] * 0.55 - f[0] * 0.3], n: f, w: 0.42, h: 0.3, style: 'chalk' });
  deck.people(spots);
}

// The count board, hung from the court's ceiling on rods, lettered both sides; under it a strip of lit figures
const BX = 4, BY0 = 13.6, BY1 = 18.4, BZ = 5.4;
function countBoard(deck) {
  const P = deck.pen(new Run(0, 0, 0, 0), BX, 'board'), g = P.g;
  g.box(BX - 0.22, BY0 - 1.0, -BZ - 0.12, BX + 0.22, BY1 + 0.12, BZ + 0.12, '#2b3236');
  for (const z of [-BZ + 0.6, BZ - 0.6]) g.box(BX - 0.035, BY1 + 0.12, z - 0.035, BX + 0.035, STOREYS * 4 - 0.6, z + 0.035, '#5a6266', { skip: 'tb' });
  P.done();
  for (const sd of [-1, 1]) {
    deck.sign(['THE SWELL VOTE', 'Last year', 'Keep the paddles  71', 'Flat water  29'], { at: [BX + sd * 0.235, (BY0 + BY1) / 2 + 0.1, 0], n: [sd, 0], w: 2 * BZ - 0.3, h: BY1 - BY0 - 0.35, style: 'board', font: 'cond', font2: 'serif', head: true, ground: '#22292e', ink: '#f1ede0', glow: 0.25 });
    deck.sign(['Polls close at eight. The count at nine.'], { at: [BX + sd * 0.235, BY0 - 0.84, 0], n: [sd, 0], w: 5.2, h: 0.26, style: 'plate', font: 'cond' });
  }
}
// the strip of lit figures: votes cast so far today, on a small canvas of its own
function counter(deck) {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 96;
  const cx = cv.getContext('2d');
  const tex = new CanvasTexture(cv);
  tex.colorSpace = NoColorSpace; tex.flipY = false; tex.wrapS = tex.wrapT = ClampToEdgeWrapping; tex.minFilter = LinearFilter; tex.magFilter = LinearFilter; tex.generateMipmaps = false;
  const C = new Carry([0.5, 0.5]), y0 = BY0 - 0.68, y1 = BY0 - 0.06, w = 2 * BZ - 0.6;
  C.board([BX, (y0 + y1) / 2, 0], [1, 0, 0], w, y1 - y0, [0, 0, 1, 1], [0, 0, 1, 1], '#2b3236', 0.48);
  let shown = -1;
  const paint = (n) => {
    cx.fillStyle = '#121416'; cx.fillRect(0, 0, 1024, 96);
    cx.fillStyle = '#f2c21b'; cx.textBaseline = 'middle';
    cx.font = FONT.p(46); cx.textAlign = 'left'; cx.fillText('CAST SO FAR TODAY', 26, 50);
    cx.font = FONT.p(70); cx.textAlign = 'right'; cx.fillText(n.toLocaleString('en-GB'), 1000, 50);
    tex.needsUpdate = true;
  };
  const N0 = 112408316, RATE = 4170;           // at a quarter past three, seven and a quarter hours into twelve of polls
  const set = (c) => { const n = N0 + Math.floor(RATE * Math.floor(c * 4) / 4); if (n !== shown) { paint(n); shown = n; } };
  set(0);
  return { C, tex, set };
}

// The big banner across the court, its O round the way out. Faces spin (+x); its top left corner is at (x, top, left).
function bigBanner(C, atlas, ox, oy, oz) {
  const top = oy + O_V, left = oz + O_U, k = 1 / BIG_W, u0 = 0, v0 = BIG_Y / AH, du = 1, dv = 512 / AH;
  const P = (u, v) => [ox, top - v, left - u];
  const UV = (u, v) => [u0 + u * k * du, v0 + (v / BIG_H) * dv];
  const yel = '#ffffff', back = YELLOW;
  const face = (a, b, c, d) => {          // corners as [u, v], counter-clockwise from the front
    C.quad(P(...a), P(...b), P(...c), P(...d), yel, [UV(...a), UV(...b), UV(...c), UV(...d)]);
    C.quad(P(...d), P(...c), P(...b), P(...a), back);
  };
  C.item([ox, oy, oz]);
  const A = 1.95, cu = O_U, cv = O_V;
  // left of the O, right of it, and over it (the O sits on the banner's bottom edge's hem)
  const rect = (ua, va, ub, vb) => face([ua, vb], [ub, vb], [ub, va], [ua, va]);
  rect(0, 0, cu - A, BIG_H); rect(cu + A, 0, BIG_W, BIG_H); rect(cu - A, 0, cu + A, cv - A);
  if (cv + A < BIG_H) rect(cu - A, cv + A, cu + A, BIG_H);
  // the square round the O, with the O's hole cut out of it
  const N = 64, ring = [];
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), m = Math.max(Math.abs(c), Math.abs(s));
    ring.push([[cu + c * O_R0, cv + s * O_R0], [cu + c * A / m, cv + s * A / m]]);
  }
  for (let i = 0; i < N; i++) { const [a0, a1] = ring[i], [b0, b1] = ring[i + 1]; face(a0, b0, b1, a1); }
  // battens top and bottom, and the cords to the terrace rails
  const bat = (v) => C.rod(P(-0.15, v), P(BIG_W + 0.15, v), 0.04, '#6b5a44');
  bat(0); bat(BIG_H);
  const railZ = (k2) => CZ1 + STEP * k2 + 0.2;
  C.rod(P(0, 0), [ox, 4 * 4 + 1.0, railZ(4)], 0.012, '#d9d2c0'); C.rod(P(BIG_W, 0), [ox, 4 * 4 + 1.0, -railZ(4)], 0.012, '#d9d2c0');
  C.rod(P(0, BIG_H), [ox, 3 * 4 + 1.0, railZ(3)], 0.012, '#d9d2c0'); C.rod(P(BIG_W, BIG_H), [ox, 3 * 4 + 1.0, -railZ(3)], 0.012, '#d9d2c0');
  // the hem round the O, stitched on
  for (let i = 0; i < N; i++) {
    const t0 = (i / N) * Math.PI * 2, t1 = ((i + 1) / N) * Math.PI * 2, r = O_R0 + 0.03;
    const a = [cu + Math.cos(t0) * r, cv + Math.sin(t0) * r], b = [cu + Math.cos(t1) * r, cv + Math.sin(t1) * r];
    C.rod(P(...a), P(...b), 0.022, '#1a1a18');
  }
}

// ---------------------------------------------------------------- people far off
// The kit draws everyone at its plainest (some fifty facets) from 45 m out, and draws every one of them all the time.
// Here that plainest figure is taken away and this world draws its own past 45 m instead: twenty facets, a column of
// legs, a body, a head, in the person's own colours, walking with the march if they march. People who never come
// within 49 m of the camera (most of the avenue's far end) are drawn only so.
const FAR_AT = 45, NEAR_EVER = 49;
const LEGS = ['#3a3f48', '#4b505b', '#5c5549', '#2f3b45', '#6a6f7a', '#7b6c58', '#414c3d', '#8c8577'];
function farFigure(C, it, at, vel) {
  const s = (it.scale || 1) * (it.child ? 0.62 : 1), x = at[0], y0 = at[1], z = at[2], yaw = it.yaw || 0;
  const f = [Math.sin(yaw), Math.cos(yaw)], r = [f[1], -f[0]], h = Math.abs(Math.sin(x * 12.99 + z * 78.23) * 43758.5) % 1;
  const P = (a, b, y) => [x + (r[0] * a + f[0] * b) * s, y0 + y * s, z + (r[1] * a + f[1] * b) * s];
  C.item([x, y0, z], vel, [0, 0, h * 6.28, vel[0] || vel[2] ? 0.035 : 0]);
  const prism = (w0, d0, a, w1, d1, b, col, cap) => {
    const A = [P(-w0, d0 * 0.5, a), P(w0, d0 * 0.5, a), P(0, -d0, a)], B = [P(-w1, d1 * 0.5, b), P(w1, d1 * 0.5, b), P(0, -d1, b)];
    for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; C.quad(A[i], A[j], B[j], B[i], col); }
    if (cap) C.tri(B[0], B[1], B[2], col);
  };
  const top = it.color || CLOTH[Math.floor(h * CLOTH.length)], skin = it.skin || SKIN[Math.floor(h * 7) % SKIN.length];
  const legs = LEGS[it.look ? it.look[2] % LEGS.length : Math.floor(h * 97) % LEGS.length];
  const sit = it.sit || it.pose === 'sit';
  if (!sit) {
    prism(0.12, 0.12, 0, 0.16, 0.14, 0.84, legs);
    prism(0.17, 0.15, 0.84, 0.21, 0.16, 1.42, top, true);
    prism(0.09, 0.1, 1.44, 0.09, 0.1, 1.68, skin, true);
  } else {
    if (y0 > 0.2 && y0 < 1) prism(0.14, 0.16, -y0 / s, 0.16, 0.22, 0, legs);
    prism(0.18, 0.15, 0, 0.21, 0.16, 0.58, top, true);
    prism(0.09, 0.1, 0.6, 0.09, 0.1, 0.84, skin, true);
  }
}
// the flight as points every half second, to ask who ever comes near it
function camSamples(path) { const a = []; for (let t = 0; t <= path.duration + 0.01; t += 0.5) { const p = path.flat(t); a.push([t, p.x, p.y, p.z]); } return a; }
// does someone at (x, y, z) when the march's clock reads 0, moving at vx along x, come within R of the camera while
// the flight is between seconds t0 and t1?
function everNear(cam, x, y, z, vx, t0, t1, R = NEAR_EVER) {
  const R2 = R * R;
  for (const [t, cx, cy, cz] of cam) {
    if (t < t0 - 1 || t > t1 + 1) continue;
    const dy = y - cy, dz = z - cz, q = dy * dy + dz * dz;
    if (q > R2) continue;
    const dx = x + vx * t - cx; if (dx * dx + q < R2) return true;
  }
  return false;
}
// a marcher's place when the march's clock reads 0, and velocity
const startOf = (it) => [it.p[0] + it.drift[0] * it.phase * it.drift[3], it.p[1] + it.drift[1] * it.phase * it.drift[3], it.p[2] + it.drift[2] * it.phase * it.drift[3]];
// take the kit's plainest figures out of a group (they are drawn here instead)
function dropFar(group) {
  const gone = [];
  group.traverse((o) => { const a = o.geometry && o.geometry.attributes.aPart; if (o.isInstancedMesh && a && a.array[2] === 3) gone.push(o); });
  for (const o of gone) o.parent.remove(o);
  return gone.length;
}
// Everyone is in a band, by where they are along the avenue (marchers: where they are when the march's clock reads
// 0), each drawn only while the flight can see that part of the place: [from x, to x, the kit draws them from second,
// until second, their far figures are drawn from second, until second, (which side of the court: +1, -1), (no lower
// than y)]. The flight
// looks spinward up the avenue until about 20 s, and anti from about 24 s. While it is in the avenue the court's people
// are far figures only; the kit takes them over from 40 s, when the nearest of them are twenty metres off. (The
// court's spin half is split across: its far side is out of sight while the flight is at the trestles.)
const BANDS_M = [[-1e9, 56, 40, 1e9, 22.5, 1e9], [56, 86, -1, 55, -1, 55], [86, 120, -1, 41, -1, 41], [120, 1e9, -1, 22, -1, 22]];
// (the terraces from the second up are never nearer the flight than twenty metres: far figures only)
const BANDS_S = [[-1e9, 1e9, 1e9, 1e9, 22.5, 1e9, 0, 7], [30, 44, -1, 59.5, -1, 59.5], [-1e9, 14, 40, 1e9, 22.5, 1e9], [14, 30, 40, 59.5, 22.5, 59.5, 1], [14, 30, 40, 46, 22.5, 46, -1], [44, 95, -1, 43.2, -1, 43.2], [95, 1e9, -1, 22, -1, 22]];
const inBand = (b, p) => p[0] > b[0] && p[0] <= b[1] && (!b[6] || (b[6] > 0 ? p[2] > 0 : p[2] <= 0)) && (b[7] === undefined || p[1] >= b[7]);
// Sort everyone into their band: in the kit's list if they ever come near while their band is shown, and as a far
// figure in any case
function* farFolk(deck, cam, atlas, bands, items, moving) {
  const out = bands.map(() => ({ imp: new Carry(atlas.white), kept: [] }));
  for (const it of items) {
    const at = moving ? startOf(it) : it.p, vel = moving ? [it.drift[0], it.drift[1], it.drift[2]] : [0, 0, 0];
    const i = bands.findIndex((b) => inBand(b, at)), b = bands[i], o = out[i];
    if (everNear(cam, at[0], at[1], at[2], vel[0], b[2], b[3])) o.kept.push(it);
    farFigure(o.imp, it, at, vel);
    if (deck.clk.due()) { yield 'march: far figures'; deck.clk.go(); }
  }
  return out;
}

// ---------------------------------------------------------------- the world
export const squallMarch = {
  id: 'squall-march',
  title: 'The other end of the mile', drum: 'Squall', row: 'Weather Row', kind: 'a steady drum', light: 28.0,
  line: 'Squall votes every year to keep the paddles, by a mile. The other end of the mile is fifty eight million people, and four thousand of them were in Tern Avenue today asking for flat water. They lose every year and bring sandwiches.',
  tone: '#e9cd5a', source: 'wander-year.md (Day 103; Method: Half-g waves)',
  sound: { root: 50, scale: 'mixo', pad: 0.32, air: 0.25, hum: 0.12, water: 0, crowd: 0.95, bells: 0.08, bright: 0.62 },
  *build(ctx) {
    const frame = makeFrame(212 * DEG, 1650, deckRadius(DECK));
    const rng = makeRng('squall march');
    // low in the march against it, with a shopper going the same way; up just over the placards to see the avenue
    // full to the curve; round past the gallery where the children run; down into the march with it, past particular
    // people; under the terrace into the court and along the sandwich trestles; up to the board; through the O
    const path = makePath([
      { t: 0, p: [60, 1.62, -3.0], look: [80, 1.75, -3.0] },
      { t: 5, p: [65, 1.64, -3.0], look: [88, 2.0, -2.6] },
      { t: 9, p: [70.5, 2.0, -3.0], look: [98, 2.3, -2.2] },
      { t: 13, p: [75.5, 3.3, -2.6], look: [112, 2.1, -1.5] },
      { t: 17, p: [80.5, 3.9, -1.2], look: [130, 2.2, 6] },
      { t: 20, p: [83.2, 3.9, 1.0], look: [92, 2.3, 11.5] },
      { t: 22.5, p: [83, 3.85, 3.2], look: [79, 2.4, 13.5] },
      { t: 25, p: [80, 3.6, 4.0], look: [60, 2.0, 3.0] },
      { t: 27.5, p: [73, 2.4, 3.8], look: [52, 1.6, 3.0] },
      { t: 30, p: [68, 1.75, 4.5], look: [46, 1.55, 3.2] },
      { t: 35, p: [60.5, 1.75, 4.6], look: [38, 1.55, 3.6] },
      { t: 40, p: [53, 1.8, 4.7], look: [30, 1.4, 5.0] },
      { t: 44, p: [42, 1.85, 6.0], look: [24, 1.6, 11] },
      { t: 48, p: [33.5, 1.8, 10.2], look: [18, 1.3, 14] },
      { t: 52, p: [26, 1.75, 12.3], look: [14, 1.2, 14.5] },
      { t: 55.5, p: [19.5, 2.8, 11.5], look: [10, 1.4, 14] },
      { t: 59, p: [15, 8.0, 7.5], look: [4, 15.8, 0] },
      { t: 63, p: [8, 12.0, 8.8], look: [-8, 13.6, 9.5] },
      { t: 66.5, p: [-2, 13.2, 9.5], look: [-20, 13.2, 9.5] },
      { t: 69.5, p: [-9, 13.2, 9.5] },
    ], { frame, entryRadius: 0.8, exitRadius: O_R0 });
    // Squall's weather colours: sea glass, foam, storm slate, kelp, a buoy's orange; the court's walls stay light
    const pal = {
      ...PALETTES.bright,
      walls: ['#e3e6e2', '#a9d1c8', '#d9e8e3', '#9dbfca', '#e8dcc2', '#bcd3dd', '#c9b08f', '#8fb8a8'], dado: ['#4f7c82', '#3d5f73', '#6b8c7d', '#8a6a4f'],
      trim: ['#2f5d62', '#3b4d61', '#b5553f', '#2a3f4f'], floor: '#6c7378', strip: '#565c61', court: '#8f959a', ceiling: '#b9bdb9', rib: '#5f7f8c',
      lamp: '#f6f2ea', window: ['#fff0d8', '#f6f2ea', '#ffe6c4', '#eef2f4'], shop: '#fff2dc',
    };
    const deck = makeDeck(ctx, { frame, near: path.points(0.5), seed: 'squall march', palette: pal, light: { level: 1.0, ambUp: '#5d6265', ambDown: '#3b3f42' }, floor: { shine: 0.8 }, clock: 'flight' });
    yield 'march: path';

    // the lettering
    const cv = document.createElement('canvas'); cv.width = AW; cv.height = AH;
    const cx = cv.getContext('2d');
    const atlas = yield* paintAtlas(cx, deck.clk);
    const tex = new CanvasTexture(cv);
    tex.colorSpace = NoColorSpace; tex.flipY = false; tex.wrapS = tex.wrapT = ClampToEdgeWrapping;
    tex.minFilter = LinearMipmapLinearFilter; tex.magFilter = LinearFilter; tex.generateMipmaps = true;
    tex.anisotropy = ctx.renderer ? Math.min(8, ctx.renderer.capabilities.getMaxAnisotropy()) : 4;
    yield '~march: lettering';

    // the places
    yield* avenue(deck, rng);
    const court = yield* atrium(deck, {
      x0: CX0, x1: CX1, z0: CZ0, z1: CZ1, y: 0, storeys: STOREYS, step: STEP, depth: DEPTH,
      mouths: [{ side: 'spin', storey: 0, at: 0, width: 2 * AISLE }, { side: 'spin', storey: 1, at: 0, width: 2 * AISLE, bridge: 7 }, { side: 'anti', storey: 0, at: 0, width: STW }],
      light: { power: 1.35, color: '#f3f5f7', terraces: 0.3, terraceColor: '#e4e9ee' }, ceiling: { emit: 2.7, color: '#f6f8fa' },
      floor: { color: '#8d9398', bands: 8.5, shine: 0.5 }, folk: { rail: 0, stroll: 0, floor: 0 }, planting: 0.3, keep: () => false,
    });
    yield 'march: court';
    yield* street(deck, { axis: 'x', from: ST1, to: ST0, at: 0, width: STW, lamps: { every: 6, power: 1.0 }, folk: { stand: 0, stroll: 0, walk: 0 }, fill: { mix: { shop: 2, home: 2, wall: 0.3 }, numbers: 40 }, plates: [{ at: ST0 - 8, lines: ['Anti Street', 'Deck 150'] }] });
    yield 'march: anti street';

    // the march, the people round it, and what they carry (what hangs in the avenue on its own mesh, left out once the
    // flight has its back to the avenue)
    const C = new Carry(atlas.white), Cav = new Carry(atlas.white);
    const kept = yield* layMarch(deck, path, rng);
    const counts = yield* dressMarch(deck, C, atlas, kept, rng, path);
    bunting(Cav, rng);
    const onl = yield* crowdAround(deck, C, Cav, atlas, court, rng);
    sandwiches(deck, C, atlas, rng);
    countBoard(deck);
    const ex = path.exit.flat;
    bigBanner(C, atlas, ex.x, ex.y, ex.z);
    yield 'march: banner';

    // everyone a colour of their own, so that their far figure can wear it; then, band by band, who is drawn by the kit
    // (those who come near while their band is shown) and everyone as a far figure
    const spotsAll = deck.spots.concat(onl.av), pacersAll = deck.pacers;
    for (const sp of spotsAll) { if (!sp.color) sp.color = CLOTH[Math.floor(rng() * CLOTH.length)]; if (!sp.skin) sp.skin = SKIN[Math.floor(rng() * SKIN.length)]; }
    for (const it of pacersAll) if (!it.skin) it.skin = SKIN[Math.floor(rng() * SKIN.length)];
    const cam = camSamples(path);
    const mb = yield* farFolk(deck, cam, atlas, BANDS_M, pacersAll, true);
    const sb = yield* farFolk(deck, cam, atlas, BANDS_S, spotsAll, false);
    deck.spots = []; deck.pacers = [];
    yield* finish(deck);
    const carried = C.mesh(deck.rig, frame, tex, deck.clock), carriedAv = Cav.mesh(deck.rig, frame, tex, deck.clock);
    const cnt = counter(deck), cntMesh = cnt.C.mesh(deck.rig, frame, cnt.tex, deck.clock, 1.4);
    const scene = new Scene();
    const bands = [];
    let dropped = 0, kitN = 0, farN = 0;
    for (const [list, defs, moving] of [[mb, BANDS_M, true], [sb, BANDS_S, false]]) for (let i = 0; i < list.length; i++) {
      const g = new Group(), L = list[i], imp = L.imp.mesh(deck.rig, frame, tex, deck.clock, 0, FAR_AT);
      // (in pieces of a few hundred, a step each)
      for (let j = 0; j < L.kept.length; j += 300) {
        const part = L.kept.slice(j, j + 300), seed = 'squall march ' + (moving ? 'm' : 's') + i + '_' + j;
        const ms = moving ? drifters(part, deck.pace, { frame, cell: 4000, seed }) : crowd(part, deck.walk, { frame, bob: 0.045, speed: 0.75, cell: 300, seed });
        for (const m of ms) g.add(m);
        yield 'march: people, band ' + i;
      }
      dropped += dropFar(g);
      kitN += L.kept.length; farN += L.imp.tris / 20;
      bands.push({ g, imp, b: defs[i] });
      scene.add(g, imp);
      yield moving ? 'march: the march, band ' + i : 'march: onlookers, band ' + i;
    }
    const kidGroup = new Group(), shopGroup = new Group();
    for (const m of drifters(counts.kids, deck.pace, { frame, cell: 4000, seed: 'squall march kids' })) kidGroup.add(m);
    for (const m of drifters(counts.shopper, deck.pace, { frame, cell: 4000, seed: 'squall march shopper' })) shopGroup.add(m);
    scene.add(deck.group, kidGroup, shopGroup, carried, carriedAv, cntMesh);
    if (typeof window !== 'undefined') window.__squallMarch = { ...counts, kids: 3, shopper: 1, everyone: { pacers: pacersAll.length, spots: spotsAll.length }, kit: kitN, farFigures: Math.round(farN), dropped, carried: C.tris, carriedAv: Cav.tris };
    yield 'march: meshes';

    // the page's own type may not have arrived when the placards were lettered: letter them again when it has
    let gone = false;
    tex.addEventListener('dispose', () => { gone = true; });
    const probe = () => { cx.font = FONT.h(40); const a = cx.measureText('FLAT WATER').width; cx.font = FONT.p(40); return a + cx.measureText('FLAT WATER').width; };
    const w0 = probe();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => {
      if (gone || probe() === w0) return;
      const clk = { t: 0, due() { return performance.now() - this.t > 4; }, go() { this.t = performance.now(); } };
      const it = paintAtlas(cx, clk);
      const slice = () => { if (gone) return; clk.go(); if (!it.next().done) requestAnimationFrame(slice); else tex.needsUpdate = true; };
      requestAnimationFrame(slice);
    }, () => { /* the stand-in type stays */ });

    // the march's clock (see update)
    let pre = 0;
    const look = { exposure: 1.22, bloom: 0.16, threshold: 1.0, saturation: 1.04, vignette: 0.42, contrast: 1.04 };
    return {
      scene, path, near: 0.12, far: 900, look,
      portal: { rim: false, mist: '#efe1a8' },
      update(t, dt, camera, engine) {
        // (through the last world's opening the march's clock reads minus the seconds to the crossing, so that it is
        // at 0 as the flight comes through and carries on without a jump)
        let c = t;
        if (engine && camera === engine.vcam) { const cur = engine.cur; c = cur && cur.tCross !== undefined ? Math.min(0, cur.t - cur.tCross) : (pre += dt || 0) - PRE; }
        deck.tick(c);
        cnt.set(c);
        // (seen through the last world's opening, it is as at the start of the flight)
        const tt = engine && camera === engine.vcam ? 0 : t;
        for (const B of bands) {
          B.g.visible = tt > B.b[2] && tt < B.b[3];
          B.imp.visible = tt > B.b[4] && tt < B.b[5];
          B.imp.material.uniforms.uNear.value = B.g.visible ? FAR_AT : 0;
        }
        carriedAv.visible = tt < 43.2;
        kidGroup.visible = c < KGONE;
        shopGroup.visible = c < SHOP_GONE;
      },
    };
  },
};
