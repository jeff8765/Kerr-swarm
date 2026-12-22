// The Floor Room's words (content/drums/kittiwake.md, section 5, `floorroom`: the Walking Club; the regions in section 3;
// the custom "The Walking Club" and the discovery `home-lighter` in section 10). Numbers that depend on the deck (its
// round, the floor's speed, how much a walker gains or loses) are passed in, so every line is true where it is read.

// the fascia: [name, sub], by region
export const NAMES = {
  common: [['WALKING CLUB', 'we walk · on the floor'], ['THE FLOOR ROOM', 'walks on Sunday · tea after'], ['WALKING CLUB', 'right round the deck · prams welcome'], ['FLOOR ROOM', 'walking club · kilometres kept']],
  shed: [['WALKING CLUB', 'we walk · on the floor'], ['FLOOR ROOM', 'walks at the change'], ['WALKING CLUB', 'the shed walks · tea after'], ['THE FLOOR ROOM', 'kilometres kept since the founding']],
  league: [['WALKING CLUB', 'away walks · scarves welcome'], ['FLOOR ROOM', 'walking for the legs'], ['WALKING CLUB', 'the long way to the match'], ['THE FLOOR ROOM', 'kilometres, never goals']],
  loft: [['WALKING CLUB', 'for those who prefer the floor'], ['FLOOR ROOM', 'no sleeves past the peg'], ['THE FLOOR ROOM', 'we walk · they fly · tea for both'], ['WALKING CLUB', 'kept on the floor since the founding']],
  night: [['WALKING CLUB', 'night walks · the deck to ourselves'], ['FLOOR ROOM', 'walks at lamp-night · whisper'], ['WALKING CLUB', 'open 16:00 to 08:00'], ['THE FLOOR ROOM', 'the crews\' club · quiet by day']],
  terrace: [['WALKING CLUB', 'slow walks · canes welcome'], ['FLOOR ROOM', 'a short round · tea after'], ['THE FLOOR ROOM', 'walking since before the urn'], ['WALKING CLUB', 'half a g · twice the walk']],
};

// the club's own routes, taped on the map, by region (a room tapes four to six of them)
export const ROUTES = {
  common: ['the Washline round', 'School End and back', 'the Laundry loop', 'Coatpeg to the lifts', 'the Sunday round', 'the pram walk', 'Second Left and home', 'the Hundred Doors'],
  shed: ['the Spool Row round', 'the change walk', 'Pirnfield and back', 'the long way to the shed', 'the Warp End loop', 'the Doffings', 'the night-shift round', 'Beltside and home'],
  league: ['the away walk', 'the Heavyside loop', 'the warm-up round', 'Throwline and back', 'the long way to the ground', 'the Fixture Row round', 'the cool-down', 'the Half Time loop'],
  loft: ['the ground round', 'Netside on foot', 'the under-the-nets walk', 'Cordside and home', 'the floor round', 'the Sock End loop', 'the long way to the lifts', 'Plumbline and back'],
  night: ['the lamp-night round', 'the empty deck', 'Shutters and home', 'the quiet loop', 'Netdown to the lifts', 'the late breakfast round', 'Dim Row and back', 'the deck to ourselves'],
  terrace: ['the slow round', 'bench to bench', 'the Tea Rail loop', 'Old Wings and home', 'the short round', 'Gentle Rise and back', 'the urn walk', 'the Light Step loop'],
};

// the slate: the first line is always the same; the reply under it, in another hand, by region
export const SLATE_TOP = 'SOME OF US LIKE THE FLOOR.';
export const SLATE_REPLY = {
  common: ['All of us, here.', 'Some of us like the floor and a cup of tea.', 'All of us, and the prams.', 'Most of us like the floor on Sundays.'],
  shed: ['Some of us like the ceiling. Most of us like tea.', 'All of us, here.', 'We make it. They fly it. We walk.', 'All of us, after the change.'],
  league: ['All of us, here. Especially the heavy side.', 'The floor never lost a match.', 'All of us, and the legs agree.', 'Some of us like the pitch. Same thing.'],
  loft: ['All of us, here. Even in Netside.', 'Some of us like both. Leave the sleeves on the peg.', 'All of us, and our mothers.', 'The floor has been very good to us.'],
  night: ['All of us, here. Quietly.', 'Some of us like the floor at four in the morning.', 'All of us. We have seen enough flying.', 'On our nights off we walk very flat.'],
  terrace: ['All of us, here. We have tried the other.', 'All of us, slowly.', 'Eighty years up. Now the floor.', 'The floor and a bench every thirty metres.'],
};

