// Carillon's word lists for the generated city (content/drums/carillon.md, section 4, and sections 3 and 10 for the
// notices). Shapes as in src/content/city.js. Names come from ringing, part-singing, cloth and paper, with ordinary
// household words mixed in; none is copied from Chervil's lists.
//
// Rules kept so the lists drop into the generator: every first half joins straight on to every second half; no first
// half ends in a letter a second half begins with (l, r, t, n, m, p, d, s) or in "ck"; no second half begins with a
// vowel. BLOCK_FIRST is 79 long and BLOCK_WHOLE 61 (both prime, so neighbours never repeat).

// The design's 41 first halves, then 38 more in the same idiom.
export const BLOCK_FIRST = [
  'Treble', 'Octave', 'Cadence', 'Fugue', 'Lullaby', 'Sally', 'Lento', 'Gauze', 'Muffle', 'Echo', 'Tremolo', 'Canto', 'Rondo', 'Viola', 'Bronze', 'Fife',
  'Whistle', 'Willow', 'Plinth', 'Breve', 'Stave', 'Bow', 'Cello', 'Oboe', 'Baize', 'Calico', 'Damask', 'Ivy', 'Barley', 'Treacle', 'Cocoa', 'Maple',
  'Medley', 'Gamba', 'Bugle', 'Coda', 'Lilac', 'Quire', 'Folio', 'Mezzo', 'Alto',
  'Allegro', 'Aria', 'Arpeggio', 'Banjo', 'Cantata', 'Chime', 'Chorale', 'Ditty', 'Fiddle', 'Gavotte', 'Glee', 'Harmony', 'Lyre', 'Marimba', 'Melody', 'Octavo',
  'Piano', 'Piccolo', 'Polka', 'Sonata', 'Soprano', 'Tempo', 'Timbre', 'Tuba', 'Batiste', 'Chambray', 'Corduroy', 'Crepe', 'Dimity', 'Calypso', 'Organza', 'Percale',
  'Serge', 'Taffeta', 'Toile', 'Tulle', 'Voile', 'Quarto',
];
// The design's 20 second halves, and five more.
export const BLOCK_LAST = [
  'loft', 'rest', 'toll', 'ring', 'note', 'mark', 'rise', 'nook', 'pitch', 'tone', 'meet', 'den', 'place', 'ridge', 'tread', 'rope', 'pull', 'stay', 'round', 'deep',
  'tune', 'post', 'step', 'nest', 'mere',
];
export const BLOCK_WHOLE = [
  'Four Parts', 'Second Verse', 'Long Hold', 'Upbeat', 'the Descant', 'Half-Muffled', 'Rope Sight', 'Plain Hunt', 'Call Change', 'Whole Pull', 'Up and Down', 'Handstroke',
  'the Frame', 'Wheel and Stay', 'Gudgeon', 'Tail End', 'Grandsire', 'Lowest Note', 'Breath Mark', 'the Repeat', 'Da Capo', 'Close Harmony', 'Warm Room', 'Wash Night',
  'Tuesday Steps', 'the Landing', 'the Unison', 'White Gloves', 'Pepperpot', 'the Pitch Pipe', 'Ninety Doors',
  'Quarter Peal', 'Rounds and Calls', 'the Sally', 'Long Rope', 'Stand and Set', 'Slow Air', 'Lids Home', 'Fourth Terrace', 'Night Price', 'the Copy Desk', 'Breath Tick',
  'Half Rest', 'Second Tenor', 'the Answer', 'Hold Fast', 'Sheet Thirty-One', 'Treble Bob', 'the Round', 'Low Lamp', 'Sing Again', 'the Lent Ladder', 'Wicker Chairs',
  'Ginger Steps', 'the Mended Quilt', 'Three Aunts', 'Plain Bob', 'the Tuning Fork', 'Twelve Pegs', 'Scarf Hooks', 'Bench for Two',
];
// Avenues run spinward (STREET_FIRST + AVENUE_LAST); streets run along the axis (STREET_FIRST + STREET_LAST). Choir
// Street keeps its canon name and is the one "Street" in Carillon (it is named in the profile, not drawn from here).
export const AVENUE_LAST = ['Course', 'Sweep', 'Circuit', 'Peal', 'Range', 'Span', 'Ride', 'Traverse', 'Turn', 'Curve'];
export const STREET_LAST = ['Aisle', 'Straight', 'Length', 'Vennel', 'Chare', 'Twitten', 'Loke', 'Snicket', 'Trace', 'Rank'];
export const STREET_FIRST = [
  'Sally', 'Clapper', 'Tenor', 'Descant', 'Unison', 'Rosin', 'Muffle', 'Baize', 'Gauze', 'Stave', 'Cadence', 'Octave', 'Rondo', 'Canto', 'Fife', 'Oboe',
  'Cello', 'Viola', 'Pitch', 'Tuning', 'Rope', 'Plait', 'Cord', 'Lilt', 'Tally', 'Wicker', 'Cane', 'Slate', 'Lime', 'Hinge',
  'Treble', 'Alto', 'Bass', 'Chime', 'Anthem', 'Carol', 'Canon', 'Lute', 'Harp', 'Lyre', 'Clef', 'Breve', 'Minim', 'Crotchet', 'Quaver', 'Fermata',
  'Coda', 'Encore', 'Refrain', 'Verse', 'Chorus', 'Sharp', 'Calico', 'Damask', 'Linen', 'Serge', 'Inkwell', 'Folio', 'Pencil', 'Ruler', 'Ladder', 'Pram',
  'Satchel', 'Teacup', 'Washline', 'Peg', 'Latch', 'Treacle', 'Barley', 'Willow',
];
// Family and given names: the design's forty of each first, then more from everywhere, worn smooth.
export const FAMILY = [
  'Aaltonen', 'Abiodun', 'Ackroyd', 'Ahlberg', 'Akinola', 'Anand', 'Arvidsson', 'Aspinall', 'Baek', 'Beaulieu', 'Benedetti', 'Birkeland', 'Bonsu', 'Brannock', 'Cardoso', 'Chakraborty',
  'Dabrowski', 'Elmasry', 'Engstrom', 'Farouk', 'Ghosh', 'Grunewald', 'Haugen', 'Hidalgo', 'Imani', 'Jaramillo', 'Kalnins', 'Kaminska', 'Lindqvist', 'Mbatha', 'Mendoza', 'Nwosu',
  'Oyelaran', 'Pires', 'Quist', 'Rautio', 'Sigurdsson', 'Tiwari', 'Vass', 'Yeboah',
  'Agarwal', 'Aguilar', 'Akerman', 'Almeida', 'Alves', 'Amundsen', 'Andrade', 'Aoki', 'Appiah', 'Arai', 'Arnason', 'Asamoah', 'Atwood', 'Aydin', 'Azevedo', 'Balachandran',
  'Barbosa', 'Bartos', 'Becker', 'Benitez', 'Berg', 'Bhatt', 'Boateng', 'Bogdan', 'Borg', 'Bui', 'Campos', 'Carvalho', 'Ceylan', 'Chikwanha', 'Ciobanu', 'Costa',
  'Csaszar', 'Dalca', 'Dekker', 'Diallo', 'Dlamini', 'Dogan', 'Dossou', 'Drozd', 'Dunmore', 'Edvardsen', 'Ekwueme', 'Eriksen', 'Escobar', 'Fagerlund', 'Fanning', 'Fernandes',
  'Figueroa', 'Frost', 'Fujita', 'Gallagher', 'Gashi', 'Gerber', 'Gill', 'Grgic', 'Gulati', 'Hakansson', 'Hamada', 'Hartmann', 'Heikkinen', 'Hirano', 'Holm', 'Hughes',
  'Inoue', 'Isaksen', 'Jablonski', 'Jakobsen', 'Jensen', 'Juarez', 'Kaya', 'Kelleher', 'Khumalo', 'Kinnunen', 'Kiss', 'Koroma', 'Kovacs', 'Kumar', 'Laine', 'Lambert',
  'Lazaro', 'Lehmann', 'Lindahl', 'Lopes', 'Lukic', 'Madsen', 'Magnusson', 'Maier', 'Manning', 'Marsh', 'Matsuda', 'Medina', 'Meier', 'Navarro', 'Neumann', 'Nielsen',
  'Njoroge', 'Nordin', 'Nunes', 'Obuya', 'Ogunleye', 'Ohlsson', 'Okonkwo', 'Olawale', 'Oliveira', 'Onyango', 'Owusu', 'Palmer', 'Pedersen', 'Peralta', 'Pinto', 'Quaye',
  'Ribeiro', 'Rinaldi', 'Rosen', 'Sabatini', 'Sakamoto', 'Sandoval', 'Schmidt', 'Sepp',
];
export const GIVEN = [
  'Ade', 'Annick', 'Bastian', 'Benedek', 'Celeste', 'Dariusz', 'Dorota', 'Eitan', 'Elodie', 'Emrys', 'Fatou', 'Florin', 'Gideon', 'Hollis', 'Ines', 'Ingrid',
  'Jaroslav', 'Kalani', 'Kofi', 'Leocadia', 'Lorcan', 'Maren', 'Matthias', 'Nkiru', 'Noor', 'Ottilie', 'Pilar', 'Ramon', 'Rasmus', 'Sefa', 'Svetla', 'Tauno',
  'Teodor', 'Ulrike', 'Viveka', 'Mina', 'Yaw', 'Zdenka', 'Anouar', 'Perpetua',
  'Abena', 'Adrian', 'Agata', 'Ailsa', 'Akira', 'Alba', 'Albin', 'Ambrose', 'Anika', 'Anton', 'Ariadne', 'Asha', 'Aurora', 'Berit', 'Blessing', 'Bodil',
  'Bruno', 'Camille', 'Cassius', 'Cecilia', 'Chiara', 'Clement', 'Constance', 'Damaris', 'Dmitri', 'Ebba', 'Elio', 'Emil', 'Esther', 'Faisal', 'Felix', 'Fiorella',
  'Frida', 'Gabriel', 'Gunnar', 'Hakon', 'Hedda', 'Ilona', 'Imre', 'Iris', 'Isolde', 'Jacinta', 'Janek', 'Johanna', 'Jorunn', 'Josiah', 'Kaito', 'Kamau',
  'Karin', 'Kasimir', 'Khadija', 'Kristof', 'Laila', 'Leander', 'Linnea', 'Livia', 'Lotte', 'Lucien', 'Magnus', 'Malachi', 'Margit', 'Marius', 'Mathilde', 'Mei',
  'Milo', 'Mireille', 'Nanami', 'Nico', 'Njeri', 'Odette', 'Olek', 'Oriane', 'Otto', 'Paloma', 'Petronella', 'Philippa', 'Quentin', 'Rafaela', 'Reuben', 'Rhiannon',
  'Rosalind', 'Rune', 'Sabine', 'Salome', 'Selma', 'Silas', 'Sindre', 'Sofie', 'Stellan', 'Sunita', 'Tabitha', 'Tamar', 'Thea', 'Tobiah', 'Tove', 'Ulf',
  'Valentin', 'Vera', 'Wilhelmina', 'Xenia', 'Yannick', 'Yasmina', 'Zara', 'Zoltan', 'Chinedu', 'Ngozi', 'Tunde', 'Amina', 'Hamid', 'Leila', 'Bettany', 'Corin',
  'Dunya', 'Efe', 'Aksel', 'Brigid', 'Cosima', 'Dov', 'Eira', 'Fenella',
];
