// The Pump Hall's words (content/drums/sloe.md, section 6, "The Pump Hall"): plates, boards, what the rods sound like,
// and the toasts of the Gap. Capitals are what is painted or chalked; the rest is what the player is told.

export const W_GALLERY_DOOR = 'YOU CANNOT HEAR THESE FROM THE NEXT DRUM. THERE IS NO AIR BETWEEN. WE HAVE BEEN ASKED.';
export const W_TALLY = ['CAME DOWN TO LISTEN THIS YEAR: 4,118', 'PUMPS THAT NOTICED: 0'];
export const W_LIFT = ['A TONNE OF WATER FROM HERE', 'TO A TAP ON DECK 121: 1.2 KWH.', 'TO THE HOLLOW\'S FLOOR: 3.1.', 'WHAT GOES UP COMES DOWN', 'THROUGH THE TURBINES AND PAYS', 'MOST OF IT BACK.'];
export const W_LIFT_READ = [
  'A TONNE OF WATER FROM HERE TO A TAP ON DECK 121: 1.2 KWH. TO THE HOLLOW\'S FLOOR: 3.1. WHAT GOES UP COMES DOWN THROUGH THE TURBINES AND PAYS MOST OF IT BACK.',
  'Chalked small in the corner, the working: lifting from the rim to a radius takes the spin squared times the difference of the radii squared, halved, a kilogram. To deck 121 that is 4.33 kJ a kilogram. To the Hollow, 11.0.',
];
export const W_SCHOOL = ['WHAT DID YOU HEAR', '(A) PUMPS', '(B) PUMPS', '(C) BOTH'];
export const W_SCHOOL_READ = ['The school groups\' slate. WHAT DID YOU HEAR · (A) PUMPS · (B) PUMPS · (C) BOTH.', 'Every answer below it is ticked, in thirty different hands, and somebody has drawn a pump with a face.'];
export const W_LOWP = ['NOODLES 0.96', 'BROTH FREE', 'TALK AS LOUD AS YOU LIKE.', 'YOU WILL HAVE TO.'];
export const W_WAIT = ['LISTENING GALLERY · WAITING LIST', 'SATURDAY MORNINGS: SCHOOLS', 'THE CHANGE AT 06:00: ASK THE DESK', 'NO TALKING DURING THE GAP.', 'NOBODY WILL TELL YOU OFF.'];

export function dutyLines(set) {
  return ['DUTY: SET ' + set, 'CHANGE AT 06:00', 'LAST LATE GAP: NONE IN 31 YEARS'];
}

export const W_BRONZE = 'BUSH, BRONZE, 140 G · FROM PUMP 31 · IN SERVICE 412 YEARS · PASSPORT 6-31-412';
export const W_BRONZE_READ = [
  'The bronze drawer, the bottom one of nine, on runners worn bright. Inside, on felt, one bush with a card tied to it.',
  W_BRONZE,
  'The card has been written on in at least six hands, and the oldest of them is in an ink nobody uses any more.',
];
export const W_PASSPORTS = [
  'Every piece on these racks has a card wired to it: where it came from, how long it turned, who took it out. The cards are called passports, and nothing leaves the room without one.',
  'An impeller from pump 9, 188 years in service, its vanes worn to knife edges. A shaft sleeve from pump 40, 61 years, scored where a bearing ran dry for an afternoon. A seal ring from pump 22, 3 years, which the card calls "a bad batch, not our fault".',
];
export const W_CASING_BOARD = ['CASING ROOM', 'EVERY PIECE HAS A PASSPORT.', 'NOTHING GOES OUT WITHOUT ONE.', 'BRONZE IN THE BOTTOM DRAWER.'];
export const W_RACK = [
  'A rack of impellers, the oldest at the bottom: bronze going brown, then green. The newest, at the top, is twelve years old and already looks tired.',
  'Seal rings on pegs by size, the largest as wide as a door. A label on the peg: RETURN TO THE PEG YOU TOOK IT FROM. THE PEG KNOWS.',
];

