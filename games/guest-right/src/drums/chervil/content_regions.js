// Chervil's region words: the names, dishes, pride lines and notices of six of its seven regions (content/drums/
// chervil.md, sections 4 and 10), the places records of the six new lot keys (section 5) and the regions' overheard
// lines. Ringside has no lists here: it reads as Chervil always has (src/content/city.js), so Candlewick's neighbours
// keep their names, halls, dishes and prides. FAMILY and GIVEN stay Chervil's everywhere: names are worn from every
// language and do not cluster by quarter.
//
// A region's NOTICES go up on its court and street notice pillars in place of the drum's own (src/city/court.js and
// src/city/streets.js read them through regionList). Each is [title, line, line...], as in src/content/city.js.

// ---- the Sittings (section 4): plainly ordinary
export const SITTINGS_NAMES = {
  BLOCK_FIRST: ['Pinafore', 'Mitten', 'Slipper', 'Dustpan', 'Bucket', 'Satchel', 'Pencil', 'Crayon', 'Ruler', 'Duster', 'Blanket', 'Rota', 'Hamper', 'Airer', 'Tumble', 'Rinse', 'Lather', 'Cupboard', 'Cushion', 'Doormat', 'Teacup', 'Biscuit', 'Muffin'],
  BLOCK_LAST: ['ham', 'green', 'by', 'bury', 'hill', 'combe', 'sted', 'gate', 'haven'],
  BLOCK_WHOLE: ['Two Sittings', 'Half Past Five', 'Seven Sharp', 'The Rota', 'Clean Towels', 'School Run', 'Washing Up', 'Plates Back', 'Wet Floor', 'Bath Night', 'The Thursdays'],
  AVENUE_LAST: ['Drive', 'Rise', 'Terrace', 'Mall', 'Broadwalk'],
  STREET_LAST: ['Path', 'Twitchel', 'Snicket', 'Vennel', 'Drift'],
  STREET_FIRST: ['Crayon', 'Towel', 'Homework', 'Spinball', 'Rota', 'Sitting', 'Bath', 'Lunch', 'Pram', 'Scooter', 'Tuesday', 'Plate', 'Ruler', 'Mop', 'Clean', 'Halfpast', 'Doormat'],
  centreNames: ['{block} Hall', 'The {avenue} Hall', "{cook}'s Hall"],
  HALL_DISHES: [
    ['school-night noodles', 'Mild, quick and the same every Tuesday, which is what the half past five sitting wants.'],
    ['tray bake of greens and vat cheese', 'Cut in squares at the pass. The corners go to whoever cleared last week.'],
    ['rice and three pickles', "The pickles are the block's crocks. The rice is the Mill's, and free."],
    ['starch pancakes', "The Mill's starch, fried once at the evening price, under one big lid."],
    ['mild curry and flatbread', 'Mild at half past five. At half past seven the chilli comes out of the cupboard.'],
    ['custard and stewed berries', 'Pudding on Fridays. Vat egg set on the loop, berries from the larder.'],
  ],
  BLOCK_PRIDE: [
    'Two sittings a night for 96 years, and the half past five has never started late.',
    'Third in the Low-deck spinball league, four seasons running.',
    'Its laundry has reunited 11,406 odd socks with their owners.',
    'Gave leave for 3 thirds this year and had room for 2. We know.',
    'Its choir has 38 members and has been told it improved, once.',
  ],
  NOTICES: [
    ['Sittings', 'Half past five: flats 1 to 60.', 'Half past seven: flats 61 to 118.', 'Swaps at the office. No swapping a swap.'],
    ['Low-deck spinball', 'After nine weeks: Seven Sharp 14, Halfpast Green 12.', 'Rota Hill 12, us 11.', 'Towel Green 3. They know.'],
    ['Lost', 'One school shoe, left foot, laces knotted twice.', 'The other one is very sad.'],
    ['To the Yeses', "From Halfpast Green's court: four leaves with room for two.", 'We would like our share of the Hollow draw back.', 'Under it: Come and hold one of the babies and say that.'],
    ['Laundry', 'Machine 3 is mended. Machine 4 is not.', 'Machine 4 has never been mended. Machine 4 is a shelf now.'],
    ['Choir', 'Tuesdays at 19:00, after the second sitting.', '38 members. Altos wanted. Altos would be lovely.'],
  ],
};

