// The Din's words (content/drums/sloe.md, section 6, "The Din"; the signs are merrow-rows.md's unless marked). Capitals
// carry the noise; there is no exclamation mark anywhere in Sloe, even here.

export const SUB = 'Bellowside · deck 44 · Ring Three';

export const QUIET_SIDE = {
  step: 'LAST QUIET STEP',
  shut: 'SHUT ALL THREE DOORS. ALL THREE.',
  proud: 'WE ARE PROUD OF THEM. FROM HERE.',
  fault: 'IT IS NOT A FAULT. THEY LIKE IT.',
  coat: 'TURN YOUR COAT',
  doors: [['THE FIRST DOOR', '12 CM OF FELT AND BIRCH'], ['THE SECOND DOOR', '26 CM'], ['THE THIRD DOOR', '46 CM. THEN THE DIN.']],
};

export const SIGNS = {
  banner: 'NEVER SIGNED THE HUSH',
  cloth: 'QUIET IS A CHOICE. SO IS THIS.',
  earlies: 'SOME OF US ARE ON EARLIES.',
  earliesAnswer: 'SO ARE WE. COME DOWN.',
  bandNight: ['BAND NIGHT', 'FRIDAYS, SINCE ANYONE REMEMBERS', 'HORNS FROM 20:00', 'THE BELLOW AT 22:00', 'STALLS TILL 01:00'],
  baffle: 'FELT BAFFLE, FITTED BY SLOE',
  baffleSub: 'painted by the Din',
  complaints: 'COMPLAINTS',
  quietHour: 'QUIET HOUR 3 TO 4 A.M. (TRY IT)',
  hornsLong: ['WHY THE HORNS ARE LONG', 'Sound runs 1.8 times as fast in our air,', 'so a note needs 1.8 times the tube.', 'Trombone: 2.7 m in old air, 4.9 here.', 'Tuba: 5.5, 9.9. The Bellow: 11, 19.8.', 'The drums are the size they are anywhere.'],
  bellow: ['THE BELLOW', 'subcontrabass · 19.8 m of tube', '11 m in old air', 'the street is 16 m tall', 'Fridays at ten'],
};

// the stalls along the galleries' foot (index: which bay)
export const STALLS = [
  { key: 'buns', name: 'TONIGHT', lines: ['BUNS 0.6', 'TWO IF YOU SING', 'NOODLES 0.4', 'LOUDER ONES 0.5'], awning: '#cf452c' },
  { key: 'haircut', name: 'HAIRCUTS', lines: ['WE TALK THE WHOLE TIME'], awning: '#b8913a' },
  { key: 'slates', name: 'SLATES HALF PRICE', lines: ['Nobody here wants one.'], awning: '#4a4f6b' },
  { key: 'gin', name: 'GIN BY THE JUG', lines: ['Not by the glass.', 'Never by the glass.'], awning: '#7a2a2a' },
  { key: 'tea', name: 'LOUD TEA', lines: ['OPEN ALL DAY', 'TEA 0.15'], awning: '#cf452c' },
  { key: 'horns', name: 'HORNS HIRED BY THE METRE', lines: ['TUBAS BY THE COIL', '0.05 A METRE AN EVENING'], awning: '#b8913a' },
  { key: 'wool', name: 'EAR WOOL', lines: ['TAKE SOME. PAY THE TIN.', 'FREE TO CHILDREN AND GUESTS'], awning: '#dcdccf' },
  { key: 'scores', name: 'SCORES', lines: ['KEPT SINCE ANYONE REMEMBERS'], awning: '#55624c' },
];

export const STALL_TALK = {
  buns: { who: 'The bun stall', lines: ['"BUNS. Two if you sing. You there, you are not singing."', '"Louder ones are half a hundredth more. They are not bigger. They are louder."', '"We shout the price because it is the Din. The price is the same as anywhere."'] },
  haircut: { who: 'The barber at the stall', lines: ['"Sit down. So I said to her, a slate is a door you close politely. She wrote BUT on it. In red."', '"We talk the whole time. Hold still. No, keep talking, hold still with your head."', '"I did a raker from Hush last week. Not one word. Best cut I ever gave. I talked for both of us."'] },
  slates: { who: 'The slate stall', lines: ['"Half price. Seven and a half for a new one. Nobody here wants one, which is why."', '"People from upstairs buy them as a joke and then use them. That is the drum for you."', '"Red chalk sells. People come to the Din to shout, and some of them shout on slates."'] },
  gin: { who: 'The gin stall', lines: ['"By the jug. Upstairs it is by the glass and never in the wood. Down here it is by the jug and never in the Bellow\'s bell."', '"Sloe gin from the hedges, and the sloes are counted. Every one."', '"A jug is four glasses. Four glasses is a conversation. That is our rule."'] },
  tea: { who: 'Loud Tea', lines: ['"Loud tea. It is the same tea. We just say it loud."', '"Never signed. Never will. Went up to the wood last month, mind. Lovely. Did not say a word."', '"Earlies tomorrow. I will be in bed by the Bellow, or under it."'] },
  horns: { who: 'The hornwright\'s stall', lines: ['"Hired by the metre. A trombone is four point nine metres and a quarter of an evening\'s pay."', '"Mouthpieces are yours. Tubes are ours. That is the whole of the law down here."', '"It is two metres too long for my flat. I keep it in the stair. The stair does not mind."'] },
  wool: { who: 'The ear wool box', lines: ['A box of ear wool and a tin. TAKE SOME. PAY THE TIN. Under it in chalk: FREE TO CHILDREN AND GUESTS.'] },
  scores: { who: 'The score chairs', lines: ['"My gran keeps score. She gave the tubas a nine. She hates the tubas."'] },
};

