// The questions for the History of Georgia test (Tue 15 Dec 2026). Every fact comes from the teacher's
// Revision Guide (Grade7_Revision_Guide.docx, 6 pages) and nothing else (Jenia, 5 Dec: "only this material").
// Written in easy English for a 12-year-old who is not a native speaker; the guide's names and key words stay.
import { idea, short } from '../../content/build';
import type { ChoiceItem, Item, MatchItem, OrderItem, PairItem, ShortItem, Topic } from '../../content/types';

/** Multiple choice: the right answer, then each wrong answer with the reason it is wrong. */
function q(concept: string, id: string, prompt: string, correct: string, wrong: [string, string][], explain: string): ChoiceItem {
  return { id, concept, type: 'choice', prompt, options: [correct, ...wrong.map((w) => w[0])], answer: 0, explain, whyNot: Object.fromEntries(wrong) };
}

/** This or that: two buttons. `whyOther` says why the other one is wrong. */
function tf(concept: string, id: string, prompt: string, options: [string, string], correct: string, whyOther: string, explain: string): PairItem {
  const answer = options.indexOf(correct) as 0 | 1;
  if (answer < 0) throw new Error(`${id}: "${correct}" is not an option`);
  return { id, concept, type: 'pair', prompt, options, answer, explain, whyNot: { [options[1 - answer]]: whyOther } };
}

function m(concept: string, id: string, prompt: string, pairs: [string, string][], explain: string): MatchItem {
  return { id, concept, type: 'match', prompt, pairs: pairs.map(([left, right]) => ({ left, right })), explain };
}

function o(concept: string, id: string, prompt: string, steps: string[], explain: string): OrderItem {
  return { id, concept, type: 'order', prompt, steps, explain };
}

const TF: [string, string] = ['True', 'False'];

// ---------- 1. The first humans at Dmanisi ----------
const D: Item[] = [
  q('d-where', 'd-where-1', 'Where is Dmanisi?', 'In Kvemo Kartli, Georgia',
    [['In Colchis, on the Black Sea', 'Colchis is in western Georgia. Dmanisi is in Kvemo Kartli.'],
      ['In Africa', 'Dmanisi is in Georgia. The people there came from Africa long before.'],
      ['Near Gori, in Shida Kartli', 'Uplistsikhe is near Gori. Dmanisi is in Kvemo Kartli.']],
    'Dmanisi is in Kvemo Kartli. It is one of the most important sites in the world for the story of early humans.'),
  tf('d-where', 'd-where-2', 'Dmanisi is one of the most important sites in the world for the story of early humans.', TF, 'True',
    'It is not false. The guide calls it one of the most important sites in the world.',
    'True. The oldest early humans found outside Africa were found at Dmanisi.'),

  q('d-oldest', 'd-oldest-1', 'How old are the skulls and bones found at Dmanisi?', 'About 1.8 million years old',
    [['About 8,000 years old', 'That is the age of the Shulaveri-Shomu wine jars.'],
      ['About 1,300 years old', 'That is far too young. Dmanisi is much, much older.'],
      ['About 300 years old', 'That is far too young. Dmanisi is about 1.8 million years old.']],
    'Archaeologists found skulls and bones about 1.8 million years old.'),
  q('d-oldest', 'd-oldest-2', 'Why is Dmanisi important for the history of the whole world?', 'The oldest early humans outside Africa were found there',
    [['The first kings of Georgia lived there', 'The first king of Kartli was Pharnavaz, about 300 BC. Dmanisi is much older.'],
      ['The earliest wine was made there', 'The earliest wine-making in Georgia was at Shulaveri-Shomu.'],
      ['The Greeks built a colony there', 'Greek colonies were on the Black Sea coast, like Phasis.']],
    'They are the oldest early humans found outside Africa. They show that early humans left Africa and reached the Caucasus.'),

  q('d-erectus', 'd-erectus-1', 'What do scientists call the early humans of Dmanisi?', 'Homo erectus',
    [['Argonauts', 'The Argonauts were heroes of the Golden Fleece myth.'],
      ['Eristavis', 'Eristavis ruled regions for King Pharnavaz.'],
      ['Colchians', 'The Colchians lived in the kingdom of Colchis, much later.']],
    'Scientists call them Homo erectus. Some use the name Homo georgicus.'),
  tf('d-erectus', 'd-erectus-2', 'The early humans of Dmanisi had…', ['Small brains and walked on two legs', 'Big brains and walked on four legs'], 'Small brains and walked on two legs',
    'They walked on two legs, and their brains were small.',
    'They had small brains and walked on two legs.'),

  q('d-skull5', 'd-skull5-1', 'How many skulls were found at Dmanisi?', 'Five',
    [['One', 'More than one was found. One of them is called Skull 5.'],
      ['Two', 'There were more. One of them is called Skull 5.'],
      ['Fifty', 'There were five skulls.']],
    'Five skulls were found at Dmanisi.'),
  q('d-skull5', 'd-skull5-2', 'What is special about Skull 5?', 'It is the most complete human skull of that age in the world',
    [['It is made of gold', 'It is a real skull, made of bone. The Trialeti cup is gold.'],
      ['It is the youngest skull in Georgia', 'It is about 1.8 million years old, so it is very old.'],
      ['It belonged to King Pharnavaz', 'Pharnavaz lived about 300 BC. Skull 5 is about 1.8 million years old.']],
    'Skull 5 is the most complete human skull of that age in the world.'),

  q('d-care', 'd-care-1', 'One skull belonged to an old person who had lost almost all teeth, but lived for years. What may this show?', 'Others helped and cared for him',
    [['He was a king', 'Nothing in the skull shows a king.'],
      ['He made wine', 'Wine-making came much later, at Shulaveri-Shomu.'],
      ['He came from Rome', 'Rome came much later. This person lived about 1.8 million years ago.']],
    'He lived for years without teeth. This may show that others helped and cared for him.'),
  tf('d-care', 'd-care-2', 'The old person with almost no teeth died very soon after losing them.', TF, 'False',
    'It is not true. He lived for years after losing his teeth.',
    'False. He lived for years. So others may have helped and cared for him.'),

  q('d-finds', 'd-finds-1', 'What else was found at Dmanisi, next to the skulls?', 'Simple stone tools and bones of animals',
    [['Bronze swords', 'Bronze came much later, in the Bronze Age.'],
      ['Silver coins', 'Silver coins were made in Colchis, much later.'],
      ['Clay wine jars', 'Wine jars belong to Shulaveri-Shomu, about 6000 BC.']],
    'Simple stone tools and bones of animals were found too.'),
  q('d-finds', 'd-finds-2', 'Which animals\' bones were found at Dmanisi?', 'Sabre-toothed cats and giraffes',
    [['Horses and camels', 'The guide names sabre-toothed cats and giraffes.'],
      ['Sheep and goats on a farm', 'Farming came much later, in the Neolithic.'],
      ['Elephants and lions', 'The guide names sabre-toothed cats and giraffes.']],
    'Bones of animals like sabre-toothed cats and giraffes were found.'),

  q('a-skull', 'a-skull-1', 'The Dmanisi skull: what does it tell us about people\'s lives?', 'Early humans left Africa and reached the Caucasus',
    [['People were already farming', 'Farming started much later, about 6000 BC.'],
      ['People lived in round mud-brick houses', 'That is Shulaveri-Shomu, much later.'],
      ['People made bronze tools', 'Bronze came much later.']],
    'The Dmanisi skull shows that early humans left Africa and reached the Caucasus.'),
  tf('a-skull', 'a-skull-2', 'The Dmanisi skull is about…', ['1.8 million years old', '6,000 years old'], '1.8 million years old',
    'Much older: about 1.8 million years. 6000 BC is the time of Shulaveri-Shomu.',
    'About 1.8 million years old: the oldest early humans outside Africa.'),
];