// ---- the Lidworks (section 4): the back of house
export const LIDWORKS_NAMES = {
  BLOCK_FIRST: ['Spinner', 'Burnisher', 'Swage', 'Kiln', 'Slip', 'Saggar', 'Pugmill', 'Trestle', 'Dowel', 'Roller', 'Handle', 'Hinge', 'Tinplate', 'Pewter', 'Flange', 'Crimp', 'Mandrel', 'Board', 'Scraper', 'Linen', 'Damask', 'Calico', 'Glost'],
  BLOCK_LAST: ['works', 'shed', 'bay', 'gate', 'cote', 'field', 'wharf', 'ford', 'staithe'],
  BLOCK_WHOLE: ['The Lid Floor', 'Forty Thousand Lids', 'Spun Rim', 'Pass End', 'Clay Store', 'The Long Trestle', 'Linen Press', 'Tablewrights', 'Seconds Shelf', 'Planished', 'Turned Feet'],
  AVENUE_LAST: ['Haul', 'Gantry', 'Ramp', 'Causeway', 'Spine'],
  STREET_LAST: ['Bay', 'Slip', 'Chute', 'Dock', 'Siding'],
  STREET_FIRST: ['Spinner', 'Kiln', 'Slip', 'Clay', 'Trestle', 'Linen', 'Carrier', 'Freight', 'Dent', 'Burnish', 'Saggar', 'Board', 'Damask', 'Rim', 'Pass', 'Haul', 'Glost'],
  centreNames: ['The Pass at {block}', '{block} Pass Hall', "The Eleven O'Clock"],
  HALL_DISHES: [
    ["the eleven o'clock", 'Rice, broth, a mycelium skewer and a pickle, at eleven, for people who started at six.'],
    ['late-table noodles', 'Thick noodles in a broth held since noon, for carriers and cooks off service at half past ten.'],
    ['standing buns', 'Steamed, filled with vat cheese and greens, made to be eaten with one hand.'],
    ['kiln-night stew', 'Held on the loop all night while the kilns fire at the night price. Ready when they are.'],
    ['offcut pie', 'A Mill crust round whatever the larder had too little of. Nobody gets the same slice.'],
    ["burnisher's rice", 'Fried once, for everybody, at the minute the lathes stop.'],
  ],
  BLOCK_PRIDE: [
    'Trued 37,000 lids last year and dented none of them on purpose.',
    'Its kilns have fired every night but the Quiet for 210 years.',
    "Its joiners made the Ring 2 hall's table: 124 m, in 31 lengths.",
    'Carried 6,300 crates up from the Keel this year without a broken crock.',
    'Its late table has fed hall cooks from 1,100 blocks.',
  ],
  NOTICES: [
    ['Lid floor', 'This week: in 712, trued 704.', 'Melted and respun 8. New 0.', 'No. 211 still not here.'],
    ['Kiln rota', 'Firing at the night price, 01:00 to 05:00.', 'Open a kiln to look, and you fire the next one.'],
    ['Late table', 'At half past ten. Hall cooks off service eat free, and carriers.', 'Everyone else 0.40, and bring your own lid.'],
    ['Offcut market', 'In the court, daily. Tablecloth by weight, 0.6 a kilo.', 'Bench slats 0.2. Lids past saving 0.05, for planters.'],
    ['The trolley', 'To whoever leaves one across the street at six:', "the carriers know your name. The carriers know everyone's name."],
    ['Apprentices wanted', 'Fifteen and over: spinning, burnishing, joinery, the kilns.', 'Six years. You will be good at it by the fifth.'],
  ],
};

