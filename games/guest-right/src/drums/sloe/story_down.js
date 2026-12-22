// story_down.js: the loud half (content/drums/sloe.md section 9, steps 5 and 7). Goran Takeda at the Change Desk in the
// Pump Hall, who gives the bronze, and Nkosi Bellamy, who conducts the Din and takes the new mouthpiece. Both talk out
// loud: the Keel and the Din never signed anything. Their spots are the landmark builders'.
import { NARR, F, has, day, hr, byTime } from './story_kit.js';

const night = (g) => hr(g) >= 21.9 || hr(g) < 6.6;
const DAY_KEEPER = 'The day keeper';

// ---------------------------------------------------------------------------------------------------- Goran
const GORAN_DAY = [
  'Down here it is all one noise. You stop hearing it after a week. You start hearing it again after twenty years.',
  'Forty-eight pumps. I can tell you which one has the tick. Seventeen. It is fine.',
  'The hush. Upstairs they have a quiet wood. Down here we have a waiting list of people who want to listen to pumps. Make of that what you like.',
  'Petition. Did not sign. Do not care. Never been to the lake. My shore turn came round when I was on nights.',
  'My daughter is a raker in Hush. She has not spoken in the wood since she was nine. She comes down and talks at me for an hour every Sunday.',
];
const GORAN_BRONZE = [
  { s: 'goran', t: (g) => (F(g)['sloe.gap'] ? 'That is the gap. One and a half seconds. Thirty-one years of them. Never late.' : 'You missed the gap. It was on time. It is always on time.') },
  { s: NARR, t: 'He reads Aud\'s slate with the ear wool still in, then takes it out to talk, which you gather is a compliment.' },
  { s: 'goran', t: 'Aud. Yes. She sends people down for bronze every ten years or so. Bronze, not brass. Of course.' },
  { s: NARR, t: 'He goes through into the Casing Room, and you hear the bottom drawer of nine run out on its worn runners, and back. He comes out with a bush on a string, a card tied to it.' },
  { s: 'goran', t: 'Bronze bush, pump 31, four hundred and twelve years in. Here is its passport. Bring back the shavings.' },
  { give: 'sloe-bronze-bush' }, { set: 'sloe.bronze' }, { meet: 'goran' }, { thread: 'sloe-mouthpiece', step: 3 }, { custom: 'Callings' },
  { s: 'goran', t: 'Every litre of water you drink upstairs, we lifted. A tonne to Hush is a kilowatt-hour and a bit. Nobody upstairs has ever thanked the water.' },
  { choice: [
    { t: 'Then thank you. For the water.', go: 'thank' },
    { t: 'Thank you for the bronze.', go: 'bronze' },
  ] },
  { label: 'thank' },
  { s: NARR, t: 'He looks at you for a long moment over his moustache.' },
  { s: 'goran', t: 'Huh.' },
  { s: 'goran', t: 'Thirty-one years. First one. I will tell the crew. They will not believe me, and then they will put it on the duty board.' },
  { set: 'sloe.thankedWater' }, { end: true },
  { label: 'bronze' },
  { s: 'goran', t: 'Tell Aud the bush is good. And go and eat in Low Pressure before you go up. Talk as loud as you like. You will have to.' },
];
export const TALK_GORAN = {
  goran: [
    // by day the desk is kept by the day crew: Goran is asleep in Pumpward
    { id: 'goran-off', priority: 95, when: (g) => !night(g), script: [
      { s: DAY_KEEPER, t: (g) => (F(g)['sloe.hornwright'] && !F(g)['sloe.bronze'] ? 'Goran? Nights. From ten. He is asleep in Pumpward and he sleeps like a pump, all the way down. Come before six and you will get him and the gap both.' : 'Goran is on nights. Day crew, set B. We change at two, and at six the hall changes sets. Gallery\'s up the stair.') },
    ] },
    { id: 'goran-bronze', priority: 80, when: (g) => night(g) && (F(g)['sloe.hornwright'] || has(g, 'sloe-bore-slate')) && !F(g)['sloe.bronze'] && (F(g)['sloe.gap'] || (hr(g) >= 6 && hr(g) < 6.6) || day(g) >= 2), script: GORAN_BRONZE },
    { id: 'goran-before', priority: 70, when: (g) => night(g) && (F(g)['sloe.hornwright'] || has(g, 'sloe-bore-slate')) && !F(g)['sloe.bronze'], script: [
      { s: NARR, t: 'He takes one plug of ear wool out, which is what he does instead of saying hello.' },
      { s: 'goran', t: 'Bronze, is it. After the gap. Sit in the gallery. Before six. Do not talk during the gap. Nobody will tell you off. You will just regret it.' },
      { meet: 'goran' },
    ] },
    { id: 'goran-night', priority: 10, when: (g) => night(g), script: [
      { s: 'goran', t: (g) => byTime(g, GORAN_DAY) },
      { meet: 'goran' },
    ] },
  ],
};