// ---------- 2. The Neolithic Revolution: Shulaveri-Shomu ----------
const N: Item[] = [
  q('n-revolution', 'n-rev-1', 'What was the Neolithic Revolution?', 'People started farming, keeping animals, making pottery and living in one place',
    [['People started making bronze', 'That came later, in the Bronze Age.'],
      ['People started writing books', 'The guide does not say this. Farming is the big change.'],
      ['People left Africa', 'That happened much earlier, about 1.8 million years ago.']],
    'In the Neolithic Revolution people started farming, keeping animals, making pottery and living in one place.'),
  m('n-revolution', 'n-rev-2', 'Match each change to what it means.', [
    ['Farming', 'Growing food in fields'],
    ['Keeping animals', 'Domestication'],
    ['Making pottery', 'Clay pots and jars'],
    ['Living in one place', 'A settlement'],
  ], 'Four changes: farming, keeping animals, pottery, and living in one place.'),

  q('n-shulaveri', 'n-shu-1', 'Where and when was the Shulaveri-Shomu culture?', 'Kvemo Kartli, about 6000 BC',
    [['Colchis, about 300 BC', 'That is the time of Pharnavaz. Shulaveri-Shomu is much older.'],
      ['Kvemo Kartli, about 1.8 million years ago', 'That is Dmanisi. Shulaveri-Shomu is about 6000 BC.'],
      ['Rome, 65 BC', 'Rome came much later. Shulaveri-Shomu is in Georgia.']],
    'The Shulaveri-Shomu culture was in Kvemo Kartli, about 6000 BC.'),
  q('n-shulaveri', 'n-shu-2', 'What were Shulaveri-Shomu houses like?', 'Round houses made of mud bricks',
    [['Houses cut into rock', 'That is Uplistsikhe, a town cut into rock.'],
      ['Square stone castles', 'They built round houses of mud bricks.'],
      ['Houses of huge stones without mortar', 'That is the Cyclopean wall of Abuli fortress.']],
    'They lived in round houses made of mud bricks. They had stone and bone tools, and pottery.'),

  q('n-wine', 'n-wine-1', 'What did archaeologists find in Shulaveri-Shomu pottery jars?', 'Grape remains',
    [['Gold dust', 'Gold was caught in mountain streams, in the land of the Svans.'],
      ['Olive oil from Greece', 'Greek traders brought olive oil much later.'],
      ['Bronze tools', 'Bronze came later, in the Bronze Age.']],
    'Pottery jars with grape remains show the earliest wine-making in Georgia.'),
  q('n-wine', 'n-wine-2', 'How long ago did wine-making start in Georgia?', 'About 8,000 years ago',
    [['About 800 years ago', 'Much longer ago: about 8,000 years.'],
      ['About 1.8 million years ago', 'That is Dmanisi. Wine came about 8,000 years ago.'],
      ['About 80 years ago', 'Much longer ago: about 8,000 years.']],
    'The earliest wine-making in Georgia was about 8,000 years ago.'),
  tf('n-wine', 'n-wine-3', 'Some Shulaveri-Shomu jars are decorated with bunches of grapes.', TF, 'True',
    'It is not false. The guide says some jars have bunches of grapes on them.',
    'True. Some jars are decorated with bunches of grapes.'),

  q('a-jar', 'a-jar-1', 'The Shulaveri-Shomu jar: what does it show?', 'Farming and the oldest wine-making in Georgia',
    [['Trade with the Greeks', 'Greek amphorae show that, much later.'],
      ['Rich leaders and burial rituals', 'That is the Trialeti gold cup.'],
      ['An alliance with Rome', 'That is the Stele of Vespasian.']],
    'Remains of grape wine were found in jars. They show farming and the oldest wine-making in Georgia.'),
  tf('a-jar', 'a-jar-2', 'The Shulaveri-Shomu jar is from about…', ['6000 BC', 'AD 75'], '6000 BC',
    'AD 75 is the Stele of Vespasian.',
    'The jar is from about 6000 BC.'),
];

// ---------- 3. Settlements and the Bronze Age ----------
const B: Item[] = [
  q('b-kvatskhelebi', 'b-kva-1', 'What was Kvatskhelebi?', 'An Early Bronze Age village with houses built close together',
    [['A town cut into rock', 'That is Uplistsikhe.'],
      ['A fortress with a Cyclopean wall', 'That is Abuli fortress.'],
      ['A Greek colony', 'Greek colonies were on the Black Sea coast.']],
    'Kvatskhelebi (Shida Kartli) was an Early Bronze Age village with houses built close together.'),
  m('b-kvatskhelebi', 'b-kva-2', 'Match each place to where it is.', [
    ['Kvatskhelebi', 'Shida Kartli'],
    ['Abuli fortress', 'Javakheti'],
    ['Uplistsikhe', 'Near Gori'],
  ], 'Kvatskhelebi is in Shida Kartli, Abuli in Javakheti, and Uplistsikhe near Gori.'),

  q('b-abuli', 'b-abuli-1', 'What is a Cyclopean wall?', 'A wall built with huge stones without mortar',
    [['A wall cut into rock', 'Uplistsikhe is cut into rock. A Cyclopean wall is built of huge stones.'],
      ['A wall of mud bricks', 'Mud bricks were used at Shulaveri-Shomu.'],
      ['A wall made by the Romans', 'Abuli fortress is Georgian, from long before Rome.']],
    'Abuli fortress (Javakheti) was built with huge stones without mortar: a Cyclopean wall.'),
  tf('b-abuli', 'b-abuli-2', 'Abuli fortress was built with…', ['Huge stones without mortar', 'Small bricks with mortar'], 'Huge stones without mortar',
    'It was built of huge stones, with no mortar holding them.',
    'Abuli fortress: huge stones without mortar. This is called a Cyclopean wall.'),

  q('b-uplistsikhe', 'b-upl-1', 'What is Uplistsikhe?', 'A town cut into rock, near Gori',
    [['A burial mound in Trialeti', 'Kurgans are burial mounds. Uplistsikhe is a town.'],
      ['A village of round mud-brick houses', 'That is Shulaveri-Shomu.'],
      ['A Greek trading town', 'The Greek towns were on the Black Sea coast.']],
    'Uplistsikhe (near Gori) is a town cut into rock.'),
  tf('b-uplistsikhe', 'b-upl-2', 'Uplistsikhe is near…', ['Gori', 'Poti'], 'Gori',
    'Poti is near Phasis, on the coast. Uplistsikhe is near Gori.',
    'Uplistsikhe is near Gori. It is a town cut into rock.'),

  q('b-bronze', 'b-bronze-1', 'What is bronze made of?', 'Copper and tin',
    [['Gold and silver', 'Gold and silver were used for rich objects. Bronze is copper + tin.'],
      ['Iron and stone', 'Bronze = copper + tin.'],
      ['Clay and mud', 'Clay is for pottery. Bronze = copper + tin.']],
    'Bronze = copper + tin.'),
  q('b-bronze', 'b-bronze-2', 'Why were bronze tools better than stone tools?', 'They were harder than stone ones',
    [['They were cheaper than stone', 'The guide says why they were better: they were harder.'],
      ['They were made of gold', 'Bronze is copper + tin, not gold.'],
      ['They were lighter than wood', 'The guide says they were harder than stone ones.']],
    'Bronze tools and weapons were harder than stone ones. Metalworkers became important.'),
  tf('b-bronze', 'b-bronze-3', 'In the Bronze Age, metalworkers became…', ['Important', 'Unimportant'], 'Important',
    'They were not unimportant. Making bronze was a special skill.',
    'Metalworkers became important.'),

  q('b-kurgans', 'b-kurgan-1', 'What is a kurgan?', 'A big burial mound',
    [['A Greek clay jar', 'That is an amphora.'],
      ['A silver coin', 'The Colchian silver coin is the tetri.'],
      ['A king\'s palace', 'A kurgan is a big burial mound.']],
    'Kurgans are big burial mounds.'),
  q('b-kurgans', 'b-kurgan-2', 'What do the rich kurgans of Trialeti show?', 'Society had rich leaders and believed in life after death',
    [['Everyone was equally rich', 'Rich kurgans show some people were rich leaders.'],
      ['People did not care about the dead', 'Rich graves show they believed in life after death.'],
      ['The Romans ruled Trialeti', 'Rome came much later.']],
    'Rich kurgans show that society had rich leaders and believed in life after death.'),

  q('a-cup', 'a-cup-1', 'The Trialeti gold cup: what does it show?', 'Rich leaders, skilled craftsmen and burial rituals',
    [['Farming and wine-making', 'That is the Shulaveri-Shomu jar.'],
      ['Trade with the Greeks', 'That is the Greek amphora.'],
      ['That early humans left Africa', 'That is the Dmanisi skull.']],
    'The gold cup shows rich leaders, skilled craftsmen and burial rituals.'),
  q('a-cup', 'a-cup-2', 'Where was the Trialeti gold cup found?', 'In a kurgan (burial mound)',
    [['In a Greek ship', 'It was found in a kurgan, a burial mound.'],
      ['Near Mtskheta', 'The Stele of Vespasian was found near Mtskheta.'],
      ['In a Roman fort', 'It was found in a kurgan, a burial mound.']],
    'It is from the Middle Bronze Age, found in a kurgan. It is gold with coloured stones.'),
];