// ---- the Small Tables (section 4): the never-joined. Their centre is the cookhouse; its "dishes" are what the
// cookhouse offers today.
export const SMALLTABLES_NAMES = {
  BLOCK_FIRST: ['Skillet', 'Griddle', 'Casserole', 'Ramekin', 'Steamer', 'Wok', 'Hotpot', 'Saucepan', 'Stockpot', 'Tumbler', 'Napkin', 'Dresser', 'Curtain', 'Sill', 'Doorstep', 'Kitchen', 'Sideboard', 'Platter', 'Spatula', 'Coddle', 'Braise', 'Simnel', 'Hotplate'],
  BLOCK_LAST: ['home', 'stead', 'cot', 'house', 'garden', 'sett', 'bield', 'holm', 'worth'],
  BLOCK_WHOLE: ['Own Kitchen', 'Four at Table', 'Supper at Home', 'Our Pot', 'A Pot Each', 'Home by Six', 'Six Chairs', 'Lamp in the Window', 'The Back Kitchens', 'Shut Door', 'Family Plates'],
  AVENUE_LAST: ['Terrace', 'Crescent', 'Gardens', 'Green', 'Mews'],
  STREET_LAST: ['Place', 'Court', 'Yard', 'Steps', 'Corner'],
  STREET_FIRST: ['Pot', 'Skillet', 'Napkin', 'Curtain', 'Dresser', 'Supper', 'Gravy', 'Hotpot', 'Sill', 'Window', 'Family', 'Doorstep', 'Cosy', 'Stockpot', 'Simmer', 'Platter', 'Saucepan'],
  centreNames: ['{block} Cookhouse', 'The Cookhouse', 'The {street} Stoves'],
  HALL_DISHES: [
    ['the swap pot', 'Four households cooked double tonight. Bring a dish, take a dish, bring it back washed.'],
    ['a lesson in dumplings', 'Flat 4 · 12 is folding at five for anyone who wants to learn. Bring Mill flour and patience.'],
    ['the stove rota', 'Stoves 1 to 12 free from half past four. Stove 7 runs hot. Everybody knows.'],
    ['the Mill table', 'Rice, broth and the Nine at the far end, free, for anyone, as in every block.'],
    ['slow beans', "On the loop since morning in the corner pot. Ask before you lift the lid: it is somebody's."],
    ["the guest's plate", "This week's guest's chair is at flat 6 · 3. They cook mild. Say if you want it hot."],
  ],
  BLOCK_PRIDE: [
    'Voted 1,840 to 412 to keep its kitchens, and would again.',
    "Fed 31 guests at the guest's chair this year, at 19 different tables.",
    '48 stoves in the cookhouse and a waiting list for none of them.',
    'Three generations under one door in 1 flat in 4.',
    'Its oldest pot has been in one family 260 years and is still on stove 9.',
  ],
  NOTICES: [
    ["The guest's chair", 'This week flat 6 · 3. Next week flat 9 · 14.', 'The week after: free. Sign at the cookhouse.'],
    ['Hall or kitchens', 'Last asked 31 years ago: Kitchens 1,840, Hall 412.', 'Anyone may ask again. Nobody has.'],
    ['Found', 'On the swap shelf: a blue pot, no name, very good soup in it.', 'Owner please claim the pot. The soup is gone.'],
    ['Stove 7', 'Has been looked at. It runs hot. That is how it runs.', 'Please stop writing it on the rota.'],
    ['Felt cosies', "Remade at the tailor, 0.3 each, in your household's colour.", "Three weeks' wait before Knotnight."],
    ['Booking Day', 'This block: Sun 71, Hall fund 29.', 'The twenty-nine are welcome at the cookhouse all the same.'],
  ],
};

// ---- the Lent Decks (section 4): the unsuited and the resting
export const LENT_NAMES = {
  BLOCK_FIRST: ['Sofa', 'Crate', 'Boxroom', 'Promise', 'Sublet', 'Lodger', 'Futon', 'Ribbon', 'Banner', 'Postcard', 'Spare', 'Tenant', 'Blind', 'Shutter', 'Corkboard', 'Gift', 'Lamplit', 'Teaspoon', 'Dimmer', 'Toaster', 'Twin', 'Couple', 'Inkpot'],
  BLOCK_LAST: ['flat', 'step', 'berth', 'span', 'cove', 'grove', 'hope', 'gap', 'fast'],
  BLOCK_WHOLE: ['Five Years', 'Till a Place', 'Spare Keys', 'Count End', 'Lent Rooms', 'First Rooms', 'Boxes Still', 'Borrowed Light', 'Night Kettle', 'Two Mugs', 'Second Key'],
  AVENUE_LAST: ['Concourse', 'Esplanade', 'Mall', 'Ramble', 'Strand'],
  STREET_LAST: ['Spur', 'Loop', 'Link', 'Hatchway', 'Stair'],
  STREET_FIRST: ['Sofa', 'Crate', 'Promise', 'Key', 'Loan', 'Paper', 'Futon', 'Carton', 'Mug', 'Lodger', 'Sublet', 'Spare', 'Night', 'Banner', 'Postcard', 'Ribbon', 'Refuge'],
  centreNames: ['{block} Thursdays', 'The Felt Tables', "{cook}'s, Thursday to Sunday"],
  HALL_DISHES: [
    ['Thursday noodles', 'The night everybody comes. Broth since Monday, when the cook was lent to another block.'],
    ['toast and the Nine', 'Hall shut tonight. Toast at the standing counter, a bowl of the Nine, and no remarks.'],
    ['first-flat curry', "The recipe last year's refuge families brought. We cooked it wrong for months and they were kind."],
    ['Sunday fried rice', 'Fried once for the whole room, with what the couples brought of their own attempts in the week.'],
    ['cold sesame noodles', 'Cheap, quick, eaten at the felt tables in about four minutes.'],
    ['soup for two', 'A pot for two with one lid, because most of this hall comes in pairs.'],
  ],
  BLOCK_PRIDE: [
    'Lent 38 flats this year; 26 couples moved on to a place of their own.',
    'Took in 9 refuge families this year. Their names are on the doors, under ours.',
    '1,600 paper lamps, every one made by whoever hung it.',
    'Its band has practised in the court for 3 years and will play in public soon.',
    'Its hall cooks 4 nights a week and is full on all 4.',
  ],
  NOTICES: [
    ['Margin flats', 'This block, this year: lent 38, loans ended 35, to a place 26.', 'Renting rooms 7. Swapped to another drum 2. Lent for life 4.'],
    ['Hall', 'Thursday to Sunday. Monday to Wednesday our cook is lent to Rota Hill,', 'who give her back fed. The Mill table never shuts.'],
    ['Welcome', 'To the Bakshi family at 22 · 7, in by refuge on Tuesday.', 'They need chairs, a kettle and somebody to explain spinball.'],
    ['Band practice', 'In the court till 22:00.', 'Complaints to the drummer, who is also the complaints officer.'],
    ['Room', 'On deck 60, for a couple whose loan has ended. 0.9 a day.', 'Lids on, shoes off, and tell me about your day.'],
    ['Lost', 'Our second key, on a green ribbon. Also our first key, also on a green ribbon.', 'We are on the stair.'],
  ],
};

