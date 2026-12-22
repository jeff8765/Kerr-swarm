// special.packhall: what a packhall says (content/drums/tansy.md, sections 3.7, 5 and 10). Every line a player reads in
// every block has at least four alternatives, picked by the lot's seed; the Packing Rows and the Line Quarters differ.

// The cards, exactly as the design gives them; the deck's own figures go in.
export function scaleCard(reading) { return 'This scale was made for the rim. On this deck a punnet of 262 g reads ' + reading + ' g. The certificate says 262.'; }
export function cartRule(parts) { return 'Carts along the axis only. Pushed spinward at 3 m/s a crate weighs ' + parts + ' parts in a hundred more and the punnets at the bottom know it.'; }
export const SEAL_CARD = 'Every punnet sealed, tagged and logged. Sorrel\'s Gate checks one in fifty. We check all of them. Keep a copy of the tag.';
export const NIGHT_SLATE = ['Night shift, packing hall', 'Tuesdays to Saturdays, 21:00 to 05:00, 3.1 an hour.', 'Line-year hands welcome.', 'It counts for nothing on the High-deck list, but it pays.'];
export const LINE_SLATE = ['Shifts, this hall', '06:00 to 14:00 · 14:00 to 22:00 · 22:00 to 06:00', 'Bell at ten to. Lamp red for ten minutes.', 'No vat talk after the bell. Berry talk is allowed.'];

// The certifier, in carbon blue with a seal stamp (the design's four, and what each region adds)
export const CERTIFIER = ['Don\'t eat the stock.', 'Too light to certify goes to the halls as seconds. Twelve to a table.', 'The berries are cold. You can be warm somewhere else.', 'Tag, copy, seal. Then the glide.'];
export const CERT_REGION = {
  packing: ['Sorrel checks one in fifty. We check every one. Sorrel may check them twice if it likes.', 'First glide\'s five twelve. If a crate isn\'t at the lift by ten to five, it\'s on the five thirteen, which is the same and somehow worse.', 'Lose your stamp and every punnet it touches is ours to explain. Keep it on the cord.', 'Seal tape is for crates. Not shoes. Not children\'s books, though it\'s very good at those.'],
  lines: ['Straight off the racks and into the cold. The rack crews hand them in still smelling of the masks.', 'We seal for the Gate same as the Rows do. We just hear the bell while we do it.', 'Bell\'s gone, so no vat talk. Berries aren\'t vats. Ask me anything about berries.', 'Rack bay twelve sends the best fruit and the worst handwriting.'],
};
// what the certifier says at the hours the hall keeps
export const CERT_HOUR = {
  night: ['Night shift. Every line running, every punnet weighed. The glide doesn\'t wait.', 'Mind the lane. Carts come through every few minutes till ten to five.', 'Crates by the lift by ten to five. The glide leaves at five twelve whether we\'re ready or not.', 'Two hundred and seventy-odd punnets tonight. Every one weighed, every tag copied.'],
  glide: ['Last cart\'s gone down. The glide leaves at five twelve. Then we sweep.', 'Listen. That\'s the lift. That\'s our crates going to the Gate.', 'If you\'re here for the first glide, you\'re late. It\'s always the first glide.', 'Sealed, tagged, stacked, glide. That\'s the night done.'],
  day: ['Days we press empty punnets and mend crates. The berries come at nine at night.', 'Day hands make, night hands pack. I certify both.', 'Nets and crates and punnets for tonight. Nothing goes out till the glide.', 'Quiet by day. Ask the weaver about the nets; nobody ever does.'],
  setup: ['Covers off, lamps up. The night shift\'s on in a few minutes.', 'The racks send up at nine. We\'re ready at ten to.', 'Come back at nine and you\'ll see it running.', 'Night hands at nine. Day hands left the crates mended, which is a kindness.'],
};

// the pressers, the weaver, the crate mender, the cart hand
export const PRESSER = ['Nine hundred thousand a day out of the halls. I\'ve never had more than one at a time.', 'Sealed, tagged, stacked, glide. Don\'t eat the stock. I\'ve never eaten the stock. Everyone says that.',
  'My cousin\'s in Sorrel. She says they think we\'re all scientists here. I press punnets. I\'m a scientist of punnets.', 'A punnet on my birthday, like everybody. I don\'t look at them any differently. Maybe a bit.',
  'Press, weigh, lid, seal. Four stations, and you swap every hour or your wrist goes.', 'It\'s eight degrees in here. My grandmother says that\'s why I never feel the cold.'];