// ---------- 4. Colchis: land, myth and the Greeks ----------
const C: Item[] = [
  q('c-kingdom', 'c-king-1', 'Where was Colchis?', 'In western Georgia, on the Black Sea coast',
    [['In eastern Georgia', 'Eastern Georgia was Kartli (Iberia).'],
      ['In Persia', 'Persia was a big empire to the south and east.'],
      ['On the Caspian Sea', 'Colchis was on the Black Sea, in the west.']],
    'Colchis was a kingdom in western Georgia on the Black Sea coast.'),
  q('c-kingdom', 'c-king-2', 'What was the main river of Colchis?', 'The Phasis (Rioni)',
    [['The Mtkvari (Kura)', 'The Mtkvari flows through eastern Georgia.'],
      ['The Tiber', 'The Tiber is not in the guide. The river of Colchis is the Phasis.'],
      ['The Aragvi', 'The main river of Colchis is the Phasis (Rioni).']],
    'The main river of Colchis was the Phasis. Today it is called the Rioni.'),

  q('c-riches', 'c-rich-1', 'What was Colchis rich in?', 'Gold, iron, wood and linen',
    [['Olive oil and wine from Greece', 'Colchis bought wine and olive oil from the Greeks.'],
      ['Elephants and spices', 'The guide says gold, iron, wood and linen.'],
      ['Bronze coins from Rome', 'Colchis made its own silver coins.']],
    'Colchis was rich in gold, iron, wood and linen.'),
  q('c-riches', 'c-rich-2', 'Which town of Colchis is famous for rich gold jewellery?', 'Vani',
    [['Mtskheta', 'Mtskheta was the capital of Kartli.'],
      ['Dmanisi', 'Dmanisi is where the early humans were found.'],
      ['Uplistsikhe', 'Uplistsikhe is a town cut into rock, near Gori.']],
    'Vani was an important town with rich gold jewellery.'),

  q('c-fleece', 'c-fleece-1', 'In the myth, who sailed on the ship Argo to Colchis?', 'Jason and the Argonauts',
    [['Pompey and the Romans', 'Pompey marched into Kartli in 65 BC. He is history, not the myth.'],
      ['Pharnavaz and his army', 'Pharnavaz was the first king of Kartli.'],
      ['Xerxes and the Persians', 'Xerxes was a Persian king.']],
    'Jason and the Argonauts sailed on the ship Argo to Colchis.'),
  m('c-fleece', 'c-fleece-2', 'Match the people of the Golden Fleece myth.', [
    ['Jason', 'Sailed on the Argo'],
    ['Aeetes', 'King who kept the fleece'],
    ['Medea', 'His daughter who helped Jason'],
  ], 'Jason sailed on the Argo. King Aeetes kept the fleece. His daughter Medea helped Jason.'),

  q('c-colonies', 'c-col-1', 'Where did most Greek settlers in Colchis come from?', 'Miletus',
    [['Rome', 'Rome came later. The Greek colonists came mostly from Miletus.'],
      ['Persia', 'Persia was an empire, not a Greek city.'],
      ['Mtskheta', 'Mtskheta was the capital of Kartli.']],
    'The Greek colonies (6th century BC) were mostly from Miletus.'),
  m('c-colonies', 'c-col-2', 'Match each Greek colony to the town near it today.', [
    ['Phasis', 'Poti'],
    ['Dioscurias', 'Sukhumi'],
    ['Gyenos', 'Ochamchire'],
  ], 'Phasis (near Poti), Dioscurias (Sukhumi) and Gyenos (Ochamchire).'),
  q('c-colonies', 'c-col-3', 'When were the Greek colonies founded on the Black Sea coast of Colchis?', 'In the 6th century BC',
    [['In AD 75', 'AD 75 is the Stele of Vespasian.'],
      ['About 6000 BC', 'That is Shulaveri-Shomu.'],
      ['In 65 BC', 'In 65 BC Pompey marched into Kartli.']],
    'Greek colonies were founded in the 6th century BC.'),

  q('c-trade', 'c-trade-1', 'What did Colchis sell to the Greeks?', 'Wood, linen, honey and wax',
    [['Wine and olive oil', 'Colchis BOUGHT wine and olive oil from the Greeks.'],
      ['Painted pottery', 'Colchis BOUGHT pottery from the Greeks.'],
      ['Amphorae', 'Amphorae were the Greek jars for wine and oil.']],
    'Colchis sold wood, linen, honey and wax.'),
  q('c-trade', 'c-trade-2', 'What did Colchis buy from the Greeks?', 'Wine, olive oil (in amphorae), pottery and jewellery',
    [['Wood and wax', 'Colchis SOLD wood and wax.'],
      ['Gold and iron', 'Colchis was rich in gold and iron itself.'],
      ['Honey and linen', 'Colchis SOLD honey and linen.']],
    'Colchis bought wine, olive oil (in amphorae), pottery and jewellery.'),

  q('a-tetri', 'a-tetri-1', 'What is the Colchian tetri?', 'A silver coin made in Colchis',
    [['A Greek clay jar', 'That is an amphora.'],
      ['A gold cup from a kurgan', 'That is the Trialeti gold cup.'],
      ['A stone with an inscription', 'That is the Stele of Vespasian.']],
    'The Colchian tetri is a silver coin made in Colchis.'),
  q('a-tetri', 'a-tetri-2', 'What does the Colchian tetri tell us?', 'Colchis had a strong economy and trade: only an organised state can make its own money',
    [['Colchis was ruled by Rome', 'The coin shows Colchis made its own money.'],
      ['People in Colchis could not trade', 'The coin shows trade.'],
      ['The Golden Fleece was real', 'A coin tells us about money and trade, not the myth.']],
    'It shows a strong economy and trade. Only an organised state can make its own money.'),

  q('a-amphora', 'a-amph-1', 'What is a Greek amphora?', 'A clay jar for wine or olive oil',
    [['A silver coin', 'The silver coin is the Colchian tetri.'],
      ['A Greek ship', 'The ship in the myth is the Argo.'],
      ['A burial mound', 'A burial mound is a kurgan.']],
    'An amphora is a clay jar for wine or olive oil.'),
  q('a-amphora', 'a-amph-2', 'What does a Greek amphora found in Colchis prove?', 'There was trade between Greeks and Colchians',
    [['Colchis was ruled by Persia', 'An amphora is about Greek trade.'],
      ['The Greeks never came to Colchis', 'Greek traders brought them, so the Greeks came.'],
      ['Colchis made its own coins', 'The tetri shows that.']],
    'It was brought by Greek traders. It proves trade between Greeks and Colchians.'),

  q('s-strabo', 's-strabo-1', 'In Source B, how did people catch the gold?', 'With troughs full of holes and fleecy sheepskins',
    [['With bronze nets', 'Strabo says troughs full of holes and fleecy sheepskins.'],
      ['By digging a gold mine', 'Strabo says the mountain streams carry down gold.'],
      ['By buying it from the Greeks', 'The gold came from mountain streams.']],
    'Strabo: they catch the gold with troughs full of holes and with fleecy sheepskins.'),
  q('s-strabo', 's-strabo-2', 'How does Strabo explain the Golden Fleece myth?', 'Sheepskins caught gold from mountain streams, so a "golden fleece"',
    [['A real flying ram with golden wool', 'That is the myth. Strabo gives a real reason.'],
      ['The Greeks painted a sheepskin gold', 'Strabo says the gold came from mountain streams.'],
      ['King Aeetes made it in a workshop', 'Strabo says the gold came from mountain streams.']],
    'In the land of the Svans, streams carry gold. Sheepskins catch it. "This is where the story of the golden fleece comes from."'),
  tf('s-strabo', 's-strabo-3', 'Strabo writes "it is said" and "they say". So he…', ['Heard stories from others', 'Saw it all himself'], 'Heard stories from others',
    '"It is said" tells us he did not see it himself.',
    '"It is said" and "they say": Strabo reports stories he heard. This matters for reliability.'),
];