// ---- Lamplough (section 4): the sun side. "Kelvin" in the design's first halves is a real person's name as well as
// a unit, so Glimmer stands in its place.
export const LAMPLOUGH_NAMES = {
  BLOCK_FIRST: ['Gel', 'Prism', 'Filter', 'Rosewater', 'Gilt', 'Lustre', 'Hue', 'Tint', 'Sunline', 'Daybreak', 'Orchard', 'Graft', 'Espalier', 'Blossom', 'Bruise', 'Rose', 'Gold', 'Opal', 'Halo', 'Twilight', 'Lumen', 'Glimmer', 'Sconce'],
  BLOCK_LAST: ['bank', 'brae', 'sward', 'shaw', 'crest', 'wold', 'glade', 'howe', 'bourne'],
  BLOCK_WHOLE: ['Far Bank', 'Twenty Minutes Gold', 'Another Hour', 'First Light', 'Orchard Rows', 'The Rail', 'Gel Drawer', 'Brush Crew', 'Painted Morning', 'Bruise and Rose', 'Sun Side'],
  AVENUE_LAST: ['Prospect', 'Rise', 'Lookout', 'Brow', 'Vista'],
  STREET_LAST: ['Glade', 'Stair', 'Light', 'Steps', 'Ride'],
  STREET_FIRST: ['Gel', 'Prism', 'Rose', 'Gold', 'Bruise', 'Orchard', 'Graft', 'Sunline', 'Gilt', 'Tint', 'Brush', 'Pruning', 'Firstlight', 'Hue', 'Opal', 'Wire', 'Easel'],
  centreNames: ['The Morning Hall', '{block} Morning Hall', "{cook}'s Breakfasts"],
  HALL_DISHES: [
    ['dawn porridge', "At a quarter past nine, after the dawn. Preserved berries on top in the morning's colours, roughly."],
    ["the painter's breakfast", 'Vat eggs, flatbread and green sauce. Whoever painted this morning eats first and is not asked about it until they have.'],
    ['windfall compote', "The Hollow's bruised fruit that cannot be given, cooked down with Mill sugar. A spoon each."],
    ['honeycomb steamed cake', "The Dawn Stand's recipe, traded for a week of our gel drawer."],
    ["the five o'clock cold plate", 'Under lids on the pass: pickles, cheese, bread, a salad if the racks were kind. Help yourself and go to bed.'],
    ['tomato toast', 'One tomato to eight slices, cut thin enough to see the lamp through.'],
  ],
  BLOCK_PRIDE: [
    "Has painted 14 of the drum's dawns in the last 50 years.",
    'Voted sun 61 to 39, and is not sorry.',
    'Its lamp row has 88 beds and a waiting list of 140.',
    'The model Hollow in its court has rehearsed 2,000 dawns.',
    'Its brush crew brought in 6.2 tonnes of apples this year.',
  ],
  NOTICES: [
    ['Dawns from these terraces', 'The 4th, Rose Hill: a first dawn. The 11th, Gelside. The 19th, Far Bank.', "Booking Day: the drum's painter, as announced."],
    ['Booking Day', 'This quarter: Sun 61, Hall fund 39. The drum: Hall fund 52, Sun 48.', 'Next year: the same question, we hope.'],
    ['Lamp row', '88 beds, waiting list 140, two kays a day each.', 'A bed falls free about once a month. Be patient, or be old.'],
    ['Quiet before six', 'Painters are walking to the terraces,', 'and some of them are composing.'],
    ['Gel drawer', 'Out to the Mensah twins till Thursday.', 'If the court is green, that is why.'],
    ['Cold plate', 'On the pass from five.', 'Take what you want, put the lid back, go to bed.'],
  ],
};