// the keeper (open, walkers back), by region; a dozen numbers are passed in: n = deck, lap = km, laps = times round
export function keeperLines(rg, n) {
  const L = {
    common: [
      '"Sunday is the long one: right round, ' + n.lap + ' km, tea at the halfway. Children walk the first hour and ride the last on whoever is biggest."',
      '"We keep the kilometres on the board and the routes on the wall. Nobody keeps anything else. That is the whole club."',
      '"Sign the book and your route goes on the map in blue. Guests in blue, members in their own colour, and nobody argues about the colours."',
      '"People think a walking club is for people who cannot fly. It is for people who like walking. There is a difference and we know it."',
    ],
    shed: [
      '"We walk. On the floor. The shed\'s own club has said it longest, and we say it too."',
      '"Night shift comes off at four and walks home the long way. Round the deck, ' + n.lap + ' km, and bed. It takes the loom out of your shoulders."',
      '"' + n.laps + ' times round since the founding. Bodil\'s room is ahead of us and she will tell you so."',
      '"Two hundred and twelve of the shed have been up. Every one of the rest has been round. Ask me which I would rather."',
    ],
    league: [
      '"The eleven walks it the day before a match. Keeps the legs honest. The goalkeeper walks it twice, for the nerves."',
      '"This is the heavy end of the drum. You feel the floor here. Walk it every week and your bones say thank you on bones day."',
      '"We have a league of our own: kilometres, by club. We are third. Third has a slate."',
      '"Walk spinward to the ground and you arrive heavy. Walk home anti and you come back lighter. Like the ball, only slower."',
    ],
    loft: [
      '"Yes, a walking club, here, under the nets. Somebody has to keep the floor company."',
      '"Half the street has been up this month. We have been round this deck ' + n.laps + ' times. We are not in competition. We are winning."',
      '"Sleeves on the peg by the door, please. Nobody flies in the clubroom and nobody minds."',
      '"My mother never went up once. She says the floor has been very good to her. This was her chair."',
    ],
    night: [
      '"The deck is empty at four in the morning. Lamps down, streets quiet, and the whole round to ourselves."',
      '"We come off the net at seven, sleep till three, and walk at lamp-night on our nights off. On my nights off I lie very flat, except when I walk."',
      '"Speak low. Half the stair is asleep and the other half is walking."',
      '"' + n.lap + ' km round. At a crew\'s pace that is a night\'s breakfast walked off."',
    ],
    terrace: [
      '"Half a g up here. You walk twice as far on the same knees. That is the whole secret of the terraces."',
      '"The round on this deck is ' + n.lap + ' km. It was further when we were younger and lived lower down."',
      '"We walk at a metre a second and stop at every bench. There is a bench every thirty metres. We do not reach many kilometres."',
      '"I flew eighty years. Then I thought, I know what it looks like. The floor I am still finding out."',
    ],
  };
  return L[rg] || L.common;
}
export const KEEPER_EVENING = [
  '"Walkers back, shoes off, kettle on. This is the best hour of the club and it is not even on the board."',
  '"Everybody is telling everybody how far they went. It was the same distance for all of them. They tell it anyway."',
  '"Tea is on the table. Help yourself and do not sit in the good chair. You will see why."',
  '"Lamps down at eleven. Write your kilometres up before then or they do not count, and they do."',
];
// the walkers are out: the keeper minds the room
export const KEEPER_OUT = [
  '"They are all out on the round. I keep the kettle warm and the map straight."',
  '"Everybody is out. Back about the time on the board, give or take the tea at the halfway."',
  '"I stayed behind to re-tape the old route. The tape lifts where the sleeves brush the wall."',
  '"Out walking, the lot of them. You can follow them on the map if you know where to look. I do."',
];
// shut (outside hours), lamp-night, and the day-sleepers' room by day
export const SHUT = [
  'Shut. The chairs are pushed in, the kettle is cold, and only the beans have their lamp on.',
  'Nobody here. Shoes in pairs on the rack, laces tied together. A card on the book: "Back in the morning. Sign anyway."',
  'The room is shut. The map hangs in the half dark, the tapes gone grey, the pins still standing.',
  'Shut till morning. The tally board has been written up and the chalk lined on its ledge.',
];
export const NIGHT = [
  'Lamp-night. One low lamp by the door, the map dim on the wall, and the tub of beans lit like a window.',
  'After eleven the club keeps the bean lamp and nothing else. That was voted. The beans won.',
  'The lamps are down. The good chair is empty for once, its blanket folded on the arm.',
  'Lamp-night, and the room is dark but for the beans. Somebody has left a cup on the tally ledge.',
];
export const ASLEEP = [
  'A rose ribbon on the handle. The crews are asleep upstairs and the club is shut till 16:00. The beans keep their lamp.',
  'DIM ON PURPOSE, says a card on the book. The members sleep by day. Walks at lamp-night.',
  'Curtains drawn, chairs up, a ribbon on the kettle. Breakfast is at four in the afternoon.',
  'Quiet. The club opens at 16:00, when the crews wake. The map waits in the dark.',
];