// ---------- 5. Colchis and the Persian Empire ----------
const P: Item[] = [
  q('p-empire', 'p-emp-1', 'What was the biggest power of the time?', 'The Achaemenid Persian Empire',
    [['Colchis', 'Colchis was a kingdom, not the biggest power.'],
      ['Kartli', 'Kartli was a small kingdom in eastern Georgia.'],
      ['Miletus', 'Miletus was the Greek city of the colonists.']],
    'The Achaemenid Persian Empire was the biggest power of the time.'),
  tf('p-empire', 'p-emp-2', 'The Achaemenid Persian Empire was…', ['A huge empire', 'A small Greek colony'], 'A huge empire',
    'The Greek colonies were small towns. Persia was the biggest power.',
    'The Achaemenid Persian Empire was the biggest power of the time.'),

  q('p-gifts', 'p-gifts-1', 'Herodotus wrote that the Colchians sent gifts to Persia. How often?', 'Every four years',
    [['Every year', 'Source A says every four years.'],
      ['Only once', 'Source A says every four years.'],
      ['Every hundred years', 'Source A says every four years.']],
    'Source A: "Every four years they sent a hundred boys and a hundred girls."'),
  q('p-gifts', 'p-gifts-2', 'What gift did the Colchians send, according to Herodotus?', '100 boys and 100 girls',
    [['Gold coins', 'Source A says a hundred boys and a hundred girls.'],
      ['Wine and olive oil', 'Source A says a hundred boys and a hundred girls.'],
      ['Ships for the army', 'Source A says a hundred boys and a hundred girls.']],
    'Herodotus: every four years, 100 boys and 100 girls.'),

  q('p-xerxes', 'p-xer-1', 'In whose army did Colchian soldiers march against Greece?', 'King Xerxes of Persia',
    [['Pompey of Rome', 'Pompey marched into Kartli in 65 BC.'],
      ['King Pharnavaz', 'Pharnavaz was the first king of Kartli.'],
      ['King Aeetes', 'Aeetes is the king in the Golden Fleece myth.']],
    'Colchian soldiers marched in the army of King Xerxes against Greece (480 BC).'),
  q('p-xerxes', 'p-xer-2', 'When did Colchians march in Xerxes\' army?', '480 BC',
    [['65 BC', '65 BC is when Pompey marched into Kartli.'],
      ['AD 75', 'AD 75 is the Stele of Vespasian.'],
      ['About 300 BC', 'About 300 BC Pharnavaz became king.']],
    'Colchians marched in Xerxes\' army against Greece in 480 BC.'),

  q('p-objects', 'p-obj-1', 'Where were Persian-style gold and silver objects found?', 'At Vani and Sairkhe',
    [['At Dmanisi', 'Dmanisi has early human skulls and stone tools.'],
      ['At Shulaveri', 'Shulaveri has farming villages and wine jars.'],
      ['At Abuli', 'Abuli is a fortress with a Cyclopean wall.']],
    'Persian-style gold and silver objects were found at Vani and Sairkhe.'),
  tf('p-objects', 'p-obj-2', 'Persian-style objects found in Colchis were made of…', ['Gold and silver', 'Mud bricks'], 'Gold and silver',
    'Mud bricks were for houses at Shulaveri-Shomu.',
    'They were Persian-style gold and silver objects, found at Vani and Sairkhe.'),

  q('p-question', 'p-q-1', 'What is the big question about Colchis and Persia?', 'Was Colchis ruled by Persia, or a free neighbour that showed respect?',
    [['Did Persia build the Argo?', 'The Argo is the ship of the Greek myth.'],
      ['Did Colchis rule Persia?', 'Persia was the biggest power. The question is if Persia ruled Colchis.'],
      ['Was Persia in Georgia?', 'Persia was a big empire to the south.']],
    'Big question: was Colchis ruled by Persia, or a free neighbour that showed respect?'),
  tf('p-question', 'p-q-2', '"Colchian soldiers marched in Xerxes\' army." This evidence fits…', ['Ruled by Persia', 'A free neighbour'], 'Ruled by Persia',
    'Marching in the Persian king\'s army fits the side "ruled by Persia" better.',
    'Fighting in the Persian king\'s army is evidence that Persia was in charge.'),
  tf('p-question', 'p-q-3', '"They did not pay a fixed tax. They set their gifts themselves." This evidence fits…', ['Ruled by Persia', 'A free neighbour'], 'A free neighbour',
    'People ruled by Persia paid a fixed tax. The Colchians chose their gifts.',
    'No fixed tax, and they chose the gifts themselves: this fits "a free neighbour".'),

  q('s-herodotus', 's-her-1', 'Who wrote Source A, and when?', 'Herodotus, a Greek historian, about 430 BC',
    [['Strabo, a Greek geographer, about AD 20', 'Strabo wrote Source B.'],
      ['Leonti Mroveli, 11th century', 'Leonti Mroveli wrote the story of Pharnavaz.'],
      ['The Romans, AD 75', 'That is Source C, the Stele of Vespasian.']],
    'Source A: Herodotus, Greek historian, "Histories" (about 430 BC).'),
  q('s-herodotus', 's-her-2', 'Source A says that beyond the Caucasus mountains, people…', 'did not obey the Persians',
    [['paid a fixed tax to Persia', 'Source A says they did NOT pay a fixed tax.'],
      ['were all Greeks', 'Source A does not say this.'],
      ['built the Argo', 'The Argo is from the myth.']],
    'Source A: "Beyond the Caucasus, people did not obey the Persians."'),
];