// ---- the Aprons (section 4): the old who run the halls
export const APRONS_NAMES = {
  BLOCK_FIRST: ['Settle', 'Shawl', 'Knitwear', 'Bonnet', 'Spectacle', 'Cane', 'Armchair', 'Footstool', 'Lavender', 'Camphor', 'Sampler', 'Crochet', 'Antimacassar', 'Locket', 'Heirloom', 'Keepsake', 'Clockface', 'Pendulum', 'Aunt', 'Teatime', 'Nightcap', 'Patience', 'Cribbage'],
  BLOCK_LAST: ['grange', 'barton', 'height', 'fell', 'brow', 'chase', 'hope', 'gables', 'shiel'],
  BLOCK_WHOLE: ['The Hundred Board', 'Cast Lids', 'Nine Over Seventy', 'Early Supper', 'Five Sharp', 'The Settles', 'Old Aprons', 'Ninety Namings', 'Mended Twice', 'Monday Breakfast', 'Slow Stair'],
  AVENUE_LAST: ['Amble', 'Saunter', 'Broad', 'Cloisters', 'Long Walk'],
  STREET_LAST: ['Rest', 'Nook', 'Ease', 'Snug', 'Bend'],
  STREET_FIRST: ['Apron', 'Shawl', 'Settle', 'Knitwear', 'Naming', 'Hundred', 'Cast', 'Clock', 'Lavender', 'Camphor', 'Sampler', 'Crochet', 'Teatime', 'Pendulum', 'Footstool', 'Aunt', 'Monday'],
  centreNames: ["The Aunts' Hall", "{cook}'s Table", '{block} Hall'],
  HALL_DISHES: [
    ['Monday breakfast', 'For everyone who turned a hundred this year, and their table. Porridge, soft eggs, and a speech nobody asked for.'],
    ['soft noodles', 'Cooked longer, cut shorter. The old ask for them and the young pretend not to.'],
    ["the aunts' braise", 'Six aunts, six pots, one braise. Each says theirs is the real one.'],
    ["five o'clock soup", 'Cooked by those of us not cooking downstairs tonight. Supper at five.'],
    ['rice pudding', 'Mill rice and vat milk, held on the loop since two, under a cast lid, because at half a g a light one rides up.'],
    ['congee and the pickle plate', 'Congee for the teeth, pickles for the conversation.'],
  ],
  BLOCK_PRIDE: [
    '1,240 aunts, who have stood at 9,800 namings between them.',
    'Sends 64 volunteers down by cab every afternoon.',
    'Its oldest volunteer is 109 and still cuts the apples.',
    '61 names on the hundred board this year.',
    'Its Sit Down club has 212 members and a waiting list, which they find very funny.',
  ],
  NOTICES: [
    ['Tonight downstairs', '64 of us. Cabs from core B at 15:05, 15:10 and 15:15.', 'Back from 21:00. Aprons washed by morning.'],
    ['Sit Down club', 'Members 212. Aprons hung up 212. Aprons regretted 0.', 'Meetings whenever, sitting down.'],
    ['To the Sit Down club', 'From the Apron board: we miss you at the pass,', 'and the deck 61 hall still asks after your pickles.'],
    ['Hundred board', 'New this week: Faisal Wu, Birte Eklund, Joaquina Santos.', 'Monday breakfast: soft eggs, a speech, no singing (we tried).'],
    ['Bone days', 'The Tuesday cab goes down to deck 20 at nine, for a morning near full weight.', 'Bring a book: the weighing is quick and the talk is not.'],
    ['Namings on these decks', 'This month 3. Aunts standing 14, aunts over ninety 11.', 'Gifts remade at the chair shop 2.'],
  ],
};

