// Ochre's overheard lines (content/drums/ochre.md §3 and §10). Tags: a region's id (grounds, heat, undercoat, foster,
// painted, limewash) or one of its tags is heard anywhere in a block of that region; an ochre-* place id only in that place
// (a later builder's zone: KEYS.md); city-hall in any block's centre until the mill room is built; 'station', 'hollow',
// 'city' by area; times, 'kids' and 'elders' as in src/sim/people.js. A tag list matches if any place tag matches, so a
// line meant for one kind of place carries that place's ids alone.
// A line is a string; an exchange is [first speaker, second speaker]. Where the design's exchange has three or more turns
// it is given as two exchanges that overlap.

export const CHATTER = [
  // ---- the Grounds (§3.1, §10 1 to 6)
  { tags: ['grounds'], lines: [
    ['What did you do today?', 'Carried yellow.'],
    ['All day?', 'There\'s a lot of yellow.'],
    'Ten minutes. Everyone says ten minutes. Nobody says the forty tonnes we washed so she had something to match with.',
    'Don\'t paint it. I don\'t care how good it looks. It\'s stock.',
    'My cuffs are green earth for life. I tried to bleach them. Now they\'re pale green earth.',
    'Settled by four, poured by five, home by six. That\'s a good day.',
    ['Have you eaten?', 'I\'ve washed. Same thing, nearly.'],
  ] },
  { tags: ['grounds', 'midday'], lines: [['You\'ve got yellow to the elbow.', 'It\'s Tuesday. Everyone\'s got yellow to the elbow.'], ['Colour is stock, Nell.', 'It\'s on my sleeve. Is my sleeve stock?']] },
  { tags: ['grounds', 'evening', 'elders'], lines: [['Sixty years washing earth and I\'ve never once seen a sack of it dry.', 'You\'ve seen the jars.'], ['You\'ve seen the jars.', 'Jars aren\'t earth. Jars are finished.']] },
  { tags: ['grounds', 'morning', 'kids'], lines: [['Mine\'s clear first.', 'Mine\'s green. Green\'s slower.'], ['Mine\'s green. Green\'s slower.', 'Green\'s not slower, you just poured it late.']] },
  { tags: ['grounds', 'night'], lines: [['Night rate, so the ovens are on.', 'Then it\'s red tomorrow.']] },
  { tags: ['ochre-wetshop', 'morning'], lines: [['Tank seven at twenty past.', 'I know.'], ['Not nineteen past.', 'I know.']] },
  { tags: ['ochre-wetshop'], lines: ['Every grain falls. The small ones take their time. I\'m paid to know how long.', 'Colour is stock. Nothing leaves in a pocket. Not even yours.'] },
  { tags: ['ochre-dryingloft'], lines: ['Warm, not bright. Colour doesn\'t care to be looked at while it dries.', 'Shut the door. The loop is free. The corridor is not.'] },
  { tags: ['ochre-settlingpan'], lines: [['Poured at twenty past two.', 'Clear at twenty to five.'], 'It doesn\'t clear faster if you stand over it.'] },

  // ---- the Heat Yards (§3.2, §10 7 to 13)
  { tags: ['heat'], lines: [
    'Thirty years on pumps. Never been out. Never wanted to. I like a floor.',
    'They get the sky. We get the seals back with a note.',
    'My brother\'s on the crews. We don\'t talk about it. We talk about the derby, like normal people.',
    'Panel came in with a dent the shape of a thumb. Out there. Nobody\'s thumb weighs anything out there.',
    ['Bet you a tenth Old Orange goes at forty-one past.', 'Matchers\' guess. Never once wrong.'],
    ['Matchers\' guess. Never once wrong.', 'Then I\'ll take forty-four.'],
  ] },
  { tags: ['heat', 'evening'], lines: ['Quarter to. Lamp\'s on. That\'s Tilde\'s lot going.', ['Floor Club tonight?', 'Can\'t. My sister\'s back from Madder and she\'ll want to talk about it.']] },
  { tags: ['heat', 'night'], lines: [['Night seat\'s free again.', 'It\'s always free. Nobody likes nights.']] },
  { tags: ['heat', 'midday', 'kids'], lines: [['My nan\'s got seven hundred on the board.', 'Mine\'s in the baths. She sets tiles.'], ['Setting\'s not shifts.', 'It is the shifts. It\'s all of them.']] },
  { tags: ['ochre-crewhall', 'morning'], lines: [['How was it?', 'Soup first.'], 'In from the night? Soup first. Then tell me.'] },
  { tags: ['ochre-crewhall', 'night', 'elders'], lines: [['Who\'s got the guest tonight?', 'Thirty-one.'], ['Poor guest.', 'Lucky pump.']] },
  { tags: ['ochre-crewhall'], lines: ['No sky talk till the soup\'s done.', 'You signed? Good. Sit by the urn.', 'Forty years I\'ve cooked for them. Never been out. Don\'t need to. They tell me every morning.'] },
  { tags: ['ochre-pumpshop', 'midday'], lines: [['Note on this one says "fine, just wanted you to know".', 'That\'s Tilde.'], ['That\'s Tilde.', 'That\'s always Tilde.']] },
  { tags: ['ochre-pumpshop'], lines: ['She swears at them out there and sends them home to us with a note. That\'s how you know she likes you.', 'The oldest casing outranks everything in the room.'] },
  { tags: ['ochre-betroom', 'evening'], lines: [['Two forty-one at three to one.', 'You\'ve never seen Old Orange.'], ['You\'ve never seen Old Orange.', 'I\'ve never seen a lot of things I\'ve won money on.']] },
  { tags: ['ochre-betroom'], lines: ['Nobody here has seen it. Everybody here has an opinion. That\'s a book.', 'Crews may not bet on a star they\'ll be looking at. Everyone else may.'] },

  // ---- the Undercoat (§3.3, §10 14 to 20)
  { tags: ['undercoat'], lines: [
    ['How was Madder?', 'Red.'],
    ['And the work?', 'Also red.'],
    'They asked me at lunch if Ochre\'s grinders are really never wrong. I said yes. I\'ve never met one.',
    'Four minutes between glides and I still run for every one.',
    ['Our Hollow turn\'s Saturday.', 'League Saturday?'],
    ['No, that\'s next week.', 'Then I\'ll come.'],
    'My mother went up at ninety-nine. Flat on deck 340. She says the lift\'s the best thing that ever happened to her knees.',
  ] },
  { tags: ['undercoat', 'evening'], lines: [['Do you work in Madder?', 'Everybody on this street works in Madder.'], ['I don\'t.', 'You\'re a matcher. You don\'t count.'], ['What did Madder do today?', 'Planned a third. Same as yesterday.']] },
  { tags: ['undercoat', 'midday', 'elders'], lines: [['Signed neither petition.', 'Same.'], ['Should we have?', 'We\'d have had to read them.']] },
  { tags: ['undercoat', 'morning', 'kids'], lines: [['When I\'m big I\'m going to commute.', 'To where?'], ['To where?', 'Anywhere. You get a satchel.']] },
  { tags: ['undercoat', 'midday'], lines: [['Pigment, to Madder, at cost.', 'And they sell it back to us as a coat.'], ['And they sell it back to us as a coat.', 'Dyed. A dyed coat.']] },
  { tags: ['ochre-satchelroom', 'morning'], lines: [['Seven sixteen?', 'Seven twenty. My cup\'s not lidded yet.'], ['Madder\'s got the scarves out already.', 'It\'s only Tuesday.'], 'Lid on before the glide. For a hundred and forty seconds nothing in your cup weighs anything.'] },
  { tags: ['undercoat', 'evening'], lines: [['Where\'ve you slept?', 'Madder, two nights.'], ['Madder, two nights.', 'Then you\'ve heard about us. Ignore all of it.']] },

  // ---- the Fosterage (§3.4, §10 21 to 27)
  { tags: ['foster'], lines: [
    'Seven years. She came with one shoe on and a cold. Now she\'s taller than me and arguing about colours.',
    ['Aunt, can I be a crew?', 'At eighteen.'],
    ['Can I be a matcher?', 'If your eyes hold.'],
    ['Can I have pudding?', 'That one I can do.'],
    'I\'ve fostered eleven. Every one of them told me about the River for a week.',
    'Second kitchen. You learn your mother\'s food at home and mine here. Then you know there\'s more than one way to do a lid.',
    'Guest in the back room\'s from Spelt. On a wander year, they said. I\'ve put two blankets on.',
    ['Not at the table.', 'I only said my mum makes it thicker.'],
    ['I only said my mum makes it thicker.', 'Not at the table.'],
  ] },
  { tags: ['foster', 'evening', 'elders'], lines: [['Seven years and they leave on a Thursday.', 'They always leave on a Thursday.'], ['Why\'s that?', 'Fridays they\'re fourteen.']] },
  { tags: ['foster', 'morning', 'kids'], lines: [['When do you go home?', 'Five years two months.'], ['That\'s ages.', 'It\'s not on the peg. On the peg it\'s nothing.']] },
  { tags: ['foster', 'night'], lines: [['Bed by ten.', 'I\'m the guest.'], ['I\'m the guest.', 'Then especially.']] },
  { tags: ['foster', 'morning'], lines: [['How many at the table today?', 'Eleven of mine, nine of Ruth\'s and a guest.'], ['Ruth\'s got the loud ones.', 'Ruth is the loud one.']] },
  { tags: ['ochre-fosterroom', 'evening', 'kids'], lines: [['"I am fine" is allowed.', 'I wrote "I am fine and the soup was red".'], ['I wrote "I am fine and the soup was red".', 'Better.']] },
  { tags: ['ochre-kitchenschool', 'evening', 'kids'], lines: [['Lid, then walk, then lift.', 'I lifted.'], ['I lifted.', 'Then it\'s cold, and it\'s yours.']] },
  { tags: ['ochre-kitchenschool'], lines: ['In heliox a bowl loses heat four times as fast. So: lid, then walk, then lift.', 'One sear a station. Ask before you salt.'] },
  { tags: ['ochre-leavingboard', 'midday'], lines: [['Who\'s "Aunt\'s kitchen at five in the morning"?', 'Yara. She\'s a cook now. In Madder.'], ['Yara. She\'s a cook now. In Madder.', 'Course she is.']] },

  // ---- the Painted Courts (§3.5, §10 28 to 33)
  { tags: ['painted'], lines: [
    ['What\'s the strip this year?', 'A queue.'],
    ['A queue?', 'A good queue. Thursday\'s.'],
    'Grandad\'s on the mural three times. Once he painted himself. Twice someone painted him not looking.',
    ['I\'ve never asked who ground it. A loaf doesn\'t ask who threshed it.', 'In Spelt it does.'],
    'Re-dyed it for the derby. A tenth of a kay. Wore it once. Worth it.',
    'Paint the River? I haven\'t seen the River. Go and look at the baths and stop asking me.',
    ['Two in the morning and the bandstand\'s still going.', 'They\'re up at half five like the rest of us.'],
    ['They\'re up at half five like the rest of us.', 'That\'s why it\'s two in the morning.'],
  ] },
  { tags: ['painted', 'midday'], lines: [['Paint what you\'ve seen.', 'I\'ve seen this wall.'], ['I\'ve seen this wall.', 'Paint something else you\'ve seen.']] },
  { tags: ['painted', 'morning'], lines: [['Strip four\'s wet.', 'Strip four\'s been wet since Booking Day.'], ['Strip four\'s been wet since Booking Day.', 'That\'s why it\'s still my favourite.']] },
  { tags: ['painted', 'evening'], lines: [['Derby tomorrow.', 'I\'m sitting with Grindstone.'], ['You live in Brushfall.', 'The painters always sit with Grindstone. Ask anybody.']] },
  { tags: ['painted', 'evening', 'kids'], lines: [['No skies.', 'Why not?'], ['Nobody\'s seen one.', 'Tilde has.'], ['Tilde has.', 'Tilde can paint her own.']] },
  { tags: ['ochre-matcher', 'midday'], lines: [['Describe it.', 'The door of my gran\'s flat.'], ['What time of day?', 'When she opened it.']] },
  { tags: ['ochre-matcher'], lines: ['Describe it. Do not show me. If you show me I will match the thing and not the colour.', 'Tell me where it was, and what time, and who was there. The colour is in the rest of it.'] },
  { tags: ['ochre-jars', 'morning'], lines: [['Jar back, deposit back.', 'There\'s still colour in it.'], ['There\'s still colour in it.', 'Then thank you as well.']] },
  { tags: ['ochre-jars'], lines: ['Colour weighs nothing. That\'s why it\'s cheap and why it\'s everywhere.'] },

  // ---- the Limewash (§3.6, §10 34 to 40)
  { tags: ['limewash'], lines: [
    'It isn\'t that we hate colour. It\'s that we can see everyone else\'s from here.',
    'First Tuesday. Bucket, brush, both sides of the avenue. You\'d be surprised how much you can say to a neighbour across a wet wall.',
    'A guest rides a sled for the story and the hand beside them takes the same dose for the wage. I signed. I\'ll sign again.',
    'The back wall\'s white. Two hundred years. Best vote this drum ever had.',
    'Her door\'s vermilion on the inside. She\'s fourteen. It\'s her door.',
    'A name cut is a name kept. Paint\'s for people who expect to move.',
  ] },
  { tags: ['limewash', 'morning'], lines: [['First Tuesday. Old clothes.', 'These are my old clothes.'], ['These are my old clothes.', 'Then you\'ll have white old clothes.']] },
  { tags: ['limewash', 'evening'], lines: [['The flute.', 'Same tune.'], ['Voted.', 'We could vote again.'], ['We could vote again.', 'We could. We won\'t.'], ['Did you sign?', 'Against the seats. You?'], ['Against the seats. You?', 'Against. My boy\'s on the crews and I\'d still sign it.']] },
  { tags: ['limewash', 'night'], lines: [['White in the lamplight. You can find your way by it.', 'You can find your way by anything if you live here.']] },
  { tags: ['ochre-limeroom', 'midday', 'elders'], lines: [['Pit one, forty-one years.', 'Older than you.'], ['Older than you.', 'Spreads better than me, too.']] },
  { tags: ['ochre-limeroom'], lines: ['Older putty spreads better. So do I.'] },
  { tags: ['ochre-cutter', 'midday'], lines: [['Spell it twice.', 'R-U-T-H.'], ['R-U-T-H.', 'That\'s four letters, not twelve.'], ['That\'s four letters, not twelve.', 'I like to be sure.']] },
  { tags: ['ochre-cutter'], lines: ['Paint flakes. A cut letter only gets shallower, and it takes three hundred years.', 'Practise on these. Everybody\'s first R is wrong.'] },
  { tags: ['ochre-namestones', 'morning', 'kids'], lines: [['That\'s me, year two hundred and four.', 'That\'s a different Cato.'], ['There aren\'t two Catos.', 'There\'s three.']] },

  // ---- anywhere in the city (§10 48 to 60)
  { tags: ['city', 'midday'], lines: [['Sign for the chair.', 'It\'s a chair.'], ['It\'s a chair.', 'Sign for it anyway. That\'s Ochre.'], ['You\'re the Spelt one.', 'Wanderer.'], ['Spelt one. Have you got bread?', 'Not on me.']] },
  { tags: ['city', 'night', 'elders'], lines: [['Up at seventy on the crews.', 'Up at a hundred for the rest of us.'], ['We\'re all going up.', 'Some of us sooner.']] },
  { tags: ['city', 'morning'], lines: [['Lamps up at half five.', 'Half five\'s not morning, it\'s a decision.'], ['Sign for the dose.', 'I\'m going to the shops.'], ['I\'m going to the shops.', 'Sign for the shops, then. Everyone says it.']] },
  { tags: ['city', 'midday', 'kids'], lines: [['My aunt\'s a matcher.', 'My aunt\'s a crew hand.'], ['My aunt fosters you both.', 'She fosters everyone.']] },
  { tags: ['city', 'evening'], lines: [['Is that ultramarine?', 'It\'s cobalt.'], ['How can you tell?', 'I grew up on terrace eleven.'], ['Where\'s Ama going?', 'Home. Serif Row.'], ['The white end.', 'She\'s taking a jar.'], ['She\'s taking a jar.', 'Course she is.']] },
  { tags: ['city', 'night'], lines: [['Guest?', 'Three nights.'], ['Who signed for you?', 'Hester.'], ['Hester.', 'Then you\'ll be fed.']] },
  { tags: ['city'], lines: ['Madder says we\'ve never been wrong. And it\'s true, and they mind.', 'Never once wrong. Not once. It\'s insufferable, Madder says, and Madder should know.'] },
  { tags: ['ochre-millroom', 'city-hall', 'midday'], lines: [['Red-roast again.', 'It\'s Tuesday.'], ['It\'s always red-roast on a Tuesday.', 'That\'s why it\'s Tuesday.']] },
  { tags: ['ochre-millroom', 'city-hall', 'morning', 'elders'], lines: [['Madder says we\'ve never been wrong.', 'And?'], ['And?', 'And it\'s true, and they mind.']] },
  { tags: ['ochre-millroom', 'city-hall'], lines: ['Lid before you lift.', 'It\'s free. It\'s the Mill\'s, and the Mill is everybody\'s.', 'Sign the book if you take a chair out. Bring the chair back. Then sign that.', 'Guests at the end by the urn. Somebody will talk to you. In this block, three people will.'] },

  // ---- the station, the glide, the lifts (§10 44 to 47, 55)
  { tags: ['station', 'morning'], lines: [['Chip of the day?', 'Brown ochre, terrace six.'], ['Matched to?', 'The first urn\'s lid.']] },
  { tags: ['station', 'night'], lines: [['Madder\'s going home.', 'Let them. They won.']] },
  { tags: ['station'], lines: [['Lids.', 'Lidded.'], ['Hundred and forty seconds.', 'I know.'], ['Up to the Third?', 'Down to the Keel. I make the stuff, I don\'t look at it.'], ['Are you going to the derby?', 'I\'m from Madder.'], ['I\'m from Madder.', 'Then you\'re going to the derby.'], 'Signed for the dose today: three hundred and forty-four. Most of them a ladder.'] },
  { tags: ['ochre-ringcounter'], lines: ['Drink it here. The barley\'s starch. Nobody\'s had real barley. It\'s a ritual grain.'] },
  { tags: ['ochre-guestdesk'], lines: ['You\'ll sign for things here. Keep the pencil.', 'Nobody minds if you don\'t ride. The night seat is nearly always free.'] },

  // ---- the Hollow (§10 41 to 43, 57)
  { tags: ['hollow', 'morning'], lines: [['Far bank\'s gold.', 'It\'s lamps-up. It\'s always gold at lamps-up.'], ['It\'s lamps-up. It\'s always gold at lamps-up.', 'Not like that.']] },
  { tags: ['hollow', 'midday', 'kids'], lines: [['The boats go yellow.', 'That\'s the Rinse.'], ['Can we keep one?', 'It\'s paper. It\'s already yours.']] },
  { tags: ['hollow', 'evening', 'elders'], lines: [['Our turn comes Thursday.', 'Then we\'ll miss the derby rematch.'], ['There\'s no rematch.', 'There\'s always a rematch.']] },
  { tags: ['hollow', 'night'], lines: [['The keepers\' hut is lit.', 'Somebody\'s pan is due.'], ['Somebody\'s pan is due.', 'Somebody\'s always due.']] },
  { tags: ['hollow'], lines: ['Half a g\'s patient. You can be two minutes late here and get what you\'d get one minute late in the Keel.', 'The channel goes to the lake. The lake does not mind a little yellow.', 'Ask before you walk on someone\'s red.'] },

  // ---- the landmarks (§6): heard as soon as a zone carries the place
  { tags: ['ochre-wetfloors'], lines: ['That\'s not mud. That\'s a door in Madder, a year from now.', 'Stir and wait. Waiting\'s the job.', 'You\'ll want a Hollow pan for it. Half a g\'s slower. Slower\'s what you want.'] },
  { tags: ['ochre-pans'], lines: ['Lamps-up\'s the best light for looking at a pan. After that it\'s just noon.', 'Whose birthday? Then stand here, love. Look up.', 'Every clock is a pan. If your clock has stopped, so has your patience. The pan has not.'] },
  { tags: ['ochre-chart', 'ochre-tenminutes'], lines: ['Pigment Row grinds for half the raft. This yard grinds for about twelve people a day. They are the twelve who asked.', 'Cone of vermilion: don\'t breathe on it. Not for your sake. For the cone\'s.', 'Paint dries slower up here. So does washing. So do we.'] },
  { tags: ['ochre-derby'], lines: ['Axis flies true. Spin sinks. Anti floats.', 'Scarves are fine. Hand lamps are fine. Throwing anything is spinball and only the nine may do it.', ['Never once wrong.', 'Planning a third.']] },
  { tags: ['ochre-signing', 'ochre-backcrew'], lines: ['Clip it or lose it. Nothing weighs anything out here, and that includes your lunch.', 'Point zero nine. Sign here.', 'The room is stopping. You are not moving. The drum is.'] },
  { tags: ['ochre-baths'], lines: ['Lids on cups. Tea climbs at half a g.', 'A tile a shift. Bring your book. Nobody lies about a shift. They lie about the colour.', ['Too bright.', 'It\'s right. I set it.']] },
];

