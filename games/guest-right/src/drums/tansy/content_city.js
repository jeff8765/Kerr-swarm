// Tansy: the word lists the city generator draws on (shapes as in src/content/city.js), from content/drums/tansy.md §4.
// Tansy names things the way a keeper labels a drawer: paper and copying, vials and cultures, racks and runners, crates
// and seals. None of Chervil's kitchen and cloth words, none of Rue's field and reckoning words, no herb names.
//
// Block names. The design gives forty first halves and twenty second halves, joined straight on, and says to skip a join
// where the first half ends in the letter the second begins with (no Carbonnook, Caskkeep, Sealloft) and any join that is
// already a quarter's name. The generator (src/city/city.js) cannot skip a join: it adds a random BLOCK_LAST to a
// BLOCK_FIRST it steps to by address. So the joins are made here, the skipped ones left out, shuffled once with a fixed
// seed, and given as whole first names with one empty last. 743 of them (a prime, so the address stepping never repeats
// a name next door); Quiremore is the home block's alone.

const HALF_FIRST = ['Carbon', 'Vellum', 'Folio', 'Quire', 'Ream', 'Index', 'Cipher', 'Rubric', 'Codex', 'Runner', 'Stolon', 'Crown', 'Calyx', 'Truss',
  'Punnet', 'Crate', 'Cooper', 'Stave', 'Hoop', 'Cask', 'Strain', 'Culture', 'Spore', 'Koji', 'Phial', 'Vial', 'Flask', 'Gantry', 'Valve', 'Gauge', 'Copy',
  'Tracing', 'Stencil', 'Ribbon', 'Seal', 'Label', 'Tag', 'Lading', 'Manifest', 'Mother'];
const HALF_LAST = ['keep', 'thorpe', 'ham', 'ton', 'by', 'ings', 'nook', 'cote', 'wold', 'hurst', 'stock', 'dale', 'combe', 'more', 'mark', 'loft', 'worth',
  'den', 'rest', 'ney'];
// joins that are already quarters (regions.js), and the home block
const TAKEN = ['Vellumdale', 'Quireham', 'Indexby', 'Rubricton', 'Codexdale', 'Cratemark', 'Staveham', 'Hoopcote', 'Phialcote', 'Vialmore', 'Gantryham',
  'Valvecote', 'Copythorpe', 'Stencilham', 'Sealdale', 'Tagworth', 'Ladingby', 'Quiremore'];