// ---- the numbers, worked for this deck: n = { deck, r, V, g, lap (km), km (since the founding), laps, pct, hm }
export function deckNumbers(dk, seed) {
  const lap = 2 * Math.PI * dk.r / 1000, u = 1.35, pct = 200 * u / dk.V;
  const km = Math.round((3000 + (seed % 6000)) / 10) * 10, laps = Math.round(km / lap);
  const s = lap * 1000 / u, hm = Math.floor(s / 3600) + ' h ' + String(Math.round((s % 3600) / 60)).padStart(2, '0');
  return { deck: dk.deck, r: dk.r, V: dk.V, g: dk.g, lap: lap.toFixed(1), km: km.toLocaleString('en-GB'), laps, pct: pct.toFixed(1), hm, u };
}
// the tally board (a chalk sign)
export function tallyLines(n) {
  return ['SINCE THE FOUNDING: ' + n.km + ' KM', 'THIS DECK RIGHT ROUND: ' + n.lap + ' KM', 'WALKED ROUND: ' + n.laps + ' TIMES'];
}
// the plate by the map, and what the keeper adds when you read it (`home-lighter`)
export function plateLines(n) {
  return ['Walk spinward and you weigh a little more; walk home anti and a little less.',
    'At 1.35 m/s on deck ' + n.deck + ' it is ' + n.pct + ' in 100 each way. You come home lighter than you went.'];
}
export function plateMore(n) {
  return [
    'The floor here goes round at ' + Math.round(n.V) + ' m/s. Walk with it and you go round a little faster than the floor, so you press a little harder on it. Walk against it and you press a little less.',
    'Two times your pace over the floor\'s speed: 2 × 1.35 over ' + Math.round(n.V) + '. Lower decks are slower, so the club on deck 20 feels it more than a club on deck 300.',
    'A walker of 70 kg comes home ' + (0.7 * Number(n.pct)).toFixed(1) + ' kg lighter than she went. She puts it back on at tea.',
    'Nobody can feel it. Everybody says they can. The club has voted that they can.',
  ];
}
export const MAP = [
  'The whole deck, unrolled along the wall: every street of the round, and the routes taped over it in the members\' colours. A red pin says YOU ARE HERE.',
  'The map runs right round the deck. Where the tape crosses the edge on the right it carries on from the edge on the left, which confuses guests for about a week.',
  'Pins at the ends of the routes, a ribbon of tape for each walker. Older tape has gone pale. Some of it is older than the keeper.',
  'Pencilled on the map, very small, are the benches. Somebody has counted them: one every thirty metres, near enough.',
];
export const BOOK_PROMPT = 'Sign the book';
export const BOOK = [
  'Guests may walk with us on Sundays. Bring shoes you trust.',
  'Sign here, and say how far. Guests in blue. Members in their own colours.',
  'Visitors: write where you came from. We will tape you a route home.',
  'A guest page: "Name · from · how far · shoes". Most guests leave the last one blank.',
];
export function walkCalls(n) {
  return [
    ['Out of the door, spinward. Heavier by ' + n.pct + ' in 100.', 'Spinward first, while the legs are fresh.', 'Out and spinward. Feel that. You cannot.', 'Spinward, past the lifts.'],
    ['Past the lifts and the long benches.', 'A quarter round. Shoes still good.', 'Past the school end. Wave.', 'A quarter. Somebody always wants to stop here.'],
    ['Halfway. Tea at the halfway bench.', 'Halfway round: ' + (Number(n.lap) / 2).toFixed(1) + ' km. Tea.', 'Halfway, and the tea. Ten minutes and not one more.', 'The halfway bench. Everybody sits.'],
    ['Turning for home, anti. Lighter by ' + n.pct + ' in 100.', 'Home is anti. Your feet will thank you, very slightly.', 'Anti now, and lighter. Not so you would notice.', 'The long way home, anti.'],
    ['Home. ' + n.lap + ' km, ' + n.hm + ' at a walking pace.', 'Back, and lighter than you went.', 'In through the door, shoes off, kettle on.', 'Home. Write it up before the lamps go down.'],
  ];
}
export function walkDone(n, k) {
  return [
    'Your route is taped on the map in blue. ' + n.lap + ' km right round deck ' + n.deck + '; the club would have taken ' + n.hm + '. Guests signed this visit: ' + k + '.',
    'Taped in blue, pinned at both ends. The keeper writes your kilometres on the board: ' + n.lap + '. You came home ' + n.pct + ' in 100 lighter.',
    'A blue route, right round. "That is ' + n.lap + ' km on the board," says the keeper, "and the club\'s ' + (n.laps + 1) + 'th time round, if we count guests. We count guests."',
    'Blue tape, two pins, one line in the book. "Come on a Sunday and do it with your feet," says the keeper.',
  ];
}
export const BEANS = [
  'Our lamps are kept low and the saving lights this tub. Beans: 31 pods this year. Eaten: none. Admired: all.',
  'The tub of beans under its lamp, the brightest thing in the room. A card: "Paid for by the dim. Do not water, Arne waters."',
  'Runner beans up strings to the ceiling. A tally of pods on the tub in pencil, and under it: "Not for eating. For looking at."',
  'The bean lamp is on its own switch with a card over it: "NEVER". The beans have never been in the dark.',
];
export const SHOES = [
  'The shoe bench: lasts in three sizes, polish, a box of laces, and a card: "Mend before you walk, not after."',
  'Shoes in pairs under the bench, laces tied together, each pair tagged with a name and a distance.',
  'A last with a half-mended shoe on it, the new sole pinned and waiting. A brush, a tin, a rag gone black.',
  'Polish, brushes, a jar of tacks, and a card: "Club shoes for guests. Size on the heel. Bring them back."',
];
export const CHAIR = [
  'The good chair, by the tea table. An old member asleep in it, shoes off, a blanket over her knees. Nobody wakes her.',
  'The good chair. The member in it has walked the deck round more times than anybody here and says so when awake.',
  'The good chair, its arms worn pale. Asleep in it, a man with a route pin in his lapel.',
  'The good chair: a card on the back says "Members of thirty years". The one in it is breathing very evenly.',
];
export const TEA = [
  'Mismatched chairs round a long table, a kettle, a tin of biscuits, and cups with names on.',
  'The tea table: every cup different, every chair different, one teapot. A rota on the wall says whose turn it is.',
  'A kettle on the table, warm. Walkers back from the round sit shoes off, telling each other how far.',
  'The tea is 0.1 kWh a pot, in a tin with a slot. The tin is usually over.',
];