// ---------- 6. Pharnavaz and the Kingdom of Kartli ----------
const K: Item[] = [
  q('k-pharnavaz', 'k-ph-1', 'Who was the first king of Kartli (Iberia)?', 'Pharnavaz',
    [['Aeetes', 'Aeetes is the king of Colchis in the myth.'],
      ['Artag', 'Artag was the king of Kartli whom Pompey defeated in 65 BC.'],
      ['Xerxes', 'Xerxes was a king of Persia.']],
    'Pharnavaz was the first king of Kartli (Iberia), in eastern Georgia, around 300 BC.'),
  q('k-pharnavaz', 'k-ph-2', 'Which city did Pharnavaz make his capital?', 'Mtskheta',
    [['Vani', 'Vani was a town of Colchis, in the west.'],
      ['Phasis', 'Phasis was a Greek colony on the coast.'],
      ['Dmanisi', 'Dmanisi is where the early humans were found.']],
    'He made Mtskheta his capital and put up the idol Armazi.'),
  q('k-pharnavaz', 'k-ph-3', 'Which idol did Pharnavaz put up?', 'Armazi',
    [['Medea', 'Medea is the daughter of King Aeetes in the myth.'],
      ['Vespasian', 'Vespasian was a Roman emperor.'],
      ['Argo', 'Argo is the ship of the myth.']],
    'Pharnavaz put up the idol Armazi.'),

  q('k-azon', 'k-azon-1', 'Whom did Pharnavaz defeat?', 'Azon',
    [['Pompey', 'Pompey came in 65 BC and defeated King Artag.'],
      ['Jason', 'Jason is a hero of the Greek myth.'],
      ['Herodotus', 'Herodotus was a Greek historian.']],
    'He defeated Azon and divided the country into regions ruled by eristavis.'),
  q('k-azon', 'k-azon-2', 'Who ruled the regions of Pharnavaz\'s kingdom?', 'Eristavis',
    [['Argonauts', 'The Argonauts are from the Golden Fleece myth.'],
      ['Roman generals', 'Rome came later.'],
      ['Greek colonists', 'Greek colonists lived on the Black Sea coast.']],
    'He divided the country into regions ruled by eristavis.'),

  q('k-mroveli', 'k-mro-1', 'Where does the story of Pharnavaz come from?', 'Leonti Mroveli, "The Life of the Kings", 11th century',
    [['Herodotus, "Histories"', 'Herodotus wrote Source A about Colchis and Persia.'],
      ['The Stele of Vespasian', 'The Stele is from AD 75 and is about Rome and Kartli.'],
      ['Strabo, "Geography"', 'Strabo wrote Source B about gold and the fleece.']],
    'His story comes from Leonti Mroveli ("The Life of the Kings", 11th century).'),
  q('k-mroveli', 'k-mro-2', 'Why should historians be careful with the story of Pharnavaz?', 'It was written about 1,300 years later, so it is partly a legend',
    [['It was written by Pharnavaz himself', 'It was written by Leonti Mroveli, about 1,300 years later.'],
      ['It is carved on a stone in Rome', 'It is in a book, "The Life of the Kings".'],
      ['It was written in Persia', 'It is a Georgian chronicle by Leonti Mroveli.']],
    'It was written about 1,300 years later. So it is partly a legend and we must check it carefully.'),
  tf('k-mroveli', 'k-mro-3', 'Leonti Mroveli says Pharnavaz also created…', ['The Georgian script', 'The Golden Fleece'], 'The Georgian script',
    'The Golden Fleece is from the Greek myth.',
    'Leonti Mroveli says he also created the Georgian script. We must check such claims carefully.'),
];

// ---------- 7. Rome: why the Caucasus mattered ----------
const R: Item[] = [
  q('r-parthia', 'r-par-1', 'Who was Rome\'s big rival in the east?', 'Parthia',
    [['Colchis', 'Colchis was a small kingdom on the Black Sea.'],
      ['Miletus', 'Miletus was the Greek city of the colonists.'],
      ['Kartli', 'Kartli became a friend and ally of Rome.']],
    'Rome\'s big rival in the east was Parthia.'),
  tf('r-parthia', 'r-par-2', 'Kartli was a buffer state between Rome and…', ['Parthia', 'Greece'], 'Parthia',
    'Greece is not in this part of the guide. Rome\'s rival was Parthia.',
    'Kartli was a buffer state between Rome and Parthia.'),

  q('r-pompey', 'r-pom-1', 'What happened in 65 BC?', 'The Roman general Pompey marched into Kartli',
    [['Pharnavaz became king', 'That was about 300 BC.'],
      ['The Stele of Vespasian was made', 'That was AD 75.'],
      ['Colchians marched in Xerxes\' army', 'That was 480 BC.']],
    'In 65 BC the Roman general Pompey marched into Kartli and defeated King Artag.'),
  q('r-pompey', 'r-pom-2', 'Which king of Kartli did Pompey defeat?', 'King Artag',
    [['King Pharnavaz', 'Pharnavaz lived about 300 BC.'],
      ['King Aeetes', 'Aeetes is the king of Colchis in the myth.'],
      ['King Xerxes', 'Xerxes was a king of Persia.']],
    'Pompey defeated King Artag.'),

  q('r-ally', 'r-ally-1', 'What does the Stele of Vespasian show about Kartli and Rome?', 'Kartli became a friend and ally of Rome',
    [['Rome destroyed Kartli', 'Rome strengthened the walls for the king of Kartli.'],
      ['Kartli ruled Rome', 'Rome was a huge empire. Kartli was its friend and ally.'],
      ['Kartli was at war with Rome', 'The stele calls the king a friend of the Romans.']],
    'The Stele shows that Kartli became a friend and ally of Rome.'),
  q('r-ally', 'r-ally-2', 'What does "friend of Caesar and friend of the Romans" tell us?', 'Kartli and Rome were allies',
    [['Kartli was at war with Rome', 'A "friend of the Romans" is not an enemy.'],
      ['Caesar lived in Mtskheta', 'It is a title for the king of the Iberians.'],
      ['Kartli was part of Persia', 'The words are about Rome, not Persia.']],
    'It tells us that the king of Kartli was Rome\'s ally.'),

  q('r-why', 'r-why-1', 'Why did Rome want friendship with Kartli? Choose the guide\'s reason.', 'To control mountain passes like Darial and stop attacks from the north',
    [['To find the Golden Fleece', 'The fleece is a myth. Rome had real reasons.'],
      ['To make wine at Shulaveri', 'That is about 6000 BC, long before Rome.'],
      ['To learn the Georgian script', 'The guide gives passes, a buffer state, trade and riches.']],
    'Mountain passes like Darial (to stop attacks from the north), a buffer state, trade routes and natural riches.'),
  q('r-why', 'r-why-2', 'What is a buffer state?', 'A country between two big rivals',
    [['A rich town with gold jewellery', 'That describes Vani, a town of Colchis.'],
      ['A mountain pass', 'Darial is a mountain pass.'],
      ['A Greek colony', 'A colony is a town founded by settlers.']],
    'Kartli was a buffer state between Rome and Parthia.'),
  m('r-why', 'r-why-3', 'Match Rome\'s reasons.', [
    ['Darial', 'A mountain pass to stop attacks from the north'],
    ['Buffer state', 'Kartli between Rome and Parthia'],
    ['Trade routes', 'Ways for goods to travel'],
    ['Natural riches', 'Useful things from the land'],
  ], 'Four reasons: mountain passes like Darial, a buffer state, trade routes and natural riches.'),

  q('a-stele', 'a-stele-1', 'What is the Stele of Vespasian?', 'A stone with a Greek inscription, AD 75',
    [['A silver coin of Colchis', 'That is the Colchian tetri.'],
      ['A clay jar for wine', 'That is a Greek amphora.'],
      ['A gold cup from a kurgan', 'That is the Trialeti gold cup.']],
    'The Stele of Vespasian is a stone with a Greek inscription, AD 75.'),
  q('a-stele', 'a-stele-2', 'Where was the Stele of Vespasian found?', 'Near Mtskheta',
    [['In Vani', 'Vani is famous for gold jewellery.'],
      ['In Rome', 'It was found near Mtskheta, in Georgia.'],
      ['At Dmanisi', 'Dmanisi is where the early humans were found.']],
    'It was found near Mtskheta. It proves the alliance between Kartli and Rome.'),

  q('s-stele', 's-stele-1', 'In Source C, what did Emperor Vespasian do?', 'He strengthened the walls for Mithridates, king of the Iberians',
    [['He destroyed the walls of Mtskheta', 'He STRENGTHENED the walls.'],
      ['He made Pharnavaz king', 'Pharnavaz lived long before, about 300 BC.'],
      ['He took the Golden Fleece', 'That is the myth of Jason.']],
    'Source C: Vespasian strengthened these walls for Mithridates, king of the Iberians.'),
  tf('s-stele', 's-stele-2', 'The Stele was made in AD 75, at the time. So it is a…', ['Primary source', 'Secondary source'], 'Primary source',
    'A secondary source is written later. The Stele is from the time.',
    'A source from the time is a primary source.'),
];