function joins() {
  const out = [];
  for (const f of HALF_FIRST) for (const l of HALF_LAST) {
    const n = f + l;
    if (f.charAt(f.length - 1).toLowerCase() === l.charAt(0) || TAKEN.indexOf(n) >= 0) continue;
    out.push(n);
  }
  let s = 20261208;
  for (let k = out.length - 1; k > 0; k--) { s = (s * 1103515245 + 12345) % 2147483648; const q = s % (k + 1); const t = out[k]; out[k] = out[q]; out[q] = t; }
  return out.slice(0, 743);
}
export const BLOCK_FIRST = joins();
export const BLOCK_LAST = [''];
// Whole names: the design's thirty and more in the same hand. 67, a prime.
export const BLOCK_WHOLE = [
  'Top Copy', 'Lid Rack', 'Blue Copy', 'Spare Key', 'Both Ends', 'Cold Store', 'Warm Loop', 'Green Board', 'White Light', 'First Picking', 'Two Vials',
  'Signed For', 'Under Seal', 'Held Over', 'Lodged', 'Odd Volume', 'Marginalia', 'Appendix', 'Ninth Line', 'Rack Seven', 'Line Year', 'Masks Off',
  'Crown Rows', 'Runnerside', 'Good Year', 'Mild Year', 'Orange Year', 'Second Mother', 'Witnessed', 'Copied Out',
  'Second Key', 'Kept Seat', 'Read Back', 'Agreed', 'Both Copies', 'Carbon Side', 'Night Shift', 'Late Turn', 'Bell Gone', 'Six White', 'Running Green',
  'Regrowing', 'Back from the Lines', 'Lent Out', 'In Two Hands', 'Blue Kept', 'Short Shelf', 'Long Shelf', 'Cold Room', 'Strain Seven', 'Lidded',
  'Spare Chair', 'Turn Taken', 'Swapped Dawn', 'Stub End', 'Clean Sheet', 'Faded Ink', 'Written Out', 'Under Glass', 'Net Row', 'Tagged',
  'Twelve to a Table', 'Seconds', 'First Berry', 'Out by Ten', 'Pencil Behind', 'Keys Cut',
];
// Avenues run spinward, where the floor climbs ahead; streets run along the axis, where a dropped slip lands where it should.
export const AVENUE_LAST = ['Aisle', 'Rank', 'Climb', 'Range', 'Span', 'Tier', 'Ramp', 'Stretch', 'Incline', 'Bow'];
export const STREET_LAST = ['Walk', 'Spine', 'Gutter', 'Stack', 'Track', 'Path', 'Trough', 'Ledge', 'Gangway', 'Lineway'];
// The design's thirty first words (Library left out, so Library Walk, canon and Strainhouse's, is never generated) and
// more from the same drawers.
export const STREET_FIRST = [
  'Carbon', 'Vellum', 'Folio', 'Quire', 'Index', 'Codex', 'Runner', 'Calyx', 'Crown', 'Truss', 'Punnet', 'Crate', 'Cooper', 'Stave', 'Cask', 'Strain',
  'Spore', 'Koji', 'Phial', 'Flask', 'Gantry', 'Valve', 'Gauge', 'Stencil', 'Ribbon', 'Seal', 'Label', 'Manifest', 'Mother',
  'Ream', 'Cipher', 'Rubric', 'Stolon', 'Hoop', 'Culture', 'Vial', 'Copy', 'Tracing', 'Tag', 'Lading', 'Platen', 'Press', 'Nib', 'Inkwell', 'Pencil',
  'Slate', 'Register', 'Drawer', 'Shelf', 'Pigeonhole', 'Folder', 'Margin', 'Errata', 'Footnote', 'Colophon', 'Quarto', 'Octavo', 'Parchment', 'Blotter',
  'Stamp', 'Wax', 'Twine', 'String', 'Receipt', 'Duplicate', 'Counterfoil', 'Stub', 'Sample', 'Isolate', 'Agar', 'Pipette', 'Beaker', 'Retort', 'Frost',
  'Rime', 'Vault', 'Rack', 'Tray', 'Gasket', 'Pump', 'Riser', 'Jacket', 'Coil', 'Header', 'Manifold', 'Impeller', 'Dome', 'Nave', 'Shift', 'Bell',
  'Achene', 'Pip', 'Bloom', 'Straw', 'Net', 'Hamper', 'Pallet', 'Lid', 'Hook', 'Prompt', 'Cue', 'Wing', 'Badge', 'Cord', 'Key', 'Lock', 'Hinge', 'Lectern',
  'Proof', 'Galley', 'Ledger', 'Spool', 'Bobbin', 'Card',
];
// Family names for door plates, slates and hall keepers: the design's forty less the families of the three nights
// (Afolabi, Rask, Oduya, Quist, Hovland, Nwankwo, Sato, Rosales, Okonkwo) and the canon Tansy families (third-chair.md),
// and more, from everywhere.
export const FAMILY = [
  'Amadi', 'Szekely', 'Quaresma', 'Sorensen', 'Tolentino', 'Ekwueme', 'Fagerholm', 'Delmas', 'Roux', 'Petrov', 'Haugen', 'Ilunga', 'Jokinen', 'Kaplan',
  'Lorenz', 'Mwale', 'Nakamura', 'Obinna', 'Paredes', 'Salo', 'Tanaka', 'Uddin', 'Varela', 'Yildiz', 'Zeleny', 'Adjei', 'Bergqvist', 'Dossou', 'Gyamfi',
  'Hallgren', 'Iversen',
  'Aarons', 'Abebe', 'Achterberg', 'Adeleke', 'Agnelli', 'Ahlberg', 'Akande', 'Alcott', 'Alder', 'Almqvist', 'Anttila', 'Appiah', 'Arvidsson', 'Asante',
  'Auclair', 'Babatunde', 'Bakshi', 'Balogun', 'Barros', 'Beck', 'Belanger', 'Benitez', 'Bertolini', 'Bjornstad', 'Blom', 'Bocanegra', 'Bonnet', 'Brodsky',
  'Busuttil', 'Cabral', 'Calloway', 'Cantor', 'Carrasco', 'Castillo', 'Chaudhry', 'Chen', 'Chikwendu', 'Coker', 'Correia', 'Dahl', 'Danso', 'Dasgupta',
  'De Wit', 'Duarte', 'Dvorak', 'Eklund', 'Elsayed', 'Emenike', 'Enqvist', 'Esposito', 'Eze', 'Falk', 'Farah', 'Fenwick', 'Ferreira', 'Fofanah', 'Forsberg',
  'Gallo', 'Garang', 'Gauthier', 'Gerber', 'Gonzaga', 'Grahn', 'Grimaldi', 'Gunnarsson', 'Halvorsen', 'Hamada', 'Harjo', 'Hedberg', 'Hosseini', 'Huang',
  'Idowu', 'Ivanova', 'Iwu', 'Jablonski', 'Jaffe', 'Jakobsen', 'Jovanovic', 'Kamara', 'Karlsson', 'Kasprzak', 'Kawasaki', 'Kim', 'Kipkemboi', 'Kowalczyk',
  'Kristiansen', 'Kuznetsov', 'Laghari', 'Lange', 'Larbi', 'Leclerc', 'Lindgren', 'Lombardi', 'Lundqvist', 'Mahlangu', 'Malik', 'Marangoni', 'Matsuda',
  'Mbeki', 'Mensah', 'Mikkelsen', 'Miranda', 'Mokoena', 'Montero', 'Morales', 'Nakashima', 'Ndiaye', 'Nieminen', 'Nordin', 'Novak', 'Nyberg', 'Odhiambo',
  'Ogunbanjo', 'Olsen', 'Onyango', 'Ortega', 'Osei', 'Ozturk', 'Pajari', 'Palmer', 'Pereira', 'Persson', 'Pichler', 'Prado', 'Rahimi', 'Ramos', 'Rautio',
  'Rees', 'Ribeiro', 'Rinne', 'Romero', 'Rydberg', 'Saarinen', 'Sahin', 'Santana', 'Sesay', 'Shimizu', 'Silva', 'Sjoberg', 'Strand', 'Suleiman', 'Tadesse',
  'Takahashi', 'Thorsen', 'Toivonen', 'Traore', 'Udeh', 'Valdez', 'Vasquez', 'Virtanen', 'Wahlberg', 'Wikstrom', 'Yamada', 'Yusuf', 'Zapata', 'Zielinski',
];
// Given names: the design's forty less the people of the three nights (Dagny, Ottavio, Casimir, Pilar, Mirabel, Hollis),
// and more.
export const GIVEN = [
  'Hedvig', 'Runa', 'Ade', 'Cosima', 'Mette', 'Femi', 'Inger', 'Otto', 'Kwame', 'Nuri', 'Ondine', 'Tobiah', 'Yuval', 'Zawadi', 'Leandro', 'Maren', 'Soren',
  'Ifechi', 'Brynja', 'Teodor', 'Amaru', 'Jessamy', 'Kaveh', 'Lumi', 'Noor', 'Tamar', 'Paz', 'Rafferty', 'Selin', 'Tove', 'Mina', 'Xavi', 'Gideon', 'Ebba',
  'Abla', 'Agnes', 'Aino', 'Akosua', 'Alvar', 'Amalia', 'Anouk', 'Arvid', 'Asta', 'Aurelio', 'Bao', 'Beatriz', 'Benedikt', 'Bodil', 'Bram', 'Calla', 'Cato',
  'Chidi', 'Clemence', 'Dalia', 'Danilo', 'Dorit', 'Eero', 'Efua', 'Elif', 'Elin', 'Emeka', 'Esme', 'Eskil', 'Fenna', 'Folake', 'Frida', 'Gaspar', 'Greta',
  'Gunnar', 'Hamza', 'Hanne', 'Helka', 'Hilde', 'Ilse', 'Imani', 'Isak', 'Ivar', 'Jolanta', 'Jonas', 'Kalle', 'Kamala', 'Keziah', 'Kirsi', 'Kofi',
  'Laszlo', 'Leif', 'Liesel', 'Lorcan', 'Lucan', 'Magnus', 'Malin', 'Matteo', 'Mikko', 'Mireille', 'Nadia', 'Nils', 'Njeri', 'Obi', 'Olav', 'Oriel',
  'Orla', 'Osvaldo', 'Petra', 'Pia', 'Quentin', 'Ragna', 'Rasmus', 'Reza', 'Rosalind', 'Sabin', 'Saga', 'Sanna', 'Sefton', 'Sigrid', 'Silje', 'Sindre',
  'Stellan', 'Sunniva', 'Taavi', 'Tekla', 'Thandi', 'Thiago', 'Torvald', 'Ulla', 'Ursel', 'Valdis', 'Vesna', 'Viggo', 'Wanjiru', 'Yara', 'Yusra',
  'Zaida', 'Zofia', 'Ansel', 'Corentin', 'Dita', 'Edwin', 'Fulvia', 'Ilario', 'Joran', 'Maelle', 'Adaeze', 'Bertil', 'Cyrille', 'Desta', 'Emilio', 'Fumiko',
  'Hallvard', 'Ingeborg', 'Jalil', 'Katrin', 'Lior',
];