// ---------------------------------------------------------------------------------------------------- Nkosi
const NKOSI_DAY = [
  'The quiet blocks call us the Din. We call ourselves the Din. It is the one thing everybody agrees on.',
  'The hush is a fine thing. So is this. Sloe is both or it is nothing.',
  'I signed the petition twice by accident and they struck one off. Fair.',
  'A ride where a child can shout for three hours a day. In a wood the size of a country. That is not the end of anything.',
  'Every horn longer than its player. That is not a boast, that is the air.',
  'CONDUCTOR 4 on the scores. I have been CONDUCTOR 4 for eleven years. Some people are very hard to please.',
];
const NKOSI_GIVE = [
  { s: 'nkosi', t: 'Is that it. Give it here.' },
  { s: NARR, t: 'He holds it up to the bulbs. New bronze, turned slow, shining like a coin in his big hand. He tries it against his mouth without blowing, the way you would try a shoe.' },
  { s: 'nkosi', t: 'She read it. She said bronze. Of course she did.' },
  { take: 'sloe-mouthpiece' }, { call: (g) => { if (has(g, 'sloe-cracked-mouthpiece')) g.inv.take('sloe-cracked-mouthpiece'); } },
  { set: 'sloe.mouthpiece' }, { meet: 'nkosi' }, { thread: 'sloe-mouthpiece', step: 6 }, { custom: 'The mouthpiece' },
  { s: 'nkosi', t: 'Twenty metres of tube and the mouthpiece cracks. It is always the small part.' },
  { s: 'nkosi', t: 'The old one goes in the box with a name on it, and a child gets it who may never play. The mouthpiece is the player\'s. The tube is the drum\'s.' },
  { s: 'nkosi', t: (g) => (F(g)['sloe.aud'] ? 'Did she say anything else? Of course she did. The bell. I hold it too high. She has written that on a slate for thirty years.' : 'Aud turned every mouthpiece in this street for twelve years. Then she went upstairs to be quiet. We forgave her in about a week.') },
  { s: 'nkosi', t: (g) => (day(g) === 2 && hr(g) < 22 ? 'On the box at ten I can feel the Bellow through my shoes. Hold on to something.' : 'Friday. The Bellow is on Fridays, at ten. Be here, and hold on to something.') },
];
export const TALK_NKOSI = {
  nkosi: [
    { id: 'nkosi-give', priority: 80, when: (g) => has(g, 'sloe-mouthpiece') && !F(g)['sloe.mouthpiece'], script: NKOSI_GIVE },
    { id: 'nkosi-first', once: true, priority: 40, script: [
      { s: 'nkosi', t: 'Shut the doors behind you. All three. We are proud of our neighbours.' },
      { s: 'nkosi', t: (g) => (F(g)['sloe.aud'] ? 'You have been up to Aud with my bag. I can tell. You have the look of somebody who has been written at.' : (has(g, 'sloe-felt-bag') ? 'That is my bag. Femke gave it you. Take it up the wood, to Aud. She knows the bore. I do not, and I have blown it for twenty years.' : 'A wanderer in the Din on a ' + (g.clock ? g.clock.dayName() : 'weekday') + '. Turn your coat and stay.')) },
      { meet: 'nkosi' },
    ] },
    { id: 'nkosi-after', priority: 30, when: (g) => F(g)['sloe.bellow'], script: [
      { s: 'nkosi', t: (g) => (F(g)['sloe.mouthpiece'] ? 'You felt it. Through the shoes. Everybody did. The scores are still CONDUCTOR 4, mind. Some people are very hard to please.' : 'It buzzed. You heard it buzz. CONDUCTOR 2. I have never been so insulted, and they were right.') },
      { s: 'nkosi', t: 'She stands in the second lock. Door open a hand\'s width. Thirty-one years. Do not tell her I know.' },
    ] },
    { id: 'nkosi-day', priority: 5, script: [
      { s: 'nkosi', t: (g) => byTime(g, NKOSI_DAY) },
      { meet: 'nkosi' },
    ] },
  ],
};