// ---------- Maps to know ----------
const MAP: Item[] = [
  q('m-seas', 'm-seas-1', 'Which sea is to the WEST of Georgia?', 'The Black Sea',
    [['The Caspian Sea', 'The Caspian Sea is to the east.'],
      ['The Red Sea', 'The guide\'s map has the Black Sea and the Caspian Sea.'],
      ['The Aral Sea', 'The guide\'s map has the Black Sea and the Caspian Sea.']],
    'The Black Sea is in the west. The Caspian Sea is in the east.'),
  tf('m-seas', 'm-seas-2', 'The Caspian Sea is…', ['East of Georgia', 'West of Georgia'], 'East of Georgia',
    'The Black Sea is in the west. The Caspian is in the east.',
    'The Caspian Sea is in the east. The Black Sea is in the west.'),

  q('m-caucasus', 'm-cau-1', 'Which mountains are in the north of Georgia?', 'The Greater Caucasus',
    [['The Alps', 'The guide\'s map shows the Greater Caucasus.'],
      ['The Ural Mountains', 'The guide\'s map shows the Greater Caucasus.'],
      ['The Darial mountains', 'Darial is a pass through the Greater Caucasus.']],
    'The Greater Caucasus mountains are in the north.'),
  tf('m-caucasus', 'm-cau-2', 'The Darial Pass is a way through…', ['The Greater Caucasus mountains', 'The Black Sea'], 'The Greater Caucasus mountains',
    'A pass goes through mountains, not a sea.',
    'The Darial Pass goes through the Greater Caucasus.'),

  tf('m-regions', 'm-reg-1', 'Colchis was in…', ['The west', 'The east'], 'The west',
    'Kartli (Iberia) was in the east.',
    'Colchis was in the west. Kartli (Iberia) was in the east.'),
  tf('m-regions', 'm-reg-2', 'Kartli (Iberia) was in…', ['The west', 'The east'], 'The east',
    'Colchis was in the west.',
    'Kartli (Iberia) was in the east.'),

  m('m-rivers', 'm-riv-1', 'Match each river to its other name.', [
    ['Rioni', 'Phasis'],
    ['Mtkvari', 'Kura'],
  ], 'The Rioni (Phasis) and the Mtkvari (Kura).'),
  tf('m-rivers', 'm-riv-2', 'The river of Colchis, in the west, is the…', ['Rioni (Phasis)', 'Mtkvari (Kura)'], 'Rioni (Phasis)',
    'The Mtkvari (Kura) flows in the east.',
    'The Rioni (Phasis) is the river of Colchis.'),

  tf('m-west', 'm-west-1', 'Phasis, Dioscurias and Vani are in…', ['The west (Colchis)', 'The east (Kartli)'], 'The west (Colchis)',
    'Mtskheta, Dmanisi and Shulaveri are in the east.',
    'Phasis, Dioscurias and Vani are in Colchis, in the west.'),
  q('m-west', 'm-west-2', 'Which of these places is on the Black Sea coast?', 'Dioscurias',
    [['Mtskheta', 'Mtskheta is inland, in the east.'],
      ['Dmanisi', 'Dmanisi is in Kvemo Kartli, inland.'],
      ['Darial Pass', 'The Darial Pass is in the mountains.']],
    'Dioscurias (Sukhumi) and Phasis (near Poti) are on the coast.'),

  tf('m-east', 'm-east-1', 'Mtskheta, Dmanisi and Shulaveri are in…', ['The west (Colchis)', 'The east (Kartli)'], 'The east (Kartli)',
    'Phasis, Dioscurias and Vani are in the west.',
    'Mtskheta, Dmanisi and Shulaveri are in the east.'),
  q('m-east', 'm-east-2', 'Which place is in the mountains, in the north?', 'The Darial Pass',
    [['Phasis', 'Phasis is on the coast.'],
      ['Shulaveri', 'Shulaveri is in Kvemo Kartli.'],
      ['Vani', 'Vani is in Colchis.']],
    'The Darial Pass goes through the Greater Caucasus.'),
];

// ---------- The timeline, and how to answer source questions ----------
const Q: Item[] = [
  o('tl-order', 'tl-order-1', 'Put these in order, oldest first.', [
    'Early humans live at Dmanisi',
    'Shulaveri-Shomu farming villages',
    'Bronze Age: Kvatskhelebi, Trialeti kurgans',
    'Greek colonies on the coast of Colchis',
  ], '1.8 million years ago → 6000 BC → 3500–1500 BC → 6th century BC.'),
  o('tl-order', 'tl-order-2', 'Put these in order, oldest first.', [
    'Colchians in Xerxes\' army',
    'Pharnavaz, first king of Kartli',
    'Pompey marches into Kartli',
    'Stele of Vespasian',
  ], '480 BC → about 300 BC → 65 BC → AD 75.'),
  m('tl-dates', 'tl-dates-1', 'Match the date to the event.', [
    ['About 1.8 million years ago', 'Early humans at Dmanisi'],
    ['About 6000 BC', 'Shulaveri-Shomu villages'],
    ['About 300 BC', 'Pharnavaz becomes king'],
    ['AD 75', 'Stele of Vespasian'],
  ], 'Learn the order: Dmanisi, Shulaveri-Shomu, Pharnavaz, Stele.'),
  m('tl-dates', 'tl-dates-2', 'Match the date to the event.', [
    ['About 3500–1500 BC', 'Bronze Age'],
    ['6th century BC', 'Greek colonies'],
    ['480 BC', 'Colchians in Xerxes\' army'],
    ['65 BC', 'Pompey marches into Kartli'],
  ], 'Bronze Age, Greek colonies, Xerxes, Pompey.'),

  q('s-steps', 's-steps-1', 'How to answer source questions: what does "Origin" ask?', 'Who made it, and when? Is it from the time or written later?',
    [['What does the source say?', 'That is "Content".'],
      ['Was the author there? Could he be one-sided?', 'That is "Reliability".'],
      ['Give your answer and two pieces of evidence', 'That is "Open questions".']],
    'Origin: who made it, and when? Is it from the time (primary) or written later (secondary)?'),
  o('s-steps', 's-steps-2', 'Put the four steps for source questions in order.', ['Content', 'Origin', 'Reliability', 'Open questions'],
    'Content → Origin → Reliability → Open questions.'),
  q('s-steps', 's-steps-3', 'For an open question, how many pieces of evidence should you give?', 'Two',
    [['None', 'Give your answer, then prove it with 2 pieces of evidence.'],
      ['One', 'The guide says 2 pieces of evidence.'],
      ['Ten', 'The guide says 2 pieces of evidence.']],
    'Give your answer, then prove it with 2 pieces of evidence (a fact, an artifact or a source).'),
];