// Trades for the small shops (§3, §5). id and kind are fixed (lot modules register 'shop.<id>'); names go on the fascia.
// runners, labels, vintages, boots and nibs are Tansy's own.
export const TRADES = [
  { id: 'noodles', kind: 'food', names: ['Before the Bell', 'The Long Bench', 'Cut at Five', 'Broth First', 'The Shift Bowl', 'Twelve Turns', 'Lid On', 'Nineteen Again'], sub: 'cold noodles line-year style · under a lid' },
  { id: 'tea', kind: 'food', names: ['The Urn', 'Second Pot', 'Bring Your Cup', 'Two Leaves', 'Lid and Cup', 'The Long Pour', 'Kettle Rota', 'Bring It Back'], sub: 'tea 0.10 · bring your own cup · bring it back' },
  { id: 'laundry', kind: 'service', names: ['The Night Price', 'Whites by the Shift', 'Wash at One', 'Folded by Morning', 'Odd Socks', 'Collar Numbers', 'The Warm Rail', 'Shrank Nothing'], sub: 'line whites back by the shift · the night price from one' },
  { id: 'mender', kind: 'craft', names: ['Mended Twice', 'Elbow and Knee', 'Darned in Blue', 'The Patch Drawer', 'Seam by Seam', 'Good as Before', 'Third Owner', 'Kept Going'], sub: 'mending that shows · a slip for every job' },
  { id: 'boots', kind: 'craft', names: ['Pairs on the Heel', 'Resoled', 'Line Number Chalked', 'Toe and Heel', 'The Boot Bench', 'Hot Floor Soles', 'Laced Again', 'Two Pairs'], sub: 'work boots mended · line numbers chalked on the heel' },
  { id: 'baker', kind: 'food', names: ['Second Rising', 'The Plain Loaf', 'Under a Cloth', 'Heel and Crust', 'Before the Shift', 'Day-Old', 'The Morning Tray', 'Two Loaves'], sub: 'loaves under a cloth · day-old at half' },
  { id: 'runners', kind: 'food', names: ['Punnet and Runner', 'The Cold Shelf', 'Birthday Book', 'One a Year', 'Crown and Truss', 'Under the Lamp', 'Three a Week', 'Counted In'], sub: 'punnets 0.90 · a berry 0.04 · runners in pots' },
  { id: 'labels', kind: 'craft', names: ['Write Once', 'Keep the Blue', 'Tags Come Back', 'Slip and Carbon', 'Pencil Stub', 'Two of Everything', 'Drawer Forty', 'A Spare String'], sub: 'slip books 0.15 · tags · string · chalk' },
  { id: 'second', kind: 'craft', names: ['Previously', 'Its Slip Attached', 'Handed Down', 'Third Owner', 'Had Before', 'Still Going', 'Somebody\'s Once', 'Kept and Passed'], sub: 'second-hand · every thing with its slip' },
  { id: 'greens', kind: 'food', names: ['What the Rack Sent', 'Two Leaves Each', 'The Lit Case', 'By the Leaf', 'Rack and Lamp', 'Weighed Out', 'The Green Counter', 'Counted Greens'], sub: 'rack greens · weighed to the gram' },
  { id: 'larder', kind: 'food', names: ['Seven Crocks', 'Lodged Starters', 'The Cool Shelf', 'Crock and Brine', 'The Originals', 'Kept Since', 'Sour First', 'Long Keeping'], sub: 'pickles · vat cheese · every starter lodged' },
  { id: 'tailor', kind: 'craft', names: ['Taken In', 'Let Out', 'Turned Collars', 'Hems Weighted', 'Cuff Bars Sewn', 'Second Fit', 'Label Pockets', 'Cut Down'], sub: 'cuff bars sewn on · hems weighted for the High decks' },
  { id: 'toys', kind: 'craft', names: ['Nine Thousand Out', 'Back Mended', 'Lent and Labelled', 'The Toy Library', 'Pegs Labelled Twice', 'Punnet Boats', 'Mind the Wheels', 'Borrowed Twice'], sub: 'toy library · written in both books' },
  { id: 'vintages', kind: 'food', names: ['Which Year', 'The Orange Year', 'Mild for Every Day', 'Blight Years', 'Line and Year', 'The Year Book', 'Three Slivers', 'Good Year'], sub: 'mycelium cuts by line and year · tasting 0.10' },
  { id: 'books', kind: 'craft', names: ['Read Twice', 'Second Copy', 'Pencil in the Margin', 'Lent a Month', 'Corners Turned', 'The Reading Shelf', 'Spine and Thread', 'Both Books'], sub: 'books lent · written in both books' },
  { id: 'felt', kind: 'craft', names: ['Quiet Before Ten', 'Three Layers', 'By the Metre', 'Hush', 'No Ring', 'Soft Landing', 'Baffle and Hook', 'The Felt Rack'], sub: 'felt for reading rooms and night keepers' },
  { id: 'herbs', kind: 'food', names: ['Pot and Cutting', 'The Window Pot', 'Tied in Twine', 'By the Gram', 'A Sprig for the Host', 'The Lamp Tray', 'Three Hundredths', 'Green and Grey'], sub: 'sprigs and cuttings · 0.03' },
  { id: 'crocks', kind: 'craft', names: ['Lid and Crock', 'Odd Lids', 'Reglazed', 'Crocks Back', 'The Kiln Shelf', 'Clay Is Dear', 'Seven Crocks', 'Glaze and Lid'], sub: 'crocks lent · lids matched' },
  { id: 'chairs', kind: 'craft', names: ['The Plate Goes Back On', 'Four Legs Again', 'Two Younger Legs', 'Sat In', 'Rungs and Rails', 'The Glue Pot', 'Older Than You', 'Kept Chair'], sub: 'chairs remade · bring the plate' },
  { id: 'nibs', kind: 'craft', names: ['Ink and Nib', 'Fine Point', 'Brown Ink, Black Ink', 'The Nib Jar', 'Second Finger', 'Pen and Rest', 'Fair Hand', 'Blotted'], sub: 'ink and nibs for the desks · nibs ground while you wait' },
];