// Ringside's own notices (section 10), not posted: Ringside reads as Chervil always has, and its notices would change the
// pillars of Candlewick's neighbours. Its added dishes and pride lines (section 4) are left out for the same reason: they
// would change what the neighbours are called and cook.
export const RINGSIDE_NOTICES = [
  ['Guests tonight', 'This block: 23. Sorrel 6, Lovage 4, Tansy 3, Dulse 2, Kittiwake 2, others 6.', 'Wanderers among them 9. Asked where they slept 23.'],
  ['To the visitors', 'Queueing on the stair: the stair is also how we get home.', 'Queue on the left, please. Deck 18.'],
  ['Spare guest slippers', '40 pairs, washed, in the laundry.', 'The odd ones are from people who went home in one.'],
  ['Petition', 'Keep three seats in five for the block on Thursdays, not two. For 611. Against 402.', 'Under it: Against, because we were guests once. The 402.'],
  ['Found', 'On the glide platform: one wing-sleeve, Kittiwake cut, left arm.', 'At the desk with a label.'],
  ['This block, this year', 'Born 31. Died 29. Guests 2,140.', 'Wanderers home 12. Lids lost 3.'],
];

// ---- places records for the six new keys (section 5), for the builders of the lots and middles
export const PLACES_REGIONS = {
  'chervil-cookhouse': {
    name: 'the cookhouse', sign: 'COOKHOUSE', area: 'city', kind: 'hall',
    sub: 'Chervil · the Small Tables · stoves by the half hour',
    blurb: "A long room of household stoves booked by the half hour, a wash-up trough the length of it, pots cooling under felt cosies on the swap shelf, the guest's chair rota by the door, and the Mill table at the far end, free to anyone.",
  },
  'chervil-lidfloor': {
    name: 'the lid floor', sign: 'LID FLOOR', area: 'city', kind: 'works',
    sub: 'Chervil · the Lidworks · dents in, true out',
    blurb: 'Where the halls send their dented lids in crates once a week and get them back true: spinning lathes on a plinth, two rows of burnishing benches, racks of crates by block, and a gauge table of brass rings.',
  },
  'chervil-standing': {
    name: 'the standing counter', sign: 'STANDING', area: 'city', kind: 'shop',
    sub: 'Chervil · toast, broth and the Nine · 06:00 to 01:00',
    blurb: 'A counter down the length of the shop at elbow height, a brass foot rail, coat hooks underneath and no stools. Toast, broth, a bowl of noodles and the Nine, eaten on your feet.',
  },
  'chervil-seats': {
    name: 'the seat desk', sign: 'SEAT DESK', area: 'city', kind: 'room',
    sub: 'Chervil · Ringside · the hall\'s four hundred seats on pegs',
    blurb: "A famous hall has more people who want a seat than seats. The desk keeps them on a peg board in the shape of the table: red for the block till a quarter past, green for guests, white for visitors at the guide's price.",
  },
  'chervil-modelhollow': {
    name: 'the model Hollow', sign: '', area: 'city', kind: 'atrium',
    sub: 'Chervil · a block court · one to five hundred',
    blurb: "The Hollow at one to five hundred, cut open on the near side, with a wire sunline down its axis, where the block's painters rehearse their dawns at a desk of dimmers.",
  },
  'chervil-settles': {
    name: 'the settles', sign: '', area: 'city', kind: 'atrium',
    sub: 'Chervil · a block court · warm underfoot',
    blurb: "Four high-backed settles set square round a slab of tile warmed by the baths' water on its way back, a tea urn, a basket of rugs, and the Apron board on its post.",
  },
};