// ---------- Written answers, like the test ("Practise these questions" and the artifact questions) ----------
export const written: Record<string, ShortItem[]> = {
  D: [
    short('w-dmanisi', 'd-oldest', 'Why is Dmanisi important for the history of the whole world?', [
      idea('About 1.8 million years old', '1.8', 'million'),
      idea('The oldest early humans found outside Africa', 'oldest', 'outside africa', 'first'),
      idea('Early humans left Africa and reached the Caucasus', 'left africa', 'reached', 'caucasus', 'migrat', 'came from africa'),
    ], 'Dmanisi has the oldest early humans found outside Africa: skulls and bones about 1.8 million years old. They show that early humans left Africa and reached the Caucasus.', 2),
    short('w-skull', 'a-skull', 'Look at the Dmanisi skull. What is it, where and when is it from, and what does it tell us?', [
      idea('A skull of an early human (Homo erectus)', 'skull', 'early human', 'homo', 'hominin'),
      idea('From Dmanisi, about 1.8 million years old', 'dmanisi', '1.8', 'million'),
      idea('Early humans left Africa and reached the Caucasus', 'africa', 'caucasus', 'left', 'reached'),
    ], 'It is the skull of an early human (Homo erectus). It is from Dmanisi, about 1.8 million years old. It shows that early humans left Africa and reached the Caucasus.', 2),
    short('w-care', 'd-care', 'What may the skull of the old person with no teeth show? Explain.', [
      idea('He had lost almost all his teeth', 'teeth', 'tooth'),
      idea('But he lived for years', 'lived', 'years', 'surviv'),
      idea('Others helped and cared for him', 'help', 'care', 'others', 'look after'),
    ], 'One skull belonged to an old person who had lost almost all teeth, but he lived for years. This may show that others helped and cared for him.', 2),
  ],
  N: [
    short('w-neolithic', 'n-revolution', 'Name two changes of the Neolithic Revolution. Give an example from Shulaveri-Shomu.', [
      idea('Two changes: farming, keeping animals, pottery, living in one place', 'farm', 'animal', 'pottery', 'pot', 'one place', 'settle'),
      idea('Example: round houses of mud bricks', 'mud', 'brick', 'round house', 'house'),
      idea('Example: pottery jars with grape remains / wine', 'wine', 'grape', 'jar'),
    ], 'In the Neolithic Revolution people started farming and keeping animals, and they made pottery and lived in one place. At Shulaveri-Shomu they lived in round houses made of mud bricks, and they made pottery jars with grape remains.', 2),
    short('w-jar', 'a-jar', 'Look at the Shulaveri-Shomu jar. When is it from, and what does it tell us?', [
      idea('About 6000 BC', '6000', '8,000', '8000'),
      idea('Remains of grape wine were found in jars', 'grape', 'wine', 'remains'),
      idea('It shows farming and the oldest wine-making in Georgia', 'farm', 'oldest', 'earliest', 'wine-making', 'winemaking'),
    ], 'The jar is from about 6000 BC. Remains of grape wine were found in jars like it. It shows farming and the oldest wine-making in Georgia.', 2),
  ],
  B: [
    short('w-bronze', 'b-bronze', 'Why were bronze tools better than stone tools?', [
      idea('Bronze = copper + tin', 'copper', 'tin'),
      idea('Bronze tools were harder than stone', 'harder', 'hard', 'strong'),
    ], 'Bronze is copper and tin. Bronze tools and weapons were harder than stone ones, so metalworkers became important.', 1),
    short('w-kurgans', 'b-kurgans', 'What can kurgans tell us?', [
      idea('Kurgans are big burial mounds', 'burial', 'mound', 'grave'),
      idea('Rich kurgans show rich leaders', 'rich', 'leader', 'gold', 'silver'),
      idea('People believed in life after death', 'life after death', 'afterlife', 'belie'),
    ], 'Kurgans are big burial mounds. Rich kurgans in Trialeti had gold and silver objects. They show that society had rich leaders and believed in life after death.', 2),
    short('w-cup', 'a-cup', 'Look at the Trialeti gold cup. What is it, and what does it tell us?', [
      idea('Gold with coloured stones, Middle Bronze Age', 'gold', 'stone', 'bronze age'),
      idea('Found in a kurgan', 'kurgan', 'burial', 'mound', 'grave'),
      idea('Rich leaders, skilled craftsmen and burial rituals', 'rich', 'leader', 'craftsm', 'skill', 'ritual'),
    ], 'It is a gold cup with coloured stones from the Middle Bronze Age, found in a kurgan. It shows rich leaders, skilled craftsmen and burial rituals.', 2),
  ],
  C: [
    short('w-trade', 'c-trade', 'What did Colchis sell to the Greeks, and what did it buy?', [
      idea('Sold: wood, linen, honey, wax', 'wood', 'linen', 'honey', 'wax'),
      idea('Bought: wine, olive oil (in amphorae), pottery, jewellery', 'wine', 'olive', 'oil', 'pottery', 'jewel', 'amphora'),
    ], 'Colchis sold wood, linen, honey and wax. It bought wine and olive oil (in amphorae), pottery and jewellery.'),
    short('w-strabo', 's-strabo', 'How does Strabo explain the Golden Fleece myth? (Source B)', [
      idea('Mountain streams carry down gold (land of the Svans)', 'stream', 'river', 'svan', 'soanes', 'mountain'),
      idea('People caught the gold with sheepskins (fleeces)', 'sheepskin', 'fleece', 'skin', 'trough'),
      idea('So the story of a golden fleece came from this', 'story', 'myth', 'golden fleece', 'comes from'),
    ], 'Strabo says that in the land of the Svans mountain streams carry down gold. People catch the gold with troughs full of holes and with fleecy sheepskins. He says this is where the story of the golden fleece comes from.', 2),
    short('w-tetri', 'a-tetri', 'Look at the Colchian tetri. What is it, and what does it tell us?', [
      idea('A silver coin made in Colchis', 'silver', 'coin', 'money'),
      idea('A strong economy and trade', 'economy', 'trade', 'rich'),
      idea('Only an organised state can make its own money', 'organised', 'organized', 'state', 'own money'),
    ], 'It is a silver coin made in Colchis. It shows a strong economy and trade, because only an organised state can make its own money.', 2),
    short('w-amphora', 'a-amphora', 'Look at the Greek amphora. What is it, and what does it prove?', [
      idea('A clay jar for wine or olive oil', 'clay', 'jar', 'wine', 'oil'),
      idea('Brought by Greek traders', 'greek', 'trader'),
      idea('It proves trade between Greeks and Colchians', 'trade', 'colchian', 'proves'),
    ], 'It is a clay jar for wine or olive oil. It was brought by Greek traders. It proves trade between Greeks and Colchians.', 2),
  ],
  P: [
    short('w-persia', 'p-question', 'Was Colchis ruled by Persia? Give one piece of evidence for each side.', [
      idea('For "ruled": gifts every four years / soldiers in Xerxes\' army', 'gift', 'four years', 'xerxes', 'army', 'soldier'),
      idea('For "free": no fixed tax, they set the gifts themselves / beyond the Caucasus they did not obey', 'fixed tax', 'tax', 'themselves', 'did not obey', 'free', 'respect'),
      idea('Persian-style gold and silver at Vani and Sairkhe', 'vani', 'sairkhe', 'persian-style', 'gold', 'silver'),
    ], 'Ruled: Herodotus says the Colchians sent gifts to Persia every four years, and Colchian soldiers marched in Xerxes\' army. Free neighbour: Source A says they did not pay a fixed tax and set their gifts themselves. So maybe Colchis was a free neighbour that showed respect.', 2),
    short('w-herodotus', 's-herodotus', 'Source A: what does Herodotus say about the Colchians and Persia? Use words from the source.', [
      idea('They did not pay a fixed tax', 'fixed tax', 'tax'),
      idea('They brought gifts they set themselves, every four years', 'gift', 'four years', 'themselves'),
      idea('A hundred boys and a hundred girls', 'hundred', '100', 'boys', 'girls'),
    ], 'Herodotus says the Colchians "did not pay a fixed tax". Instead they brought gifts which they set for themselves: every four years a hundred boys and a hundred girls.', 2),
  ],
  K: [
    short('w-pharnavaz', 'k-mroveli', 'Why should historians be careful with the story of Pharnavaz?', [
      idea('It comes from Leonti Mroveli, "The Life of the Kings", 11th century', 'mroveli', 'life of the kings', '11th', 'chronicle'),
      idea('Written about 1,300 years later', '1,300', '1300', 'later'),
      idea('So it is partly a legend and we must check it', 'legend', 'check', 'careful'),
    ], 'His story comes from Leonti Mroveli ("The Life of the Kings", 11th century). It was written about 1,300 years later. So it is partly a legend and we must check it carefully.', 2),
    short('w-king', 'k-pharnavaz', 'Who was Pharnavaz? Give two things he did.', [
      idea('The first king of Kartli (Iberia), around 300 BC', 'first king', 'kartli', 'iberia', '300'),
      idea('He made Mtskheta his capital / put up the idol Armazi', 'mtskheta', 'capital', 'armazi', 'idol'),
      idea('He defeated Azon / regions ruled by eristavis', 'azon', 'eristavi', 'region'),
    ], 'Pharnavaz was the first king of Kartli (Iberia), around 300 BC. He made Mtskheta his capital and put up the idol Armazi. He defeated Azon and divided the country into regions ruled by eristavis.', 2),
  ],
  R: [
    short('w-friend', 'r-ally', 'What does "friend of Caesar and friend of the Romans" tell us? Why did Rome want this friendship?', [
      idea('Kartli was a friend and ally of Rome', 'ally', 'allies', 'friend'),
      idea('Mountain passes like Darial, to stop attacks from the north', 'pass', 'darial', 'north', 'attack'),
      idea('A buffer state between Rome and Parthia', 'buffer', 'parthia'),
      idea('Trade routes and natural riches', 'trade', 'riches', 'natural'),
    ], 'It tells us that Kartli became a friend and ally of Rome. Rome wanted this because of mountain passes like Darial (to stop attacks from the north), Kartli as a buffer state between Rome and Parthia, trade routes and natural riches.', 2),
    short('w-stele', 'a-stele', 'Look at the Stele of Vespasian. What is it, where and when is it from, and what does it prove?', [
      idea('A stone with a Greek inscription', 'stone', 'inscription', 'greek'),
      idea('AD 75, found near Mtskheta', '75', 'mtskheta'),
      idea('It proves the alliance between Kartli and Rome', 'alliance', 'ally', 'rome'),
    ], 'It is a stone with a Greek inscription from AD 75, found near Mtskheta. It proves the alliance between Kartli and Rome.', 2),
    short('w-source-c', 's-stele', 'Source C: Origin and reliability. Who made it and when? Is it primary or secondary?', [
      idea('An inscription on stone, AD 75', '75', 'stone', 'inscription'),
      idea('It is from the time, so it is primary', 'primary', 'from the time'),
      idea('It names Emperor Vespasian, so it shows the Roman side', 'roman', 'vespasian', 'one-sided', 'side'),
    ], 'Source C is a Greek inscription on stone from AD 75, found near Mtskheta. It is from the time, so it is a primary source. It names Emperor Vespasian, so we should ask if it is one-sided.', 2),
  ],
  MAP: [
    short('w-map', 'm-regions', 'Describe the map: where were Colchis and Kartli, and which seas are on each side?', [
      idea('Colchis in the west', 'colchis'),
      idea('Kartli (Iberia) in the east', 'kartli', 'iberia'),
      idea('Black Sea in the west, Caspian Sea in the east', 'black sea', 'caspian'),
    ], 'Colchis was in the west, on the Black Sea. Kartli (Iberia) was in the east. The Caspian Sea is further east, and the Greater Caucasus is in the north.', 2),
    short('w-rivers', 'm-rivers', 'Name the two rivers on the map, with their other names.', [
      idea('Rioni (Phasis)', 'rioni', 'phasis'),
      idea('Mtkvari (Kura)', 'mtkvari', 'kura'),
    ], 'The Rioni (Phasis) is the river of Colchis. The Mtkvari (Kura) flows in the east.'),
  ],
  Q: [
    short('w-steps', 's-steps', 'Name the four steps for answering source questions, and say what each one asks.', [
      idea('Content: what does the source say?', 'content', 'say'),
      idea('Origin: who made it and when, primary or secondary?', 'origin', 'who', 'when', 'primary', 'secondary'),
      idea('Reliability: was the author there, could he be one-sided?', 'reliab', 'one-sided', 'there'),
      idea('Open question: answer + 2 pieces of evidence', 'open', 'evidence', 'two', '2'),
    ], 'Content: what does the source say? Origin: who made it, and when, is it primary or secondary? Reliability: was the author there, did he hear stories, could he be one-sided? Open questions: give your answer, then prove it with 2 pieces of evidence.', 3),
  ],
};

export const topics: Topic[] = [
  { id: 'D', title: 'The first humans at Dmanisi', short: 'Dmanisi', items: D },
  { id: 'N', title: 'The Neolithic Revolution: Shulaveri-Shomu', short: 'First farmers', items: N },
  { id: 'B', title: 'Settlements and the Bronze Age', short: 'Bronze Age', items: B },
  { id: 'C', title: 'Colchis: land, myth and the Greeks', short: 'Colchis', items: C },
  { id: 'P', title: 'Colchis and the Persian Empire', short: 'Persia', items: P },
  { id: 'K', title: 'Pharnavaz and the Kingdom of Kartli', short: 'Pharnavaz', items: K },
  { id: 'R', title: 'Rome: why the Caucasus mattered', short: 'Rome', items: R },
  { id: 'MAP', title: 'Maps to know', short: 'Map', items: MAP },
  { id: 'Q', title: 'Timeline and source questions', short: 'Timeline & sources', items: Q },
];