// What a block's centre offers today: [name, line]. The hall keeper says "Today it is <name>. <line>"; in a house the cook
// does. No animals: Mill starch, Vat protein, Garden greens; everything under a lid. The first twenty-four are the design's.
export const HALL_DISHES = [
  ['the good-year Fusarium', 'Braised on the loop overnight. Mild, the way the library likes it.'],
  ['orange steak', 'The Neurospora line, nutty and a little orange. Tansy ate it for a season once and kept the taste.'],
  ['koji-crust cut, thin', 'The one with a crust like old cheese. A slice each. The hall sears once, for everybody.'],
  ['line broth', 'What the night shift drinks: Mill broth, vat protein, a spoon of the Nine.'],
  ['jook with greens', 'Mill rice porridge and two leaves each of whatever the block\'s rack sent.'],
  ['strawberry day', 'One berry each on sweet rice, from the court bed. Counted twice.'],
  ['frites and a béarnaise-style sauce', 'Strain & Vintage\'s, made cheap. The yolk in the sauce is a vat\'s.'],
  ['vat-egg omelette', 'Yellow and honest. Not a hen\'s. The hens are on deck 16 and they are not ours.'],
  ['mycelium rolls in flatbread', 'Rolled by the line-year hands before shift, some of them very badly.'],
  ['two-copy soup', 'Two soups in one pot with a divider: sweet one side, sour the other. Take a ladle of each.'],
  ['white-light supper', 'What the hall cooks while a line is white on the Board: starch, crackle, a spoon of fat. Eaten to keep the regrowing company.'],
  ['cold noodles, line-year style', 'Eaten fast at a bench, the way you ate them at nineteen.'],
  ['register cake', 'Plain sponge, for a birth read in the hall this week. A slice for everyone.'],
  ['dumplings in clear broth', 'Folded by whoever sat down first. The broth has one strawberry leaf in it, like the ring counter\'s.'],
  ['greens and soft tofu', 'Vat tofu, rack greens, oil from a household crock.'],
  ['vintage pie', 'Last year\'s cuts under a crust. Ask which year. The cook will tell you, at length.'],
  ['pickle plate', 'Seven pickles from seven crocks, each crock\'s starter lodged at the library. These are the originals.'],
  ['sweet rice with gold syrup', 'Coloured gold with something that is not the tansy flower, which is bitter.'],
  ['algae flatbread with herb oil', 'Green and better than it looks. The keeper says so every time.'],
  ['mushroom stew', 'From the Keel\'s cool rooms, held overnight at sixty-five.'],
  ['fried rice, once', 'One pan, one minute, the whole hall. Searing is dear.'],
  ['rack crumble', 'Starch, sugar, fat and the berries too small for a punnet. Every one of them counted in.'],
  ['seconds', 'From the packing hall: punnets too light to certify, shared out. Twelve berries a table.'],
  ['supper as the cook likes', 'No slate. The cook decides. Nobody argues, out loud.'],
  ['mild Fusarium and rice', 'The every-day vintage, sliced thin over Mill rice. Nobody has ever written to complain about it.'],
  ['steamed buns, two copies', 'One plain, one with a smear of bean-style paste. Take one of each so the tray comes out even.'],
  ['savoury custard', 'Starch, broth and vat albumen, steamed in its own lidded cup. It wobbles, which is allowed.'],
  ['barley-style starch soup', 'Cut like grain, which it is not, with a ladle of whatever the rack sent.'],
  ['noodles in clear broth', 'Cut this morning, held under a lid, and the broth has been on since Monday.'],
  ['koji rice', 'Rice with a spoon of the koji line folded in. It tastes of the cheese nobody here has had.'],
  ['bean-style stew', 'Vat protein and starch beans, held four hours on the loop. It tastes of more beans than are in it.'],
  ['porridge and one berry', 'The Mill\'s oats that are not oats, and one berry each from the court bed, cut in half for the children.'],
];
// The Line Quarters' boardhalls, at the shift changes as well as the meals.
export const SHIFT_TABLE = [
  ['line broth', 'What the night shift drinks: Mill broth, vat protein, a spoon of the Nine. There at half past five, and half past one, and half past nine.'],
  ['cold noodles, line-year style', 'Eaten fast at a bench, the way you ate them at nineteen. The nineteen-year-olds eat them faster.'],
  ['mycelium rolls in flatbread', 'Rolled by the line-year hands before shift, some of them very badly. Eat the bad ones first; they are the same inside.'],
  ['white-light supper', 'Starch, crackle, a spoon of fat, while a line is white on the Board. Six are white today.'],
  ['jook with greens', 'For the going shift. Lids on: the hands eat fast and the hall is loud at ten to.'],
  ['the good-year Fusarium', 'Line four\'s own, braised overnight. The line eats what it grows, once a week, and pretends not to notice.'],
  ['fried rice, once', 'One pan, one minute, the whole hall, at the change. If you came in after, there is the broth.'],
  ['dumplings in clear broth', 'Folded by the day shift for the night shift. Thirty to a tray and somebody always counts.'],
  ['rack crumble', 'The berries too small for a punnet, sent up from the racks by the crews. Every one counted in.'],
  ['two-copy soup', 'Sweet one side, sour the other. Line six takes both sides and says so.'],
  ['vat-egg omelette', 'Yellow and honest, made on the flat top for breakfast. Not a hen\'s. Nobody here has had a hen\'s.'],
  ['mushroom stew', 'From the Keel\'s cool rooms, where half this hall works. Held overnight at sixty-five.'],
];
// The Houses' halls, where a person cooks, paid by the house.
export const SUPPERS = [
  ['braised mycelium, greens and a crumble', 'Supper at half past six. Lids off when it reaches you, not before.'],
  ['vintage pie', 'Last year\'s cuts under a crust. The cook will tell you which year, at length, while you eat.'],
  ['pickle plate and hot rice', 'Seven pickles from seven crocks, and the house\'s own is the sourest. It is meant to be.'],
  ['koji-crust cut, thin', 'A slice each, seared once for the whole table. The kept seats get a slice too, on a covered plate, for manners.'],
  ['dumplings in clear broth', 'Folded by the members this afternoon. The guests may fold, and nobody minds what shape.'],
  ['orange steak', 'The Neurospora line, nutty and a little orange. The old members say it tastes of the season they were young.'],
  ['mushroom stew and bread', 'On the stove since noon. The bread is the baker\'s at the corner, day-old and better for it.'],
  ['rack crumble', 'Starch, sugar, fat and the small berries. The cook keeps the recipe in two copies, one in the kitchen and one at the Spare.'],
  ['greens and soft tofu', 'Rack greens, vat tofu, oil from the house crock. Pass it down; it comes back up.'],
  ['sweet rice with gold syrup', 'For somebody\'s birthday. Ask whose. Then wish them well, even if you only met them at the soup.'],
  ['two-copy soup', 'Sweet one side, sour the other, and the cook will watch which side you choose.'],
  ['supper as the cook likes', 'No slate tonight. The cook decides. Ninety-four people do not argue, out loud.'],
];
// The Fair Copy's fair halls: the Mill table in the court-end bays.
export const FAIR_TABLE = [
  ['jook with greens', 'Soft and warm, for the morning desks. Callers eat first; their voices need it.'],
  ['savoury custard', 'Steamed in its own lidded cup. Easy on the teeth and on the hand that has been writing.'],
  ['mild Fusarium and rice', 'The every-day vintage, sliced thin. Forty years on the lines and we still like it mild.'],
  ['strawberry day', 'One berry each on sweet rice, from the court bed. The oldest at the table had the first, by custom.'],
  ['register cake', 'Plain sponge, for a great-grandchild read in a hall below. A slice for everyone at the desks.'],
  ['dumplings in clear broth', 'Folded by the pairs between boxes. The broth has one strawberry leaf in it.'],
  ['two-copy soup', 'Sweet one side, sour the other. A caller and a hand each take a side and argue about it.'],
  ['porridge and one berry', 'For the Runner Rows pickers back at ten, with their knees.'],
  ['rack crumble', 'Starch, sugar, fat and the small berries. Counted in, every one, by somebody who counted for forty years.'],
  ['pickle plate', 'Seven pickles from seven crocks. The keeper knows whose each crock was, and will tell you.'],
];
// The Packing Rows' boardhalls, the Gate's tallies on the wall.
export const GATE_TABLE = [
  ['seconds', 'From the packhall: punnets too light to certify, shared out. Twelve berries a table, and the twelfth person complains.'],
  ['noodles in clear broth', 'For the night shift coming off at five. Lids on; the first glide is at 05:12 and so is breakfast.'],
  ['line broth', 'Mill broth, vat protein, a spoon of the Nine, before the glide.'],
  ['cold noodles, line-year style', 'Eaten fast at a bench between the hall and the presses.'],
  ['fried rice, once', 'One pan for the whole hall. Searing is dear and the night price is not.'],
  ['bean-style stew', 'On the loop since the night shift started. It tastes of more beans than are in it.'],
  ['rack crumble', 'The berries too small to certify, in a crumble. None of the stock: we know where every one came from.'],
  ['mycelium rolls in flatbread', 'Rolled by the morning pressers. Take two. You have two jobs.'],
  ['greens and soft tofu', 'Rack greens and vat tofu, for the traders lodging this season, who ask what Tansy eats.'],
  ['jook with greens', 'For the cold hands off the presses. The hall is warm; the packhall is eight degrees.'],
];