// what the listening rod on each pump sounds like (pump 17 has the tick)
export const ROD_SOUNDS = [
  'A deep steady note, and under it the water, like a tap left running a long way off.',
  'The same deep note, a little rounder. The bearing is cold to the cheek and perfectly still.',
  'A note so low it is more in your jaw than your ear. Nothing under it at all.',
  'A steady note with a faint hiss in it, the water going round the volute. All in order.',
  'The note, and very far down a slow throb, once every two turns: the other row, coming through the floor.',
  'Deep and even. You count to twenty and it does not change once.',
];
export const ROD_17 = 'A deep steady note and under it a tick, once a turn. Goran says the tick is fine. He has said so for nine years.';
export function tickFound(n) {
  return 'Pump 17, at the ' + ordinal(n) + ' rod you tried. The crew\'s test for a new hand is to find it by ear on the first night; most take about nine rods.';
}
export function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export const W_GAP_TOAST = 'For a second and a half you heard the drum without its pumps. Then the pumps came back, and you could not remember the silence.';
export const W_GAP_BELL = 'At the Change Desk the keeper lifts the hand bell and rings it once.';
export const W_GAP_STOP = 'Set A\'s motors cut. The note falls away, and for a moment nothing in the hall is turning.';
export const W_WAIT_TOAST = 'You sit on the front bench of the gallery and wait. People come in quietly behind you and take the benches.';
export const W_WAIT_TOO_LATE = 'The change is at six in the morning. You can sit here till then if you like.';

export const W_RAIL = [
  'Forty-eight pumps in two rows of twenty-four, casings three metres tall in night-blue with brass plates, and over the middle of the hall the main, as wide as a room, running a hundred and eighty metres to the far end.',
  'Every one of them is turning. From up here the whole hall is one note, and the rail under your hands is humming with it.',
];
export const W_RAIL_NIGHT = [
  'The night crew walks the rows in pairs with lamps, stopping at a rod now and then. The note is the same at three in the morning as at noon.',
  'Somebody below looks up, sees you, and lifts a hand.',
];
export const W_MAIN = [
  'THE MAIN · TO THE RISERS. Stencilled along it in letters a metre high, and under them an arrow pointing the way the water goes: up.',
  'Every litre that comes out of a tap in Sloe, from the Low decks to the High, went through here first.',
];
export const W_CRANE = ['The hall crane, parked at the back. CRANE · 40 T · LAST LIFT: PUMP 12, MOTOR B, NINE DAYS AGO. A pair of felt soles is hung on its hook to dry.'];
export const W_WOOL = 'Ear wool, from a box by the door: TAKE SOME. PAY THE TIN. Guests free. The hall becomes a very large room a long way off.';
export const W_WOOL_OUT = 'You take the wool out. The hall comes back all at once.';

export const W_DESK_BELL = ['The hand bell on the Change Desk: brass, the handle worn pale. A card under it says RUNG ONCE AT 05:59:30. NOT BEFORE. NOT TWICE.'];
export const W_DESK_LOG = [
  'The duty log, open at today. Each line is a crew, a set, a time, and a signature. The column headed LATE has nothing in it for thirty-one years of pages.',
  'In the margin, small, in a different hand: listen for the gap.',
];
export const W_CLOCK = (label) => ['The desk clock, a plain face with a sweep hand, set against the station\'s twice a day. It says ' + label + '.'];

export const W_NOODLES = 'Noodles in broth from the pot, 0.96, and the cook shouts the question about chili at you from a metre away. You shout back.';
export const W_BROTH = 'A cup of broth, free, from the urn. Mill broth, the same as the ring counter\'s, seasoned a little better because the crews complained.';
export const W_LOWP_TALK = [
  'Everyone in Low Pressure talks at the top of their voice, crews just off shift, still half deaf from the hall.',
  'At the next table somebody is explaining pump 17 to a new hand. "It ticks. It has always ticked. Goran says it is fine."',
];

export const W_SCHOOL_SAT = 'A school group is filing into the gallery, every child in ear wool, every one of them already pointing.';

export const W_LIFT_RIDE_DOWN = 'The crew lift drops twenty metres in about twelve seconds, its cage rattling in time with the pumps.';
export const W_LIFT_RIDE_UP = 'The crew lift climbs twenty metres to the gallery, and the hall falls away under the cage floor.';