// ---- overheard lines by region (section 10), laid over Chervil's own, which are heard everywhere. Each entry carries
// only its region's id, with an hour and kids or elders where the design gives them (src/sim/people.js chatterFor).
// The overheard talk has two voices at most, so the design's longer exchanges are folded into two turns.
export const CHATTER_REGIONS = [
  // Ringside: the postcard
  { tags: ['ringside', 'morning'], lines: [
    ['Where have you slept?', 'On the glide, mostly.'],
    "Slept on the glide? Then you've not eaten either. Come on.",
    "Six guests on our deck this week. One of them mended the stair rail. I'd keep that one.",
    'The Gate held a crate of Tansy berries for an hour. The whole lane went quiet waiting.',
  ] },
  { tags: ['ringside', 'midday', 'kids'], lines: [
    "She's from Dulse. You can tell, she's counting the noodles.",
    'We had a girl from Kittiwake in class. She threw the spinball and it went where she meant.',
  ] },
  { tags: ['ringside', 'evening'], lines: [
    ['Is that the Thursday queue already?', "It's Wednesday. So who are all these people?"],
    ["We're in the guide again.", 'Oh no.'],
    "I eat at the noodle bench on Thursdays. My own hall's full of people who've read about it.",
  ] },
  { tags: ['ringside', 'evening', 'elders'], lines: [
    "Forty years I've had this seat. Tonight a man from Lovage is in it, writing about it.",
    "Two hundred years my family's had this flat. Every year somebody asks if it's a guest flat, and every year I say yes, come in.",
  ] },
  { tags: ['ringside', 'night'], lines: [
    "Card home's written. Now there's nothing to do but sleep, and I can't.",
    "Guest sheets, guest sheets, guest sheets, our sheets. That's the week.",
  ] },

  // The Sittings: plainly ordinary
  { tags: ['sittings', 'morning'], lines: [
    "The Yeses gave four leaves again with room for two. It'll be on the Ledger by Booking Day for everyone to read.",
    ['Can I swap to half past seven?', 'Bring me someone who wants half past five.'],
  ] },
  { tags: ['sittings', 'morning', 'kids'], lines: [
    ['Race you to deck nine.', 'You always take the anti side.'],
  ] },
  { tags: ['sittings', 'midday'], lines: [
    'Bone day for the sevens. Bring the card and the child, in that order.',
  ] },
  { tags: ['sittings', 'midday', 'kids'], lines: [
    ['Her mum got leave for a third.', "That's five in our class with three now."],
  ] },
  { tags: ['sittings', 'evening'], lines: [
    ["Which sitting are we? Half past five, the board says. We've got the children.", "We haven't had the children for six years. Nobody's told the board."],
    'Spinball Thursday, us against Halfpast Green. We lost by one last time, and the floor was fair.',
    ['What is it tonight?', "Tuesday. And before you ask, I meant the dish."],
    "My sock's been in the odd basket since Knotnight. I've decided it's happy there.",
    ['Our Hollow hours came up in the draw. The ninth, on the lawns.', 'Lawns is fine.'],
  ] },
  { tags: ['sittings', 'evening', 'elders'], lines: [
    ["Who told you the choir's improving?", 'The choir.'],
  ] },
  { tags: ['sittings', 'night'], lines: [
    'The night price starts at eleven, and so does the queue.',
  ] },

  // The Lidworks: the back of house
  { tags: ['lidworks', 'morning'], lines: [
    'Seven hundred and twelve in this week. Somebody in Ring Four sits on theirs.',
    'Thirty-one lengths in that table. The joint at nineteen is mine, and nobody at the Ring 2 hall knows it.',
    "Carriers up at three, halls by four, back down at six. I've never once sat at a hall at six. I've carried the soup to nine hundred of them.",
    ['Toast.', 'Toast. Same as yesterday. Same as always.'],
  ] },
  { tags: ['lidworks', 'midday'], lines: [
    ["It's ten to eleven.", "The eleven o'clock's on in my stomach."],
    "Number 211 again. Every apprentice asks. It's the Ring 2 hall's, and it's never coming back.",
    "Thirty seconds a side. Lid on. Don't wait for it to look done: it finishes under the lid.",
  ] },
  { tags: ['lidworks', 'evening'], lines: [
    ['Reel band tonight?', 'Tuesday, Thursday and Saturday. Look what day it is.'],
    "Burnisher's elbow. Ten minutes in the hot pool and it's an ordinary elbow again.",
  ] },
  { tags: ['lidworks', 'night'], lines: [
    "Off at half ten, late table, bed by midnight, kilns by six. Don't tell me about long tables.",
    'Night price from one. Load the saggars at half twelve and go and sleep in the chair.',
  ] },
  { tags: ['lidworks', 'night', 'kids'], lines: [
    ['My aunt makes the lids.', 'Which ones?'],
  ] },

  // The Small Tables: the never-joined
  { tags: ['smalltables', 'morning'], lines: [
    "We've got the guest's chair this week. I'm doing the beans. Everybody likes the beans.",
    "Booking Day I'm voting sun again. Somebody in this family has to be consistent.",
  ] },
  { tags: ['smalltables', 'midday', 'elders'], lines: [
    "My mother's pot, and her mother's. It lives on stove nine. You put it back on nine when you're done.",
  ] },
  { tags: ['smalltables', 'midday', 'kids'], lines: [
    "We had hall dinner on the school trip. It was so loud. I liked it. Don't tell Gran.",
  ] },
  { tags: ['smalltables', 'evening'], lines: [
    ["Stove seven's free. Nobody wants stove seven.", 'I do. I like it hot.'],
    ["Smells like the Okafors are doing the red one, and it's not Friday.", "Then something's happened."],
    'Swap pot: I left lentils, I took dumplings. Good night.',
    ['Nobody eats alone after six.', "Nobody eats with strangers either. It's on the wall."],
  ] },
  { tags: ['smalltables', 'evening', 'kids'], lines: [
    ["Can I lift the lid? It's our pot.", 'Then yes.'],
  ] },
  { tags: ['smalltables', 'evening', 'elders'], lines: [
    "Hall drum, they call us. I've eaten in a hall four times in eighty years, and two of those were namings.",
    "The Quiet's the best day of the year here. No worlds, everyone home, curtains open.",
  ] },
  { tags: ['smalltables', 'night'], lines: [
    "Window lamps all down the street. You can tell who's eating what by the steam on the glass.",
  ] },

  // The Lent Decks: the unsuited and the resting
  { tags: ['lent', 'morning'], lines: [
    ["New family at 22 · 7, from a drum that went dark. Their boy's nine and has never seen a spinball.", 'He will by Friday.'],
    "Loan ends after Knotnight. We've a room with an old couple on deck 60. She's already told us the rules.",
    "Night shift at the clinic, then here, then bed. I've eaten toast at this counter four hundred times.",
  ] },
  { tags: ['lent', 'evening'], lines: [
    ['Four years and three months on the loan. And a place?', "His grandmother says she's very well, thank you, and she means it."],
    "Band practice till ten. After ten we're a quiet band.",
    "Thursday, the one night it's full. The cook's back from the Sittings and you can tell she missed us.",
    'Placeless, and staying placeless. A flat for life, forty plants, no regrets.',
    ["Paper lamp for the door. Made it myself. It's crooked.", "They're all crooked. That's how you know they're ours."],
  ] },
  { tags: ['lent', 'night'], lines: [
    ['Toast again.', "We're saving ourselves for Thursday."],
    "We've two of everything and one of the other thing, and I can't remember which was mine.",
    ['The Quiet tomorrow. No worlds, so it is cards, and you cheat at cards.', 'I cheat at worlds too.'],
    ['Next year we might have a place.', 'You said that last year. You were early.'],
  ] },

  // Lamplough: the sun side
  { tags: ['lamplough', 'morning'], lines: [
    ['Whose dawn is it?', 'A first-timer from Rose Hill. Be kind about the middle.'],
    'Breakfast at a quarter past nine, after the dawn. The only meal anybody here is awake for.',
    'Brush crew at seven. Bring a hat: the terraces glare by ten.',
  ] },
  { tags: ['lamplough', 'morning', 'kids'], lines: [
    ['Can I press the button?', "Gently. It's this morning's."],
  ] },
  { tags: ['lamplough', 'midday'], lines: [
    'Two kays left on the rota for the month and six painters wanting them.',
    'Windfalls to the morning hall. Good ones to the lake pavilion. Bruised ones to the compote.',
    "This year's festival colour is whatever she paints, and nobody knows yet. We're dyeing everything bruise to be safe.",
  ] },
  { tags: ['lamplough', 'evening'], lines: [
    "Sun again, sixty-one to thirty-nine. The drum went hall fund. We'll ask again next year. We always do.",
    'Two kays a day for four square metres, and the best two kays I spend.',
    ["Who's got the gel drawer tonight?", "The Mensah twins. So it'll be green."],
  ] },
  { tags: ['lamplough', 'evening', 'elders'], lines: [
    "In bed by ten, up at half four. My grandchildren in the Lent Decks think I'm a rumour.",
  ] },
  { tags: ['lamplough', 'night', 'elders'], lines: [
    'I painted one dawn, forty years ago. They still call it mine when they run it on the model.',
  ] },

  // The Aprons: the old who run the halls
  { tags: ['aprons', 'morning', 'elders'], lines: [
    "They weigh me sitting down. I weighed less the day I came up, and I hadn't lost a gram.",
    'Three new names on the hundred board this week. Monday breakfast will be crowded.',
  ] },
  { tags: ['aprons', 'midday', 'elders'], lines: [
    ["Forty years you've cooked down there.", 'Forty-three. Cab at five past three: apron, ladle, my own knife.'],
    ["Ninety-one namings I've stood at.", "Ninety-two. You've forgotten the Okoro twins."],
    ["Elders' choir at three. Better than the Sittings' choir.", "Everyone is better than the Sittings' choir."],
  ] },
  { tags: ['aprons', 'evening'], lines: [
    'Downstairs they think the halls run themselves. They run on us and a cab.',
  ] },
  { tags: ['aprons', 'evening', 'elders'], lines: [
    'I joined the Sit Down club. I sit down. It\'s marvellous.',
    'Supper at five. On Sundays the young come up and tell us we\'ve changed it.',
    "Count four for the lift and three for the landing. At half a g you've time to think in the air.",
    "My grandson asked what I do all day. I told him I cook for four hundred people he'll never meet.",
    'Twelve decks of slow stair, once a week, to prove I can.',
  ] },
  { tags: ['aprons', 'night', 'elders'], lines: [
    "This shawl's on its third owner. The mend at the shoulder is my aunt's. The one at the cuff will be somebody's I'll never meet.",
  ] },
];