export const WEAVER = ['Strawberries, strawberries. Ask me about the nets. Nobody ever asks about the nets.', 'A net to every crate, so the punnets don\'t walk in the glide. Two hundred knots a net.',
  'Red twine so a dropped net shows on the floor. Somebody always drops one.', 'Every net comes back from Sorrel with the crate. I know some of mine by their knots.'];
export const MENDER = ['Six thousand two hundred crates a day come back. Some of them come back tired.', 'Old crates, old benches, old bedsteads. New wood is twenty-five kays a kilo. We mend.',
  'A crate goes round the Row about forty times before it\'s kindling. Then it\'s a chair.', 'Sorrel sends them back with notes. This one says thank you for the smell.'];
export const CARTHAND = ['Along the axis. Always along. Spinward and the bottom punnets bruise.', 'Lift\'s at the end of the lane. Ten to five, the last cart. Then I sleep till noon.',
  'Carts along, Kwame. It was along. It was along and a bit.', 'Every crate to the lift, tagged twice. The white tag stays on the board.'];
// notes found in the crates that came back from Sorrel
export const SORREL_NOTES = ['thank you for the smell', 'one punnet light. we ate it. sorry. Sorrel', 'your knots are better than ours. who ties them', 'lids on, as always. Sorrel', 'returned with thanks and a recipe for jam', 'crate 11,204 has a crack. we did not do it. probably'];
// the thermometer
export const THERMO = ['Eight degrees, the berries\' temperature, not yours. The coats on the rail are for anyone.', 'The needle sits on eight. Under it, in pencil: "it was nine on Tuesday. we noticed."',
  'Eight degrees. Your breath does not quite show. The hands wear fingerless gloves in two colours.', 'A cold eight. The chillers along the back wall hum the same note all night.'];
// looking in when the hall is shut
export const SHUT = ['Covers on the presses, the lane swept, the crates stacked to the line. One lamp by the weigh desk.', 'Shut. The slate on the desk says when the next shift starts, in two hands.',
  'The hall is cold and dim and tidy. A net hangs half woven on the loom.', 'Nobody. The tag book is open at the last line, and its blue copy is gone with whoever wrote it.'];
// the region's notices, pinned twice by the weigh desk
export const NOTES = {
  packing: [
    ['Lost', 'a red seal stamp, number 11,204.', 'If you find it, do not use it.', 'Every punnet it touches is now ours to explain.'],
    ['Wanted: crate pine, any', 'Old crates, old benches, old bedsteads.', 'New wood is 25 kays a kilo and we are not made of kays.'],
    ['To Sorrel\'s Gate', 'yes, we know you check one in fifty.', 'We check every one.', 'Sorrel may check them twice if it likes.'],
    ['Seal tape', 'is not for mending shoes.', 'It is also not for mending children\'s books,', 'though it is very good at it.'],
  ],
  lines: [
    ['No vat talk after the bell', 'Signed, the hall.', 'Underneath: Not even good vat talk.', 'Underneath that: There is no good vat talk.'],
    ['Lost', 'a mask, line nine, name inside.', 'It is no use to you unless your face', 'is the same shape as mine.'],
    ['Racks to the hall', 'Rack bay crews hand in at the cold door.', 'Masks in the net, not on the hook.', 'The hook is for coats.'],
    ['Shift change', 'is the loudest ten minutes on the deck.', 'Carts wait till the bell has gone.', 'Then along. Always along.'],
  ],
};
export const SUBS = { night: 'night shift · every line running', glide: 'the first glide at 05:12', day: 'day hands · crates and nets', setup: 'the night shift coming on', shut: 'shut · covers on', change: 'the shift bell', late: 'the late shift' };
// what the push of a cart teaches
export const PUSH_ALONG = ['You lean on the handle and the cart rolls along the lane, level and easy, to the lift doors. The cart hand nods.', 'Along the axis the cart weighs what it weighs. It rolls to the lift doors without a creak from the crates.',
  'You push it the length of the lane. The floor stays flat ahead of you the whole way, and the crates sit still.', 'Along, to the lift. The cart hand chalks the crate count on the lift door and copies it on her slate.'];
export const PUSH_SPIN = ['The cart hand puts a hand on the cart before it moves. "Not round. Round, the crate weighs more and the bottom punnets know it. Along."', 'The certifier calls across the hall: "Along. The axis. Spinward is heavier, and heavier bruises."',
  'Three people say "Along," at once, without looking up.', '"Spinward?" The cart hand laughs. "You\'d weigh the punnets into jam. Along the lane, like everybody."'];