// Something each block is proud of: one line on its lobby board. The first twenty are the design's (§4).
export const BLOCK_PRIDE = [
  'Its register hall has read 3,612 births and 3,604 deaths aloud since it was built, and never got a name wrong.',
  'Its copy room has made 1.4 million copies and lost the original of 2.',
  'Its court strawberry bed has given its first berry to the oldest resident 211 years running.',
  '7 of its people were lifers on line four, and their names are on seat backs in the playhouse.',
  'Its spinball side beat Line Eleven 9 to 2, and Line Eleven has been told about it 400 times since.',
  'It drew 1 third by leave this year, and 2,900 people went to the naming.',
  'Its laundry ran 5,880 loads at the night price this year and shrank nothing.',
  'It keeps 2 keys to every door and has called a locksmith 0 times in 40 years.',
  'Its stair has 22 flights and the same handrail, mended in 131 places.',
  'Its house elected 2 members this year from 41 pages, and read every page twice.',
  'Its oldest resident is 117 and still keeps the Hollow swap slate.',
  'Its choir has 9 voices and sang at 3 namings this year.',
  'Its line-year hands folded 41,000 dumplings before shift this year.',
  'Its block court has not run over 12 minutes since the matter of the fern, which took 50.',
  'One of its residents has queued at the Henhouse 61 times and had an egg 4 times.',
  'Its school has 212 children and 212 pegs, every peg labelled twice.',
  'It has kept a member\'s seat at the house hall for 48 years.',
  'Its court rack sent 614 punnets through the Gate this year and kept 1 for its oldest.',
  'Its toy library lent 9,300 toys this year and had 9,299 back.',
  'Its petition table took 2,140 names in a week from 2,190 adults.',
  'Its sequencer room has registered 1,104 household starters, and the oldest crock is 412 years old.',
  'Its swap room has witnessed 41,206 swaps and copied every one.',
  'Its copy room cut 5,800 keys this year, two to every door, and nobody has asked for a third.',
  'Its line company played 41 nights this season to 19,800 people and voted down the vat play again.',
  'Its boardhall has fed the shift change 3 times a day for 140 years without once running out of broth.',
  'Its pickle plate comes from 7 crocks, and all 7 starters are lodged at the library under the families\' names.',
  'Its lending shelf has kept both its books for 60 years, and the two books agree.',
  'It holds 2,900 people and 2,900 slip books, and one of them is blue all the way through.',
  'Its turn dial has not lost a minute in 30 years. The children check it before school.',
  'Its readers on the steps have read 1,040 Fridays of letters from other drums aloud, and the steps have heard every one.',
  'Its packhall certified 98,000 punnets this year and held 3, all for broken seals, all explained.',
  'Its court bed\'s lamp has been on its brass arm for 90 years and has had 4 new arms.',
  'It has 9 third chairs this year. The block counted, and then counted again.',
  'Its baths run hot for the lines coming up off shift and have not been cold since the Eleven Days.',
  'Its fair hall found out 5 disagreements this week and changed neither copy of any of them.',
  'Its callers and hands have written out 612 faded sheets this week, most of them over ninety.',
  'Its guest rooms took 3,100 guests this year from 14 drums, and every one had supper.',
  'Its hall\'s long table has 96 chairs and no two alike.',
  'Its petition ribbon tray has held the same gold ribbon for 6 petitions running, mended.',
  'It sent 311 nineteen-year-olds to the lines this year and had 309 back with stories.',
  'Its tea dance has met every Friday for 52 years, and nobody has taken a lift on the Middle decks.',
  'Its bunk corridor has the name of every line-year hand since it was built scratched under the table.',
  'Its clinic keeps the blue copy and the white copy of every card, and has never had to choose.',
  'Its oldest member called line two\'s minutes for 30 years and was never once a line behind.',
  'Its runner shop put by 11 punnets for 11 birthdays this week and sold none of them to anybody else.',
  'Its court fern is 140 years old and on the register, and so is the fern it was cut from.',
  'Its school class went to the Henhouse once and came back drawing hens for a month.',
  'Its board copy has lit every line correctly for 22 years, apart from one lamp, which was a lamp.',
  'Its house\'s guest stools have been sat on by people from all sixteen drums, and the stools have a list.',
  'Its kept seats have all been sat in again, by their own keepers, which is the point.',
  'Its copy room press has thumped at 07:00 every working day for 41 years, and so has the complaint about it.',
  'It lodged 412 papers at the Spare this year, in two copies, with a name on both.',
  'Its laundry\'s night drums have numbered every collar in red for 70 years and lost two.',
  'Its stair has a magnifier on a string by every notice, and every notice can be read with it.',
];
// Short notices for a block's boards and pillars: [title, line, line], about 38 characters a line. {block} is the next
// block spinward, {avenue} this block's avenue. Shortened from the design's notices (§3, §10). Two copies of everything.
export const NOTICES = [
  ['The Register', 'Born 23 · Died 24 · Places 21.', 'Third by leave 1 · Placed 0.'],
  ['Draw entries', 'At the block office till Booking Day.', 'Bring both cards. Bring the blue copies.'],
  ['Hollow turn', 'Decks 52 to 54: Thursday, 06:00.', 'Swaps at the swap room.'],
  ['Choir', 'Tuesdays at 19:00. We are nine.', 'We are working on it.'],
  ['Found', 'One child\'s shoe, berry pink, a bow.', 'In the office, in a bag, labelled.'],
  ['Laundry', 'The night price is 01:00 to 05:00.', 'Not 00:58. We hear the humming.'],
  ['Birthday', 'Flat 3-14, Saturday. Mette is seven.', 'One punnet between twenty.'],
  ['Spare chair', 'Mended, two legs younger.', 'Flat 6-02. Take it.'],
  ['Line Four', 'Night shift this week. Tea 21:30.', 'Bring your cup. Bring it back.'],
  ['No vat talk', 'After the bell. Signed, the hall.', 'Underneath: not even good vat talk.'],
  ['Lost', 'A mask, line nine, name inside.', 'No use unless your face is mine.'],
  ['Shift change', 'The loudest ten minutes on the deck.', 'Babies in 4-22: please swap stairs.'],
  ['Spinball', 'Thursday: Four against Eleven.', 'Last time 9 to 2. Same floor.'],
  ['Quiet before ten', 'Night keepers sleep on these decks.', 'Write it down instead.'],
  ['Copy room', 'Press down for a new platen.', 'Copies by hand till Thursday.'],
  ['Library tally', 'Brought up 41 · Lent 6 · Back 5.', 'Line six, please return your loan.'],
  ['Petition', 'That a vault year count as whole.', '2,880 names. Against: 412.'],
  ['Readings', 'On the steps, Fridays at 19:00.', 'Bring a cushion. Honest stone.'],
  ['Clock House', 'Supper 18:30 · seats kept: 2.', 'Guests: 3 · cook: Pilar.'],
  ['Elections', 'Cord House this year: 2.', 'One page. We will read it twice.'],
  ['Guest rooms', 'This quarter: 61 taken, 9 free.', 'The Houses\' Desk knows where.'],
  ['Room 7', 'The lamp has a dimmer.', 'Turn it up.'],
  ['Draw Day kitchen', 'We cook for the four blocks again.', 'Volunteers to the hall.'],
  ['Wanted', 'Someone to read to Otto, Tuesdays.', 'He will correct you. Let him.'],
  ['By age', 'Names in the drum: 8,612,904.', 'Needed: 8,500,000. Thursday noon.'],
  ['Dry Hands', 'Tuesdays and Thursdays, 14:00.', 'Cards, tea, the petition.'],
  ['Three generations', 'Flat 9-11, one bathroom.', 'The rota has a rota.'],
  ['Found', 'A cane, a strawberry on the handle.', 'Somebody is limping without it.'],
  ['Tea dance', 'Fridays. 0.75 g is light enough.', 'Lifts are for the High decks.'],
  ['Fair Copy', 'Desks 48 · pairs 211 · sheets 3,904.', 'Disagreements open: 2.'],
  ['Callers wanted', 'Tuesday mornings. Clear voice.', 'No need to have served.'],
  ['No reading ahead', 'Caller reads. Hand writes.', 'Hand reads back.'],
  ['Desk 19', 'We can hear you singing the minutes.', 'Desk 20 is trying to do a will.'],
  ['The Gate', 'Out today 931,400 · held 2.', 'First glide 05:12.'],
  ['Press 3', 'Made for the rim. 248 g on deck 40.', 'Argue with the deck.'],
  ['Night shift', 'Packing hall, 21:00 to 05:00.', '3.1 an hour. It pays.'],
  ['Lost', 'A red seal stamp, 11,204.', 'If found, do not use it.'],
  ['Wanted', 'Crate pine, any. Old benches.', 'New wood is 25 kays a kilo.'],
  ['Seal tape', 'Not for mending shoes.', 'Not for children\'s books either.'],
  ['Swap wanted', 'A Sunday turn, decks 112 to 114.', 'We are going to a wedding in Ochre.'],
  ['Naming', 'Selin, to Mina and Tobiah Uddin.', 'Two copies of the card at the hatch.'],
  ['Lamp hour', 'Dimmed at 21:30, not 22:00.', 'The elders voted. Then slept.'],
  ['Crumbs', 'Please do not drop from the gallery.', 'They land a hand anti.'],
  ['Court bed', 'This week: 41 berries.', 'First to Mr Jokinen, 101.'],
  ['Chair remaker', 'Thursdays, the stairhead.', 'The plate goes back on.'],
  ['Lending shelf', 'Borrow one, bring one back.', 'Write it in both books.'],
  ['Bunk corridor B', 'Whoever snores in 3: it is not a pump.', 'We checked.'],
  ['Warm tap', '65 °C. Not for the punnet bowl.', 'You will make jam.'],
  ['Clinic', 'Tuesdays and Fridays.', 'Bring the blue copy. We have the white.'],
  ['Keep a copy', 'Then keep a copy', 'of where you kept it.'],
  ['Lent', 'Our ladder, to {block} next door.', 'Back before choir, please.'],
  ['Thank you', 'To {block}, for the seconds.', 'Twelve each. Twelve is a feast.'],
  ['Quiet, please', 'Night shift asleep on {avenue}.', 'Bunk curtains drawn till 14:00.'],
];