export const SCORES_CARD = ['SCORES', 'TROMBONES 7', 'TUBAS 9', 'HERALDS 6', 'CONDUCTOR 4'];

export const SCORE_WOMEN = [
  '"Nine to the tubas. I hate the tubas. Nine."',
  '"Conductor four. He has been four for eleven years. He is very good. Four."',
  '"Heralds six. They were sharp in the third bar. I heard it through my wool."',
  '"We keep score because somebody has to and we have the chairs."',
];

export const DANCE = [
  'You jump and come down a hair\'s breadth spinward of where you left. Nobody notices. Everybody is doing it.',
  'Somebody takes both your hands, swings you round once, and is gone into the crowd.',
  'You dance badly and loudly. In the Din that counts as dancing well.',
];
export const RING_EDGE = 'The chalk ring is worn through on its spinward side and fresh on its anti side. A 0.4 m jump here is in the air 0.59 s and lands 1.8 cm spinward: a whole night of dancers walks the ring round.';

export const EAR_WOOL_ON = 'You twist the wool in. The Din becomes a very large room a long way off.';
export const EAR_WOOL_OFF = 'You take the wool out. The Din comes back all at once.';
export const COAT = 'You turn your coat inside out and put it on again, lining out. It says you came for the noise. It stays turned until you are home.';

export const BELLOW = {
  hush: 'The conductor climbs the box. The stalls stop shouting, which in the Din counts as silence.',
  climb: 'The slide-runners step back. Three players climb the gantry to the mouthpiece.',
  note: 'The note.',
  roar: 'Every horn in the street is longer than its player. The Bellow is longer than the street is tall.',
  cracked: 'It plays on the cracked mouthpiece. Under the note, a buzz, like a comb and paper held against a door. The score chairs confer.',
  turned: 'It plays on the mouthpiece you carried. Clean all the way down.',
  notTonight: ['The Bellow plays on Fridays at ten. Tonight its bell is plugged with a felt bung the size of a cartwheel. Somebody has chalked NOT TONIGHT on the plate below, and somebody else has added SORRY.'],
  wait: 'Wait for the Bellow',
};

export const CONDUCT = {
  prompt: 'Take the box',
  intro: ['The conductor hands you the stick without a word, which for him is a speech.', 'Call the sections in. Eight bars. The score chairs are watching.'],
  sections: [
    { label: 'Heralds', value: 'heralds', sub: 'the tune, up top' },
    { label: 'Trombones', value: 'trombones', sub: 'off the beat, slides out' },
    { label: 'Long horns', value: 'longhorns', sub: 'from the gallery, holding the chord' },
    { label: 'Tubas', value: 'tubas', sub: 'the roots, from the floor' },
    { label: 'Everybody', value: 'all', sub: 'forty horns' },
    { label: 'LOUDER', value: 'louder', sub: 'everybody, and the street with them' },
    { label: 'Cut', value: 'cut', sub: 'a bar of nothing' },
  ],
  verdicts: [
    'The score chairs hold up a slate between them: WANDERER 2. One of them adds, in smaller chalk, BRAVE.',
    'WANDERER 4. The same as the conductor. He looks delighted and offended at once.',
    'WANDERER 6. A roar from the galleries. Somebody bangs a pot.',
    'WANDERER 8. The old women confer for a long time. The street waits. Then the eight, in red.',
  ],
};

export const SLIDE = {
  card: ['THE CALL', 'FOR A RUNNER', '1 · 4 · 2 · 6', 'ROD ON THE CROOK'],
  prompt: 'Take the rod',
  intro: 'The player puts the mouthpiece to her lips and nods at the rod. The slide is 1.35 m out in first position and 2.4 m in seventh. Your arm is 0.7 m. Run it for her: the call is chalked on the card.',
  good: 'Four notes, all four true. The player takes the horn from her lips long enough to nod at you.',
  bad: 'She plays what you give her, which is not the call. She nods anyway, kindly, and holds out the rod for another go.',
};

export const NKOSI_LINES = ['Nkosi Bellamy conducts the Din\'s band every Friday from this box. CONDUCTOR 4 on the scores, for eleven years.'];
