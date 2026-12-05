// The lessons: one before each day's world (keyed by the world's id). Adele learns it first, then plays it.
// Every fact comes from the Revision Guide. Pictures: the guide's own pictures (g-*), and the Georgia Time Machine's
// real photos and painted illustrations (h-*). Easy English for a 12-year-old who is not a native speaker.
import type { LearnCard, Lesson } from '../../content/types';

type Step = [show: string, why: string];
type Tap = [question: string, options: string[], answer: number, why: string];

/** The quick check's options in a fixed but mixed order (from the card id), so the right one is not always first. */
function mixed(id: string, options: string[], answer: number): { options: string[]; answer: number } {
  const seed = [...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const shift = seed % options.length;
  const out = options.map((_, i) => options[(i + shift) % options.length]);
  return { options: out, answer: out.indexOf(options[answer]) };
}

function card(id: string, emoji: string, title: string, intro: string, photo: string, steps: Step[], tap: Tap, remember: string): LearnCard {
  const { options, answer } = mixed(id, tap[1], tap[2]);
  return { id, emoji, title, intro, photo, steps: steps.map(([show, why]) => ({ show, why })), tap: { question: tap[0], options, answer, why: tap[3] }, remember };
}

const dmanisi: Lesson = {
  topic: 'dmanisi',
  title: 'The first humans at Dmanisi',
  blurb: 'Meet the oldest early humans found outside Africa.',
  cards: [
    card('h-d-place', '📍', 'Dmanisi', 'Our story starts about 1.8 million years ago.', 'h-dmanisi-site', [
      ['Dmanisi is in Kvemo Kartli, in Georgia.', 'You will find it on the map later.'],
      ['It is one of the most important sites in the world for the story of early humans.', 'Scientists from all over the world study it.'],
    ], ['Where is Dmanisi?', ['Kvemo Kartli', 'Colchis', 'Javakheti'], 0, 'Dmanisi is in Kvemo Kartli.'], 'Dmanisi = Kvemo Kartli.'),
    card('h-d-oldest', '🦴', 'The oldest outside Africa', 'Archaeologists dug up skulls and bones.', 'g-skull', [
      ['The skulls and bones are about 1.8 million years old.', 'That is very, very old.'],
      ['They are the oldest early humans found outside Africa.', 'So early humans left Africa and reached the Caucasus.'],
    ], ['Why is Dmanisi important for the whole world?', ['Oldest early humans outside Africa', 'First wine in the world', 'First Greek town'], 0,
      'They are the oldest early humans found outside Africa.'], 'About 1.8 million years old. Oldest early humans outside Africa.'),
    card('h-d-erectus', '🚶', 'Who were they?', 'Scientists gave these early humans a name. Look at the museum label.', 'g-skull-label', [
      ['Scientists call them Homo erectus.', 'Some use the name Homo georgicus.'],
      ['They had small brains.', 'Smaller than ours.'],
      ['They walked on two legs.', 'Like us.'],
    ], ['What do scientists call them?', ['Homo erectus', 'Argonauts', 'Eristavis'], 0, 'Homo erectus (some say Homo georgicus).'], 'Homo erectus: small brains, two legs.'),
    card('h-d-face', '🔍', 'Look closely', 'This is a real early human skull from Dmanisi, in a museum.', 'g-skull-face', [
      ['Look at the face: big eye holes, a strong brow, big teeth.', 'Look first, then read.'],
      ['It is about 1.8 million years old.', 'One of the oldest early humans outside Africa.'],
    ], ['How old is this skull?', ['About 1.8 million years', 'About 8,000 years', 'About 1,300 years'], 0,
      'About 1.8 million years old.'], 'Look first, then read.'),
    card('h-d-skulls', '💀', 'Five skulls', 'How many skulls? And which one is special?', 'h-art-five-skulls', [
      ['Five skulls were found.', 'Count them: one, two, three, four, five.'],
      ['Skull 5 is the most complete human skull of that age in the world.', 'Complete = nothing is missing.'],
    ], ['What is special about Skull 5?', ['The most complete of its age in the world', 'It is made of gold', 'It is the youngest'], 0,
      'Skull 5 is the most complete human skull of that age.'], 'Five skulls. Skull 5 = the most complete.'),
    card('h-d-care', '🤝', 'The old man with no teeth', 'One skull tells a kind story.', 'h-art-care', [
      ['One skull belonged to an old person who had lost almost all teeth.', 'Without teeth it is very hard to eat.'],
      ['But he lived for years.', 'How?'],
      ['This may show that others helped and cared for him.', '"May show": it is a good guess, from the evidence.'],
    ], ['What may this skull show?', ['Others helped and cared for him', 'He was a king', 'He made wine'], 0,
      'He lived for years without teeth, so others may have cared for him.'], 'No teeth, but lived for years → others cared for him.'),
    card('h-d-finds', '🪨', 'What else was found?', 'The people were not alone.', 'h-art-sabretooth', [
      ['Simple stone tools were found.', 'There was no metal yet.'],
      ['Bones of animals were found too, like sabre-toothed cats and giraffes.', 'Wild animals lived around them.'],
    ], ['Which animal bones were found at Dmanisi?', ['Sabre-toothed cats and giraffes', 'Sheep and goats on a farm', 'Horses and camels'], 0,
      'Sabre-toothed cats and giraffes.'], 'Stone tools + sabre-toothed cats + giraffes.'),
  ],
};

const farmers: Lesson = {
  topic: 'farmers',
  title: 'The first farmers: Shulaveri-Shomu',
  blurb: 'How people started farming, and the oldest wine in Georgia.',
  cards: [
    card('h-n-rev', '🌾', 'The Neolithic Revolution', 'A very big change in how people lived.', 'h-art-wheat', [
      ['People started farming.', 'They grew their own food.'],
      ['They started keeping animals.', 'This is called domestication.'],
      ['They started making pottery and living in one place.', 'A place where people live is a settlement.'],
    ], ['Which is a change of the Neolithic Revolution?', ['People started farming', 'People made bronze', 'People wrote books'], 0,
      'Farming, keeping animals, pottery, living in one place.'], 'Farming, animals, pottery, one place.'),
    card('h-n-shu', '🏠', 'Shulaveri-Shomu', 'The first farming villages in Georgia.', 'h-art-village', [
      ['The Shulaveri-Shomu culture was in Kvemo Kartli, about 6000 BC.', 'Much later than Dmanisi.'],
      ['People lived in round houses made of mud bricks.', 'Mud bricks: mud dried in the sun.'],
      ['They had stone and bone tools, and pottery.', 'No metal yet.'],
    ], ['What were their houses like?', ['Round, made of mud bricks', 'Cut into rock', 'Square stone castles'], 0,
      'Round houses made of mud bricks.'], 'Shulaveri-Shomu: Kvemo Kartli, 6000 BC, round mud-brick houses.'),
    card('h-n-wine', '🍇', 'The oldest wine in Georgia', 'What was inside the old jars? Look at the bunches of grapes on this jar.', 'g-jar-grapes', [
      ['Pottery jars with grape remains were found.', 'Remains = what is left after a long time.'],
      ['They show the earliest wine-making in Georgia.', 'About 8,000 years ago!'],
      ['Some jars are decorated with bunches of grapes.', 'Look at the picture: bunches near the top.'],
    ], ['What do the grape remains show?', ['The earliest wine-making in Georgia', 'Trade with Greece', 'A king\'s grave'], 0,
      'The earliest wine-making in Georgia, about 8,000 years ago.'], 'Grape remains in jars = the earliest wine-making in Georgia.'),
    card('h-n-pieces', '🧩', 'Pieces of jars', 'Archaeologists often find only pieces of old jars.', 'g-jar-pieces', [
      ['These are pieces of pottery jars.', 'Pottery = things made of clay.'],
      ['Grape remains were found in jars like these.', 'This is the evidence for the oldest wine-making in Georgia.'],
    ], ['What was found in the jars?', ['Grape remains', 'Gold coins', 'Bronze tools'], 0, 'Grape remains: evidence of wine-making.'],
      'Pottery jars + grape remains = the oldest wine-making.'),
    card('h-n-jar', '🏺', 'Artifact: the Shulaveri-Shomu jar', 'For every artifact ask: What is it? Where and when? What does it tell us?', 'g-jar', [
      ['What and when? A pottery jar, about 6000 BC.', 'Made by the first farmers.'],
      ['Remains of grape wine were found in jars.', 'That is the evidence.'],
      ['It shows farming and the oldest wine-making in Georgia.', 'This is what it tells us.'],
    ], ['What does the jar tell us?', ['Farming and the oldest wine-making', 'Rich leaders and burial rituals', 'Trade with Rome'], 0,
      'Farming and the oldest wine-making in Georgia.'], 'Jar: 6000 BC → farming and wine-making.'),
  ],
};

const bronze: Lesson = {
  topic: 'bronze',
  title: 'Settlements and the Bronze Age',
  blurb: 'Three famous places, bronze, and rich burial mounds.',
  cards: [
    card('h-b-places', '🏘️', 'Three places to know', 'Each place is built in its own way.', 'h-uplistsikhe', [
      ['Kvatskhelebi (Shida Kartli): an Early Bronze Age village, houses built close together.', 'A village.'],
      ['Abuli fortress (Javakheti): huge stones without mortar. This is a Cyclopean wall.', 'Mortar is the "glue" between stones.'],
      ['Uplistsikhe (near Gori): a town cut into rock.', 'Look at the picture: rooms in the rock.'],
    ], ['What is a Cyclopean wall?', ['Huge stones without mortar', 'A wall cut into rock', 'A wall of mud bricks'], 0,
      'Huge stones, no mortar: Abuli fortress.'], 'Kvatskhelebi = village. Abuli = Cyclopean wall. Uplistsikhe = town in rock.'),
    card('h-b-bronze', '⚒️', 'Bronze', 'A new, strong material.', 'h-art-furnace', [
      ['Bronze = copper + tin.', 'Two metals mixed together.'],
      ['Bronze tools and weapons were harder than stone ones.', 'So they were better.'],
      ['Metalworkers became important.', 'Making bronze was a special skill.'],
    ], ['Why were bronze tools better than stone tools?', ['They were harder', 'They were cheaper', 'They were made of gold'], 0,
      'Bronze tools were harder than stone ones.'], 'Copper + tin = bronze. Harder than stone.'),
    card('h-b-kurgan', '⛰️', 'Kurgans', 'Big hills with a secret inside.', 'h-art-kurgan', [
      ['Kurgans are big burial mounds.', 'A burial mound is a hill of earth over a grave.'],
      ['Rich kurgans in Trialeti had gold and silver objects.', 'Like the Trialeti gold cup.'],
      ['They show that society had rich leaders and believed in life after death.', 'Why else put treasure in a grave?'],
    ], ['What can kurgans tell us?', ['Rich leaders and belief in life after death', 'Everyone was equal', 'People lived in caves'], 0,
      'Rich leaders and belief in life after death.'], 'Kurgan = burial mound → rich leaders, life after death.'),
    card('h-b-time', '⏳', 'The timeline so far', 'Put our first three stops in order.', 'h-art-ages', [
      ['About 1.8 million years ago: early humans live at Dmanisi.', 'The oldest.'],
      ['About 6000 BC: Shulaveri-Shomu farming villages.', 'Next.'],
      ['About 3500–1500 BC: the Bronze Age.', 'Kvatskhelebi, bronze tools, Trialeti kurgans.'],
    ], ['Which came first?', ['Dmanisi', 'Shulaveri-Shomu', 'The Bronze Age'], 0, 'Dmanisi is the oldest: about 1.8 million years ago.'],
      'Dmanisi → Shulaveri-Shomu → Bronze Age.'),
    card('h-b-cup', '🏆', 'Artifact: the Trialeti gold cup', 'What is it? Where and when? What does it tell us?', 'g-cup', [
      ['Middle Bronze Age, found in a kurgan.', 'Where and when.'],
      ['Gold with coloured stones.', 'What it is made of.'],
      ['It shows rich leaders, skilled craftsmen and burial rituals.', 'What it tells us.'],
    ], ['What does the gold cup show?', ['Rich leaders, skilled craftsmen, burial rituals', 'Farming and wine', 'An alliance with Rome'], 0,
      'Rich leaders, skilled craftsmen and burial rituals.'], 'Gold cup: kurgan → rich leaders, craftsmen, rituals.'),
  ],
};

const colchis: Lesson = {
  topic: 'colchis',
  title: 'Colchis: land, myth and the Greeks',
  blurb: 'A rich kingdom by the sea, a famous myth, and Greek traders.',
  cards: [
    card('h-c-land', '🌊', 'The kingdom of Colchis', 'Now we go west, to the sea. This is the guide\'s map: green is Colchis.', 'g-map-colchis', [
      ['Colchis was a kingdom in western Georgia on the Black Sea coast.', 'West = left on the map.'],
      ['Its main river was the Phasis (Rioni).', 'Two names, one river.'],
      ['Colchis was rich in gold, iron, wood and linen.', 'Linen is cloth.'],
    ], ['What was the main river of Colchis?', ['The Phasis (Rioni)', 'The Mtkvari (Kura)', 'The Aragvi'], 0,
      'The Phasis, today the Rioni.'], 'Colchis: west, Black Sea, river Phasis (Rioni).'),
    card('h-c-coin', '🪙', 'Coins and gold', 'Colchis made its own money.', 'g-tetri', [
      ['Colchis made its own silver coins: the Colchian tetri.', 'Look: two sides of a coin.'],
      ['It shows a strong economy and trade.', 'Money is used for buying and selling.'],
      ['Only an organised state can make its own money.', 'Vani was an important town with rich gold jewellery.'],
    ], ['What does the tetri tell us?', ['A strong economy and trade', 'Colchis was ruled by Rome', 'The fleece was real'], 0,
      'Only an organised state can make its own money.'], 'Tetri = silver coin → strong economy, organised state.'),
    card('h-c-myth', '🐏', 'The Golden Fleece myth', 'A famous Greek story about Colchis.', 'h-art-argo', [
      ['Jason and the Argonauts sailed on the ship Argo to Colchis.', 'A myth is an old story, not proven.'],
      ['King Aeetes kept the fleece.', 'A fleece is the wool coat of a sheep.'],
      ['His daughter Medea helped Jason.', 'Jason, Aeetes, Medea: learn the three names.'],
    ], ['Who helped Jason?', ['Medea', 'Aeetes', 'Pompey'], 0, 'Medea, the daughter of King Aeetes.'], 'Jason (Argo), Aeetes (king), Medea (his daughter).'),
    card('h-c-greeks', '⛵', 'The Greek colonies', 'Greek traders arrived by sea.', 'h-art-greek-ships', [
      ['In the 6th century BC Greeks, mostly from Miletus, built colonies.', 'A colony is a town built by settlers.'],
      ['Phasis (near Poti), Dioscurias (Sukhumi), Gyenos (Ochamchire).', 'Three towns on the coast.'],
    ], ['Where did most Greek settlers come from?', ['Miletus', 'Rome', 'Persia'], 0, 'Mostly from Miletus.'], 'Phasis–Poti, Dioscurias–Sukhumi, Gyenos–Ochamchire.'),
    card('h-c-trade', '🔁', 'Sold and bought', 'What did Colchis give, and what did it get?', 'g-amphora', [
      ['Colchis SOLD wood, linen, honey and wax.', 'Things from its own land.'],
      ['Colchis BOUGHT wine, olive oil (in amphorae), pottery and jewellery.', 'An amphora is a clay jar for wine or olive oil.'],
      ['Greek amphorae were brought by Greek traders.', 'They prove trade between Greeks and Colchians.'],
    ], ['What did Colchis sell?', ['Wood, linen, honey, wax', 'Wine and olive oil', 'Pottery and jewellery'], 0,
      'Colchis sold wood, linen, honey and wax.'], 'Sold: wood, linen, honey, wax. Bought: wine, oil, pottery, jewellery.'),
    card('h-c-steps', '🔎', 'How to answer source questions', 'Today you meet your first written source. Use four steps.', 'h-art-inscription', [
      ['Content: what does the source say? Use words from it.', 'Quote it.'],
      ['Origin: who made it, and when? From the time (primary) or written later (secondary)?', 'Look at the label above the source.'],
      ['Reliability: was the author there? Did he hear stories? Could he be one-sided?', 'Can we trust it?'],
      ['Open questions: give your answer, then prove it with 2 pieces of evidence.', 'A fact, an artifact or a source.'],
    ], ['Which step asks "Who made it, and when?"', ['Origin', 'Content', 'Reliability'], 0, 'Origin: who made it, and when.'],
      'Content, Origin, Reliability, Open question.'),
    card('h-c-strabo', '📜', 'Source B: Strabo', 'A Greek geographer explains the myth.', 'h-art-fleece-river', [
      ['Strabo, "Geography", about AD 20.', 'Origin: who and when.'],
      ['In the land of the Svans, mountain streams carry down gold.', 'Content: what he says.'],
      ['People caught the gold with troughs full of holes and fleecy sheepskins.', 'A sheepskin full of gold = a golden fleece!'],
      ['He writes "it is said" and "they say".', 'Reliability: he heard stories.'],
    ], ['How does Strabo explain the Golden Fleece?', ['Sheepskins caught gold from streams', 'A real flying ram', 'Greeks painted a fleece'], 0,
      'Sheepskins caught river gold: a golden fleece.'], 'Strabo: gold in streams + sheepskins = golden fleece.'),
  ],
};

const persia: Lesson = {
  topic: 'persia',
  title: 'Colchis and the Persian Empire',
  blurb: 'The biggest power of the time, gifts, soldiers, and a big question.',
  cards: [
    card('h-p-empire', '👑', 'The Persian Empire', 'A giant empire. On the guide\'s map it is in the south.', 'g-map-persia', [
      ['The Achaemenid Persian Empire was the biggest power of the time.', 'Remember the name: Achaemenid.'],
    ], ['What was the biggest power of the time?', ['The Achaemenid Persian Empire', 'Colchis', 'Kartli'], 0,
      'The Achaemenid Persian Empire.'], 'Achaemenid Persia = the biggest power.'),
    card('h-p-gifts', '🎁', 'Source A: Herodotus', 'A Greek historian writes about Colchis.', 'h-art-gift', [
      ['Herodotus, Greek historian, "Histories", about 430 BC.', 'Origin.'],
      ['The Colchians did not pay a fixed tax. They brought gifts which they set themselves.', 'They chose the gifts.'],
      ['Every four years they sent 100 boys and 100 girls.', 'A big gift, again and again.'],
      ['Beyond the Caucasus, people did not obey the Persians.', 'Learn these words from Source A.'],
    ], ['How often did the Colchians send gifts?', ['Every four years', 'Every year', 'Only once'], 0,
      'Source A: every four years.'], 'Every four years: 100 boys and 100 girls. No fixed tax.'),
    card('h-p-army', '🛡️', 'Soldiers and treasure', 'More evidence about Colchis and Persia.', 'h-art-soldier', [
      ['Colchian soldiers marched in the army of King Xerxes against Greece (480 BC).', 'Xerxes was a Persian king.'],
      ['Persian-style gold and silver objects were found at Vani and Sairkhe.', 'Persian style = made like in Persia.'],
    ], ['In whose army did Colchians march?', ['King Xerxes', 'Pompey', 'Pharnavaz'], 0, 'King Xerxes of Persia, 480 BC.'], 'Xerxes 480 BC. Persian-style gold at Vani and Sairkhe.'),
    card('h-p-time', '⏳', 'Dates to learn', 'Two dates from today.', 'g-map-persia', [
      ['6th century BC: Greek colonies on the Black Sea coast of Colchis.', 'You met them yesterday.'],
      ['5th century BC: Colchis sends gifts to Persia; Colchians in Xerxes\' army (480 BC).', 'Today.'],
    ], ['When did Colchians march in Xerxes\' army?', ['480 BC', '65 BC', 'AD 75'], 0, '480 BC, in the 5th century BC.'], '6th century BC Greeks → 480 BC Xerxes.'),
    card('h-p-question', '❓', 'The big question', 'Historians do not agree, so we look at evidence.', 'h-phiale', [
      ['Was Colchis ruled by Persia?', 'Evidence: gifts every four years; soldiers in Xerxes\' army.'],
      ['Or a free neighbour that showed respect?', 'Evidence: no fixed tax; they set the gifts themselves.'],
      ['In the test, give evidence for each side.', 'That is how a historian thinks.'],
    ], ['"No fixed tax" is evidence for…', ['A free neighbour', 'Ruled by Persia', 'Ruled by Rome'], 0,
      'Ruled people paid a fixed tax. Colchis chose its gifts.'], 'Ruled? Or a free neighbour? Give evidence for each side.'),
  ],
};

const kartli: Lesson = {
  topic: 'kartli',
  title: 'Pharnavaz and the Kingdom of Kartli',
  blurb: 'The first king of Kartli, and why we must check his story.',
  cards: [
    card('h-k-king', '👑', 'The first king', 'Now we go east, to Kartli (Iberia). Find Mtskheta on the guide\'s map.', 'g-map-iberia', [
      ['Pharnavaz was the first king of Kartli (Iberia), in eastern Georgia, around 300 BC.', 'Kartli and Iberia are two names for one kingdom.'],
      ['He made Mtskheta his capital.', 'A capital is the main city.'],
      ['He put up the idol Armazi.', 'An idol is a statue of a god.'],
    ], ['Which city was his capital?', ['Mtskheta', 'Vani', 'Phasis'], 0, 'Mtskheta.'], 'Pharnavaz: first king, 300 BC, capital Mtskheta, idol Armazi.'),
    card('h-k-azon', '⚔️', 'Azon and the eristavis', 'How he won and how he ruled.', 'h-art-allies', [
      ['He defeated Azon.', 'Azon was his enemy.'],
      ['He divided the country into regions ruled by eristavis.', 'An eristavi ruled one region for the king.'],
      ['Leonti Mroveli says he also created the Georgian script.', 'Script = the letters for writing.'],
    ], ['Who ruled the regions?', ['Eristavis', 'Argonauts', 'Romans'], 0, 'Eristavis ruled the regions.'], 'Defeated Azon. Regions → eristavis.'),
    card('h-k-mroveli', '📖', 'Can we trust the story?', 'Who wrote it, and when?', 'h-art-chronicle', [
      ['His story comes from Leonti Mroveli, "The Life of the Kings", 11th century.', 'A chronicle: a history book.'],
      ['It was written about 1,300 years later.', 'Long, long after Pharnavaz.'],
      ['So it is partly a legend and we must check it carefully.', 'This is reliability.'],
    ], ['Why be careful with the story?', ['Written about 1,300 years later', 'Written by Pharnavaz himself', 'Carved on a Roman stone'], 0,
      'Written 1,300 years later, so partly a legend.'], '11th century, 1,300 years later → partly legend, check it.'),
  ],
};

const rome: Lesson = {
  topic: 'rome',
  title: 'Rome: why the Caucasus mattered',
  blurb: 'Pompey, the Stele of Vespasian, and why Rome wanted Kartli as a friend.',
  cards: [
    card('h-r-pompey', '🦅', 'Rome arrives', 'A huge empire comes to Kartli.', 'h-art-rome', [
      ['Rome\'s big rival in the east was Parthia.', 'Rival = enemy who competes with you.'],
      ['In 65 BC the Roman general Pompey marched into Kartli.', 'Learn the date: 65 BC.'],
      ['He defeated King Artag.', 'Artag was the king of Kartli.'],
    ], ['What happened in 65 BC?', ['Pompey marched into Kartli', 'Pharnavaz became king', 'The Stele was made'], 0,
      'In 65 BC Pompey marched into Kartli and defeated King Artag.'], '65 BC: Pompey defeats King Artag.'),
    card('h-r-stele', '🪨', 'Artifact: the Stele of Vespasian', 'What is it? Where and when? What does it tell us?', 'g-stele', [
      ['A stone with a Greek inscription, AD 75.', 'An inscription is writing carved in stone.'],
      ['Found near Mtskheta.', 'Where.'],
      ['It proves the alliance between Kartli and Rome.', 'Kartli became a friend and ally of Rome.'],
    ], ['What does the Stele prove?', ['The alliance between Kartli and Rome', 'Trade with the Greeks', 'Farming'], 0,
      'The alliance between Kartli and Rome.'], 'Stele: AD 75, near Mtskheta → Kartli and Rome were allies.'),
    card('h-r-source', '📜', 'Source C: the words on the stone', 'Read it like a historian. These Greek letters are the inscription.', 'g-stele-text', [
      ['Emperor Vespasian, with Titus and Domitian, strengthened these walls…', 'Content: Rome made the walls stronger.'],
      ['…for Mithridates, king of the Iberians, son of King Pharasmanes…', 'The king of Kartli (Iberia).'],
      ['…"friend of Caesar and friend of the Romans".', 'This tells us Kartli and Rome were allies.'],
      ['It was made in AD 75, at the time.', 'From the time = a primary source.'],
    ], ['Source C is from the time. So it is…', ['A primary source', 'A secondary source', 'A myth'], 0,
      'From the time = primary.'], '"Friend of Caesar and friend of the Romans" = allies.'),
    card('h-r-map', '🗺️', 'Kartli on the map', 'Find Mtskheta on the guide\'s map. The stele was found near it.', 'g-map-iberia', [
      ['Mtskheta is in Iberia (Kartli), in the east.', 'Yellow on the guide\'s map.'],
      ['The Stele of Vespasian was found near Mtskheta.', 'It proves Kartli and Rome were allies.'],
    ], ['Where was the Stele of Vespasian found?', ['Near Mtskheta', 'In Vani', 'In Rome'], 0, 'Near Mtskheta.'], 'Stele → near Mtskheta → Kartli and Rome allies.'),
    card('h-r-why', '🏔️', 'Why did Rome care?', 'Four reasons to learn.', 'h-darial', [
      ['Mountain passes like Darial, to stop attacks from the north.', 'A pass is a way through mountains.'],
      ['Kartli as a buffer state between Rome and Parthia.', 'A buffer state sits between two rivals.'],
      ['Trade routes and natural riches.', 'Roads for goods, and useful things from the land.'],
    ], ['Why did Rome want the Darial Pass?', ['To stop attacks from the north', 'To find the Golden Fleece', 'To make wine'], 0,
      'Darial: to stop attacks from the north.'], 'Passes (Darial), buffer state, trade routes, natural riches.'),
  ],
};

const quest: Lesson = {
  topic: 'quest',
  title: 'The map, the timeline and source questions',
  blurb: 'Everything for Part A (map) and how to answer source questions.',
  cards: [
    card('h-q-map', '🗺️', 'The map to know', 'Look at the guide\'s map. Find each thing.', 'g-map-states', [
      ['The Black Sea (west), the Caspian Sea (east), the Greater Caucasus (north).', 'Seas and mountains.'],
      ['Colchis (west) and Kartli/Iberia (east).', 'Green = Colchis. Yellow = Iberia.'],
      ['The Rioni (Phasis) and the Mtkvari (Kura) rivers.', 'Two rivers, each with two names.'],
    ], ['Where was Kartli (Iberia)?', ['In the east', 'In the west', 'On the Black Sea coast'], 0, 'Kartli (Iberia) was in the east.'],
      'West: Black Sea, Colchis, Rioni. East: Kartli, Mtkvari, Caspian.'),
    card('h-q-places', '📍', 'Seven places', 'Find them on the map.', 'g-map-states', [
      ['West, in Colchis: Phasis, Dioscurias, Vani.', 'Phasis and Dioscurias are on the coast.'],
      ['East: Mtskheta, Dmanisi, Shulaveri.', 'Mtskheta was the capital of Kartli.'],
      ['North, in the mountains: the Darial Pass.', 'A way through the Greater Caucasus.'],
    ], ['Which place is on the Black Sea coast?', ['Phasis', 'Mtskheta', 'Shulaveri'], 0, 'Phasis is on the coast, near Poti.'],
      'Coast: Phasis, Dioscurias. Colchis: Vani. East: Mtskheta, Dmanisi, Shulaveri. North: Darial.'),
    card('h-q-time', '⏳', 'The timeline', 'Learn the order. The test asks for it.', 'h-art-ages', [
      ['1.8 million years ago: Dmanisi. 6000 BC: Shulaveri-Shomu.', 'The oldest two.'],
      ['3500–1500 BC: Bronze Age. 6th century BC: Greek colonies.', 'Next.'],
      ['5th century BC: gifts to Persia, Xerxes (480 BC). About 300 BC: Pharnavaz.', 'Then.'],
      ['65 BC: Pompey. AD 75: Stele of Vespasian.', 'The newest two.'],
    ], ['Which came first?', ['Pharnavaz becomes king', 'Pompey marches into Kartli', 'Stele of Vespasian'], 0,
      'About 300 BC is before 65 BC and AD 75.'], 'Dmanisi → farmers → bronze → Greeks → Persia → Pharnavaz → Pompey → Stele.'),
    card('h-q-steps', '🔎', 'How to answer source questions', 'Four steps for every source.', 'h-art-inscription', [
      ['Content: what does the source say? Use words from it.', 'Quote it.'],
      ['Origin: who made it, and when? From the time (primary) or written later (secondary)?', 'Look at the label above the source.'],
      ['Reliability: was the author there? Did he hear stories? Could he be one-sided?', 'Strabo says "it is said".'],
      ['Open questions: give your answer, then prove it with 2 pieces of evidence.', 'A fact, an artifact or a source.'],
    ], ['Which step asks "Was the author there?"', ['Reliability', 'Content', 'Origin'], 0, 'Reliability.'],
      'Content, Origin, Reliability, Open question (+2 evidence).'),
  ],
};

export const lessons: Lesson[] = [dmanisi, farmers, bronze, colchis, persia, kartli, rome, quest];