// What people say about living at their weight: the Low decks (16 to 113) have the lines, the racks, the packhalls and
// the stations; the Middle decks (114 to 301) most of the Holdings and all the Stayers; the High decks (302 to 375) the
// Fair Copy, who went up by service.
export const BAND_LINES = {
  low: [
    'Nearly a full g down here, and the lines are under your feet. On a quiet night you can hear the pumps through the floor.',
    'The Line Quarters stand over the Keel lifts, so the hands walk to work. Ten minutes from bunk to Board.',
    'The Packing Rows are down here over the station rings. The first glide leaves at 05:12 and the whole deck knows it.',
    'You walk faster at this weight, about a metre and a third a second. Line hands walk faster than that, at ten to six.',
    'The Henhouse is on deck 16. Everybody in Tansy has been once. Most of them did not get an egg.',
    'A punnet weighs nearly what it weighs at the rim down here. The scales up at deck 40 already tell a small lie.',
    'The Low decks take a little more of the dose than the middle of the drum. The nineteen-year-olds have not noticed.',
    'Down here a dropped cup falls fast enough that nobody tries to catch it. Somebody always writes it down.',
    'The playhouse is on deck 60, and on a Tuesday night half the Low decks walk up to see the rain.',
    'Heavy decks, heavy crates. The pressers lift with their knees and the certifiers lift with their pencils.',
    'Every block down here has a boardhall or a register hall. You can tell the difference by the boots at the door.',
    'Two minutes to a platform. Half the Packing Rows have a cousin in Sorrel and a seat on the glide.',
    'My knees say ninety-six hundredths of a g. My knees did a line year and have opinions about it.',
    'The racks are under us, red-lit and thin-aired. We sleep above them and never see them.',
  ],
  middle: [
    'Most of the Holdings live on the Middle decks, and all of the Stayers. We do the washing and the petitions.',
    'Lowest dose in the drum. Everybody above and below us is the shielding, and the Stayers have counted them.',
    'Three-quarters of a g is a good weight for a tea dance. Lifts are for the High decks.',
    'Two and a half minutes to the Hollow floor. We go on our turn, every eight weeks, and come back with grass on our shoes.',
    'A cab from the middle of the drum to anywhere in it is about six minutes. Less than a reading in the register hall.',
    'Three generations in one place, because Gran never served and does not go up. It is louder than it sounds.',
    'You walk a little slower up here, about a metre and a sixth a second. Nobody here is late for a shift.',
    'The Dry Hands meet up here on Tuesdays and Thursdays. Most of the Middle decks have signed something.',
    'The copy rooms run all day on the Middle decks. The press thumps at seven, and so does the complaint.',
    'Halfway between the lines and the Fair Copy. You can go either way. Most of us go to the laundry.',
    'Spinball breaks harder at this weight. Our sides go down to play the line companies and come home to argue.',
    'A slip dropped on the stair up here takes its time. A Tansy hand catches it and writes on it.',
    'The schools run two sittings on these decks. You can set a clock by the crush at quarter to one.',
  ],
  high: [
    'Half a g is kind to old knees. Most people up here earned the flat with forty years on a line, or a year and patience.',
    'Fourteen seconds by cab to the Hollow floor. The Runner Rows start at seven, and so do we.',
    'The fair halls are up here. You can hear the callers through the door, like rain on a roof somewhere else.',
    'A fall at half a g is a slow thing. You have time to choose where to land, and to say something about it.',
    'The flats up here went by service. A teacher of sixty years waits below, and the Stayers say so every Booking Day.',
    'Grandchildren come up to call for us when our voices go. They read too fast. We make them do it twice.',
    'We walk about a metre a second up here. The floor simply arrives later.',
    'Half the deck is over ninety and still at a desk two mornings a week.',
    'Ink pours slowly at half a g. A drop off a nib takes its time and lands a little anti. We allow for it.',
    'Benches every twenty metres, handrails everywhere. A long walk up here is an indulgence, and we indulge.',
    'Every door on this deck has old line boots beside it, polished and not worn.',
    'The clinic up here has bone days every month and a doctor who did a vault year and calls it half.',
    'At half a g a wave in the bath takes its time crossing, and so do we.',
    'The Spare is on the end wall at a tenth of a g. Up here we are only halfway to it.',
  ],
};
// Chalked or pinned in a lift core's stair.
export const STAIR_LINES = [
  'Chalked on a landing: FOUR METRES A DECK. THE CAB IS ON THE ROTA. KEEP A COPY OF WHICH ONE.',
  'Two slips pinned one above the other, the second in blue: WET PAINT. Under them, in pencil: DRY NOW. COPIED.',
  'A boot on the stair with LINE SIX chalked on the heel, and a card beside it: WE KNOW IT IS NOT LINE SIX.',
  'A magnifier on a string by the stair notice, and the notice in very small writing: PAPER IS MASS.',
  'Chalked at a child\'s height: METTE WAS HERE. Under it, in another hand: TWICE.',
  'A stair rota in two hands: FLIGHTS 1 TO 7 RUNA · 8 TO 14 THE NEW COUPLE (WELCOME) · 15 TO 22 OTTO\'S GRANDSON.',
  'Pencilled on the wall: KEEP LEFT ON THE WAY DOWN AT TEN TO SIX. THE SHIFT IS COMING UP.',
  'A fern on a landing, with a register card: CUTTING OF THE COURT FERN, WHICH IS A CUTTING.',
  'A hand lamp on a hook, with a tag: FOR FLIGHTS 10 TO 22 WHEN THE STAIR LAMPS FADE. BACK ON THE HOOK. BOTH HOOKS.',
  'A card from the hall: WALKING COSTS FOOD. THE MILL TABLE IS FREE. EAT FIRST.',
  'A chalk tally in fives under STAIRS NOT CABS, and a second tally beside it, copying the first.',
  'Pinned to the rail: a guest card, and FOUND ON FLIGHT 9. THE HOUSES\' DESK HAS BEEN TOLD.',
  'Chalked: KEEP A COPY. Under it: OF WHAT. Under that: OF THIS.',
];
// Cards found on a table or a board in a block's court.
export const COURT_CARDS = [
  'Item for the block court: the fern. Again. Both copies of the minutes are on the board.',
  'Swap wanted: our Hollow turn, decks 52 to 54, Thursday dawn, for any Saturday noon. Nobody swaps a dawn. We are trying.',
  'Lost: one slip book, half used. The blue copies are the important ones.',
  'To whoever keeps leaving the court lamp on full: the court bed has a lamp. You are not a strawberry.',
  'Reply: I am not a strawberry. I am reading. A reader.',
  'Children may look at the court bed and not pick. (Written by a child.)',
  'Choir needs a bass. Any bass. Line voices also wanted, but they will be asleep.',
  'Spinball, years four to nine, Thursday after school. Line Eleven are not invited.',
  'The court lamps: 64 to dim them at ten, 70 to leave them alone. Mark both sheets.',
  'Draw Day is in 196 days. Nobody need sit alone with a card.',
  'Crocks out: nine. Crocks back: six. Lids back: all, which is something.',
  'A naming in the court on the ninth. Both families. Two copies of the card at the hatch.',
  'Found: one small berry-pink shoe, left foot. On the rail by the stair.',
  'Last week the block court sat 11 minutes. Matters: four. Fern: deferred.',
  'Court bed rota: water at 06:30, lamp at 09:00, and nobody touches the first berry.',
  'Tea in the court after the reading. Cups lent, cups back, lids face down on the rack.',
  'The register hall needs hands on Saturday to stack lids. An hour paid, and lunch.',
  'Thank you to the fourth floor for the register cake. The birth was theirs; the cake was everyone\'s.',
  'The court bed has eleven berries. They are counted. They are not for you.',
  'A guest is at the house this week. Say hello. Do not ask them about strawberries.',
  'Board copy: lamp 140 has gone. It is not a white line. It is a lamp. Mender called.',
  'Wedding in the court, Saturday 15:00. One punnet between twenty. Bring your own spoon.',
  'Keys: if you hold a second key to a flat on this court, the block office would like to know whose. Nobody tells.',
];

export const CITY = { BLOCK_FIRST, BLOCK_LAST, BLOCK_WHOLE, AVENUE_LAST, STREET_LAST, STREET_FIRST, FAMILY, GIVEN, TRADES, HALL_DISHES, BLOCK_PRIDE, NOTICES, BAND_LINES, STAIR_LINES, COURT_CARDS };
