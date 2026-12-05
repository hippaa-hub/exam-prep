// "Georgia Time Quest": eight game worlds, one a day, built only from the Revision Guide.
// Every challenge belongs to one thing to know, so a game answer counts in the ring like a question.
// The map games use a blank map of ancient Georgia (ui/adventure/mapDiagram.tsx), like the test's map.
import type {
  Adventure, Challenge, CluesChallenge, LabelChallenge, MatchChallenge, OrderChallenge, PickChallenge, SortChallenge, SpotChallenge, TapChallenge, World,
} from '../../content/adventure';

// ---------- small helpers, so each challenge reads in one or two lines ----------
type Wrong = Record<string, string>;
const pick = (id: string, concept: string, prompt: string, answer: string, whyNot: Wrong, why: string, hint: string, photo?: string): PickChallenge =>
  ({ id, kind: 'pick', concept, prompt, options: [answer, ...Object.keys(whyNot)], answer, whyNot, why, hint, photo });
const clues = (id: string, concept: string, prompt: string, list: string[], answer: string, whyNot: Wrong, why: string, hint: string, photo?: string): CluesChallenge =>
  ({ id, kind: 'clues', concept, prompt, clues: list, options: [answer, ...Object.keys(whyNot)], answer, whyNot, why, hint, photo });
const sort = (id: string, concept: string, prompt: string, bins: string[], cards: [string, string, string][], why: string, hint: string, photo?: string): SortChallenge =>
  ({ id, kind: 'sort', concept, prompt, bins, cards: cards.map(([text, bin, w]) => ({ text, bin, why: w })), why, hint, photo });
const order = (id: string, concept: string, prompt: string, steps: string[], why: string, hint: string, photo?: string): OrderChallenge =>
  ({ id, kind: 'order', concept, prompt, steps, why, hint, photo });
const match = (id: string, concept: string, prompt: string, pairs: [string, string][], why: string, hint: string, photo?: string): MatchChallenge =>
  ({ id, kind: 'match', concept, prompt, pairs, why, hint, photo });
const spot = (id: string, concept: string, author: string, lines: string[], wrong: number, fix: string, others: string[], why: string, hint: string, photo?: string): SpotChallenge =>
  ({ id, kind: 'spot', concept, author, prompt: `${author}'s notes have one mistake. Find it and fix it.`, lines, wrong, fix, fixes: [fix, ...others], why, hint, photo });
const tap = (id: string, concept: string, prompt: string, answer: string, why: string, hint: string, among?: string[]): TapChallenge =>
  ({ id, kind: 'tap', concept, diagram: 'georgia-map', prompt, answer, why, hint, among });
const label = (id: string, concept: string, prompt: string, spots: string[], why: string, hint: string): LabelChallenge =>
  ({ id, kind: 'label', concept, diagram: 'georgia-map', prompt, spots, why, hint });

const SEAS = ['black-sea', 'caspian-sea', 'caucasus'];
const REGIONS = ['colchis', 'kartli', 'black-sea', 'caspian-sea'];
const RIVERS = ['rioni', 'mtkvari'];

function world(id: string, title: string, emoji: string, img: string, colour: string, badge: string, story: string,
  levels: [string, string, Challenge[]][]): World {
  return { id, title, emoji, img, colour, badge, story, levels: levels.map(([t, intro, challenges], i) => ({ stage: (i + 1) as 1 | 2 | 3, title: t, intro, challenges })) };
}

// ---------- World 1: The First Travellers (Dmanisi) ----------
const dmanisi = world('dmanisi', 'The First Travellers', '🦴', 'h-art-hominin', '#a0522d', 'First Traveller',
  'Our time machine lands 1.8 million years ago. Archaeologists are digging at Dmanisi. Help them understand what they found.', [
    ['Find the site', 'First find Dmanisi, then look at the clues.', [
      tap('dm-tap', 'm-east', 'Tap Dmanisi on the map.', 'dmanisi', 'Dmanisi is in Kvemo Kartli, in the east of Georgia.', 'It is in the east, not on the coast.'),
      clues('dm-where', 'd-where', 'Which region is Dmanisi in?', ['It is in Georgia.', 'It is not on the Black Sea coast.', 'Its name starts with "Kvemo".'],
        'Kvemo Kartli', { Colchis: 'Colchis is on the Black Sea coast, in the west.', Javakheti: 'Abuli fortress is in Javakheti.', 'Shida Kartli': 'Kvatskhelebi is in Shida Kartli.' },
        'Dmanisi is in Kvemo Kartli.', 'Look at the last clue.'),
      match('dm-erectus', 'd-erectus', 'Match each fact about the Dmanisi people.', [['Name', 'Homo erectus'], ['Their brains', 'Small'], ['How they walked', 'On two legs'], ['How old', 'About 1.8 million years']],
        'Homo erectus: small brains, walked on two legs, about 1.8 million years ago.', 'Two legs, like us. Small brains.'),
    ]],
    ['The skulls', 'Look closely at the skulls and the finds.', [
      clues('dm-skull5', 'd-skull5', 'Which find is this?', ['Five of these were found at Dmanisi.', 'This one has the number 5.', 'Nothing of it is missing: it is the most complete of its age.'],
        'Skull 5', { 'A stone tool': 'Stone tools were found, but this is about skulls.', 'A gold cup': 'The gold cup is from a kurgan in Trialeti.', 'A wine jar': 'Wine jars are from Shulaveri-Shomu.' },
        'Skull 5 is the most complete human skull of that age in the world.', 'Five were found. Which number?', 'g-skull'),
      sort('dm-finds', 'd-finds', 'Which finds are from Dmanisi, 1.8 million years ago?', ['Dmanisi', 'Much later'], [
        ['Simple stone tools', 'Dmanisi', 'Simple stone tools were found at Dmanisi.'],
        ['Bones of sabre-toothed cats', 'Dmanisi', 'Bones of sabre-toothed cats were found at Dmanisi.'],
        ['Bones of giraffes', 'Dmanisi', 'Bones of giraffes were found at Dmanisi.'],
        ['Bronze tools', 'Much later', 'Bronze came in the Bronze Age, much later.'],
        ['Wine jars', 'Much later', 'Wine jars are from about 6000 BC.'],
        ['Silver coins', 'Much later', 'Silver coins were made in Colchis, much later.'],
      ], 'Dmanisi: stone tools and animal bones. No metal, no coins, no wine yet.', 'There was no metal 1.8 million years ago.'),
      spot('dm-care', 'd-care', 'Nika', ['Five skulls were found at Dmanisi.', 'One skull belonged to a young warrior.', 'He lost almost all his teeth but lived for years.', 'Others may have helped and cared for him.'],
        1, 'One skull belonged to an old person.', ['One skull belonged to a king.', 'One skull belonged to a giraffe.'],
        'It was an old person who had lost almost all teeth.', 'Who usually loses all their teeth?'),
      pick('dm-skull5-pick', 'd-skull5', 'How many skulls were found at Dmanisi?', 'Five', { Two: 'More than two. One of them is called Skull 5.', Ten: 'Five skulls were found.', One: 'There were five. The best one is Skull 5.' },
        'Five skulls were found. Skull 5 is the most complete.', 'Think of the name "Skull 5".'),
    ]],
    ['Be a historian', 'Now explain what Dmanisi tells the world.', [
      spot('dm-age', 'd-oldest', 'Lika', ['Dmanisi is in Kvemo Kartli.', 'The skulls are about 18,000 years old.', 'They are the oldest early humans found outside Africa.'],
        1, 'The skulls are about 1.8 million years old.', ['The skulls are about 300 years old.', 'The skulls are about 6,000 years old.'],
        'About 1.8 million years old: very, very old.', 'It is millions, not thousands.'),
      pick('dm-why', 'd-oldest', 'Why is Dmanisi important for the whole world?', 'The oldest early humans outside Africa',
        { 'The first wine in Georgia': 'That is Shulaveri-Shomu, about 6000 BC.', 'The first king of Kartli': 'That is Pharnavaz, about 300 BC.', 'A rich Greek town': 'Greek towns were on the Black Sea coast.' },
        'The oldest early humans found outside Africa. Early humans left Africa and reached the Caucasus.', 'Think: where did early humans come from?', 'g-skull'),
      sort('dm-care-sort', 'd-care', 'What did we find, and what may it show?', ['We found', 'It may show'], [
        ['A skull with almost no teeth', 'We found', 'This is the evidence we can see.'],
        ['The person lived for years', 'We found', 'The guide says he lived for years.'],
        ['Others helped and cared for him', 'It may show', 'This is what the evidence may show.'],
      ], 'Evidence first, then what it may show.', 'Which card is a guess from the evidence?'),
      order('dm-artifact', 'a-skull', 'For every artifact, ask three questions. Put them in the guide\'s order.', ['What is it?', 'Where and when is it from?', 'What does it tell us?'],
        'What is it? Where and when? What does it tell us?', 'Start with the easiest question.', 'g-skull'),
      match('dm-skull-label', 'a-skull', 'Fill in the museum label for the Dmanisi skull.', [['What is it?', 'A skull of an early human'], ['When?', 'About 1.8 million years ago'], ['Where?', 'Dmanisi, Kvemo Kartli'], ['It tells us', 'Early humans left Africa']],
        'Early human skull, 1.8 million years old, Dmanisi: early humans left Africa and reached the Caucasus.', 'The age and the place are in the guide.', 'g-skull'),
      clues('dm-erectus-clues', 'd-erectus', 'Who are we?', ['We lived about 1.8 million years ago.', 'We had small brains.', 'We walked on two legs.', 'Some call us Homo georgicus.'],
        'Homo erectus', { Argonauts: 'The Argonauts are heroes of a Greek myth.', Colchians: 'Colchians lived much later.', Romans: 'Romans came much later.' },
        'Homo erectus (some say Homo georgicus).', 'Look at the last clue.'),
      spot('dm-where-spot', 'd-where', 'Sandro', ['Dmanisi is in Colchis, on the Black Sea.', 'Five skulls were found there.', 'Stone tools were found too.'],
        0, 'Dmanisi is in Kvemo Kartli.', ['Dmanisi is in Rome.', 'Dmanisi is in Persia.'],
        'Dmanisi is in Kvemo Kartli, not on the coast.', 'Colchis is in the west. Is Dmanisi there?'),
      clues('dm-finds-clues', 'd-finds', 'Which animal is this? Its bones were found at Dmanisi.', ['It was a big cat.', 'It had very long front teeth.', 'Its teeth looked like swords.'],
        'A sabre-toothed cat', { 'A giraffe': 'Giraffes have long necks, not long teeth.', 'A sheep': 'Sheep were kept much later, by farmers.', 'A horse': 'The guide names sabre-toothed cats and giraffes.' },
        'Sabre-toothed cats: their bones were found at Dmanisi.', 'Sabre = a kind of sword.'),
    ]],
  ]);

// ---------- World 2: First Farmers' Village (Shulaveri-Shomu) ----------
const farmers = world('farmers', 'First Farmers\' Village', '🌾', 'h-art-village', '#6b8e23', 'Master Farmer',
  'It is about 6000 BC. People have stopped wandering. Visit the first farming village and find the oldest wine.', [
    ['A new way of life', 'What changed when people started farming?', [
      sort('fa-rev', 'n-revolution', 'Which are changes of the Neolithic Revolution?', ['Neolithic change', 'Not this change'], [
        ['Farming', 'Neolithic change', 'People started farming.'],
        ['Keeping animals', 'Neolithic change', 'People started keeping animals.'],
        ['Making pottery', 'Neolithic change', 'People started making pottery.'],
        ['Living in one place', 'Neolithic change', 'People started living in one place.'],
        ['Making bronze', 'Not this change', 'Bronze came later, in the Bronze Age.'],
        ['Making silver coins', 'Not this change', 'Coins came much later, in Colchis.'],
      ], 'Farming, animals, pottery, one place: the Neolithic Revolution.', 'Bronze and coins came much later.'),
      tap('fa-tap', 'm-east', 'Tap Shulaveri on the map.', 'shulaveri', 'Shulaveri is in Kvemo Kartli, in the east.', 'It is near Dmanisi, a little to the east.'),
      clues('fa-shu', 'n-shulaveri', 'Which culture is this?', ['It was in Kvemo Kartli.', 'It was about 6000 BC.', 'People lived in round houses of mud bricks.'],
        'Shulaveri-Shomu', { Dmanisi: 'Dmanisi is about 1.8 million years ago.', Kvatskhelebi: 'Kvatskhelebi is a Bronze Age village.', Colchis: 'Colchis was a kingdom, much later.' },
        'Shulaveri-Shomu: Kvemo Kartli, about 6000 BC, round mud-brick houses.', 'The first farming villages.'),
    ]],
    ['The village', 'Check the notes about the village.', [
      spot('fa-houses', 'n-shulaveri', 'Mariam', ['Shulaveri-Shomu was in Kvemo Kartli.', 'It was about 6000 BC.', 'People lived in houses cut into rock.', 'They had stone and bone tools, and pottery.'],
        2, 'People lived in round houses made of mud bricks.', ['People lived in tents.', 'People lived in stone castles.'],
        'Round houses made of mud bricks.', 'Uplistsikhe is cut into rock. What about Shulaveri-Shomu?'),
      match('fa-rev-match', 'n-revolution', 'Match each change to its key word.', [['Keeping animals', 'Domestication'], ['Living in one place', 'Settlement'], ['Clay jars and pots', 'Pottery'], ['Growing food', 'Farming']],
        'Domestication, settlement, pottery, farming: the key words.', 'Domestication is about animals.'),
      order('fa-wine', 'n-wine', 'How do we know about the oldest wine? Put it in order.', ['Pottery jars are found', 'Grape remains are found inside', 'This shows the earliest wine-making in Georgia'],
        'Jars → grape remains → the earliest wine-making.', 'First find the jar.', 'g-jar'),
    ]],
    ['The oldest wine', 'Be an artifact detective.', [
      clues('fa-wine-clues', 'n-wine', 'What did people make?', ['It comes from grapes.', 'Remains were found in pottery jars.', 'Georgia made it about 8,000 years ago.'],
        'Wine', { 'Olive oil': 'Olive oil was bought from the Greeks, much later.', Bronze: 'Bronze is made from copper and tin.', Bread: 'The guide talks about grape remains, so wine.' },
        'The earliest wine-making in Georgia, about 8,000 years ago.', 'Grapes go in, and…?', 'g-jar'),
      match('fa-jar', 'a-jar', 'Fill in the museum label for the Shulaveri-Shomu jar.', [['What is it?', 'A pottery jar'], ['When?', 'About 6000 BC'], ['Found inside', 'Remains of grape wine'], ['It tells us', 'Farming and the oldest wine-making']],
        'Jar, 6000 BC, grape wine remains: farming and the oldest wine-making in Georgia.', 'Think about the grapes.', 'g-jar'),
      sort('fa-artifacts', 'a-jar', 'Which facts are about the Shulaveri-Shomu jar?', ['The jar', 'The Dmanisi skull'], [
        ['About 6000 BC', 'The jar', 'The jar is from about 6000 BC.'],
        ['Remains of grape wine', 'The jar', 'Grape wine remains were found in jars.'],
        ['About 1.8 million years old', 'The Dmanisi skull', 'The skull is much older.'],
        ['Early humans left Africa', 'The Dmanisi skull', 'That is what the skull tells us.'],
      ], 'Jar: 6000 BC and wine. Skull: 1.8 million years and Africa.', 'Which one is about wine?'),
    ]],
  ]);

// ---------- World 3: Masters of Bronze ----------
const bronze = world('bronze', 'Masters of Bronze', '⚒️', 'h-art-furnace', '#b8860b', 'Bronze Master',
  'The Bronze Age begins. Visit a village, a fortress and a town in the rock. Then open a rich burial mound.', [
    ['Three places', 'Each place was built in its own way.', [
      sort('br-places', 'b-abuli', 'Sort the facts into the right place.', ['Kvatskhelebi', 'Abuli fortress', 'Uplistsikhe'], [
        ['Houses built close together', 'Kvatskhelebi', 'Kvatskhelebi was a village with houses close together.'],
        ['Shida Kartli', 'Kvatskhelebi', 'Kvatskhelebi is in Shida Kartli.'],
        ['Huge stones without mortar', 'Abuli fortress', 'Abuli has a Cyclopean wall.'],
        ['Javakheti', 'Abuli fortress', 'Abuli is in Javakheti.'],
        ['A town cut into rock', 'Uplistsikhe', 'Uplistsikhe is cut into rock.'],
        ['Near Gori', 'Uplistsikhe', 'Uplistsikhe is near Gori.'],
      ], 'Village, Cyclopean wall, town in the rock.', 'Mortar is the "glue" between stones.'),
      match('br-where', 'b-kvatskhelebi', 'Match each place to where it is.', [['Kvatskhelebi', 'Shida Kartli'], ['Abuli fortress', 'Javakheti'], ['Uplistsikhe', 'Near Gori']],
        'Kvatskhelebi in Shida Kartli, Abuli in Javakheti, Uplistsikhe near Gori.', 'Uplistsikhe is near a town, not a region.'),
      clues('br-upl', 'b-uplistsikhe', 'Which place is this?', ['It is near Gori.', 'It is a town.', 'It is cut into rock.'],
        'Uplistsikhe', { Kvatskhelebi: 'Kvatskhelebi is a village in Shida Kartli.', 'Abuli fortress': 'Abuli is built of huge stones.', Vani: 'Vani is a town of Colchis.' },
        'Uplistsikhe: a town cut into rock, near Gori.', 'Rooms in the rock…', 'h-uplistsikhe'),
    ]],
    ['Bronze', 'How did metal change life?', [
      order('br-bronze', 'b-bronze', 'Put it in order.', ['Copper + tin', 'Make bronze', 'Bronze tools are harder than stone', 'Metalworkers become important'],
        'Copper + tin = bronze. Harder tools. Important metalworkers.', 'Start with the two metals.'),
      spot('br-bronze-spot', 'b-bronze', 'Giorgi', ['Bronze = copper + tin.', 'Bronze tools were softer than stone ones.', 'Metalworkers became important.'],
        1, 'Bronze tools were harder than stone ones.', ['Bronze tools were made of gold.', 'Bronze tools were made of clay.'],
        'Harder than stone: that is why bronze was better.', 'Why would people want bronze?'),
      spot('br-abuli-spot', 'b-abuli', 'Ana', ['Abuli fortress is in Javakheti.', 'It is built with small mud bricks.', 'This is called a Cyclopean wall.'],
        1, 'It is built with huge stones without mortar.', ['It is cut into rock.', 'It is built of gold.'],
        'Huge stones without mortar: a Cyclopean wall.', 'Cyclopes were giants. Were the stones small?', 'h-abuli'),
      sort('br-kva', 'b-kvatskhelebi', 'Village, fortress or town?', ['Village', 'Fortress', 'Town in rock'], [
        ['Kvatskhelebi', 'Village', 'Kvatskhelebi was an Early Bronze Age village.'],
        ['Abuli', 'Fortress', 'Abuli is a fortress with a Cyclopean wall.'],
        ['Uplistsikhe', 'Town in rock', 'Uplistsikhe is a town cut into rock.'],
      ], 'Kvatskhelebi = village, Abuli = fortress, Uplistsikhe = town in rock.', 'Only one is a village.'),
      sort('br-upl-sort', 'b-uplistsikhe', 'Which facts are about Uplistsikhe?', ['Uplistsikhe', 'Not Uplistsikhe'], [
        ['Near Gori', 'Uplistsikhe', 'Uplistsikhe is near Gori.'],
        ['A town cut into rock', 'Uplistsikhe', 'That is Uplistsikhe.'],
        ['Huge stones without mortar', 'Not Uplistsikhe', 'That is Abuli fortress.'],
        ['In Javakheti', 'Not Uplistsikhe', 'Abuli is in Javakheti.'],
      ], 'Uplistsikhe: near Gori, a town cut into rock.', 'Rock or big stones?'),
    ]],
    ['The burial mound', 'Open a kurgan, carefully.', [
      clues('br-kurgan', 'b-kurgans', 'What is this?', ['It is a big hill of earth.', 'There is a grave under it.', 'Rich ones in Trialeti had gold and silver.'],
        'A kurgan', { 'A fortress': 'A fortress is for defence, not a grave.', 'A Greek colony': 'Greek colonies were on the coast.', 'A mud-brick house': 'Mud-brick houses were for living.' },
        'Kurgans are big burial mounds.', 'Burial = putting the dead in a grave.', 'h-art-kurgan'),
      sort('br-kurgan-sort', 'b-kurgans', 'What we found, and what it shows.', ['We found', 'It shows'], [
        ['Gold and silver objects in a kurgan', 'We found', 'Rich kurgans in Trialeti had gold and silver.'],
        ['Society had rich leaders', 'It shows', 'Rich graves show rich leaders.'],
        ['People believed in life after death', 'It shows', 'Treasure in a grave shows this belief.'],
      ], 'Evidence: gold and silver. It shows: rich leaders, life after death.', 'Which card can you see in the grave?'),
      match('br-cup', 'a-cup', 'Fill in the museum label for the Trialeti gold cup.', [['When?', 'Middle Bronze Age'], ['Where found?', 'In a kurgan'], ['Made of', 'Gold with coloured stones'], ['It shows', 'Rich leaders and skilled craftsmen']],
        'Middle Bronze Age, kurgan, gold with coloured stones: rich leaders, craftsmen and burial rituals.', 'It was found in a burial mound.', 'g-cup'),
      order('br-time', 'tl-order', 'Our timeline so far. Oldest first.', ['Early humans at Dmanisi', 'Shulaveri-Shomu farming villages', 'Bronze Age: Trialeti kurgans'],
        '1.8 million years ago → about 6000 BC → about 3500–1500 BC.', 'Dmanisi is the oldest of all.'),
      pick('br-cup-pick', 'a-cup', 'What does the Trialeti gold cup show?', 'Rich leaders, skilled craftsmen and burial rituals',
        { 'Farming and wine-making': 'That is the Shulaveri-Shomu jar.', 'Trade with the Greeks': 'That is the Greek amphora.', 'An alliance with Rome': 'That is the Stele of Vespasian.' },
        'Rich leaders, skilled craftsmen and burial rituals.', 'Who could own a gold cup?', 'g-cup'),
    ]],
  ]);

// ---------- World 4: Land of the Golden Fleece (Colchis and the Greeks) ----------
const colchis = world('colchis', 'Land of the Golden Fleece', '🐏', 'h-art-argo', '#1f7a8c', 'Argonaut',
  'Sail west to Colchis, by the Black Sea. Meet a myth, Greek traders, and a geographer with an idea.', [
    ['Find Colchis', 'First find the kingdom on the map.', [
      tap('co-region', 'c-kingdom', 'Tap Colchis on the map.', 'colchis', 'Colchis was in western Georgia, on the Black Sea coast.', 'West = left. Look for the green land by the sea.', REGIONS),
      spot('co-king-spot', 'c-kingdom', 'Keti', ['Colchis was a kingdom in eastern Georgia.', 'It was on the Black Sea coast.', 'Its main river was the Phasis (Rioni).'],
        0, 'Colchis was a kingdom in western Georgia.', ['Colchis was a kingdom in Persia.', 'Colchis was a city in Rome.'],
        'Colchis was in western Georgia, on the Black Sea coast.', 'Is the Black Sea in the east or the west?'),
      tap('co-sea', 'm-seas', 'Tap the Black Sea.', 'black-sea', 'The Black Sea is in the west.', 'It is on the left of the map.', SEAS),
      tap('co-river', 'm-rivers', 'Tap the Rioni (Phasis), the river of Colchis.', 'rioni', 'The Rioni (Phasis) flows to the Black Sea in Colchis.', 'It is in the west.', RIVERS),
      tap('co-phasis', 'm-west', 'Tap Phasis, the Greek town at the river mouth.', 'phasis', 'Phasis is on the coast, near Poti today.', 'Where the river meets the sea.'),
      tap('co-vani', 'm-west', 'Tap Vani, the town of rich gold jewellery.', 'vani', 'Vani is in Colchis, a little inland.', 'It is in the west, but not on the coast.'),
    ]],
    ['Myth and riches', 'A famous story and a rich kingdom.', [
      match('co-myth', 'c-fleece', 'Match the people of the Golden Fleece myth.', [['Jason', 'Sailed on the Argo'], ['Aeetes', 'King who kept the fleece'], ['Medea', 'His daughter who helped Jason']],
        'Jason sailed on the Argo. Aeetes kept the fleece. Medea helped Jason.', 'Medea is the king\'s daughter.', 'h-art-argo'),
      spot('co-myth-spot', 'c-fleece', 'Dato', ['Jason and the Argonauts sailed on the ship Argo.', 'King Aeetes kept the fleece.', 'Pompey helped Jason.'],
        2, 'His daughter Medea helped Jason.', ['Xerxes helped Jason.', 'Nobody helped Jason.'],
        'Medea, the daughter of King Aeetes, helped Jason.', 'Pompey is a Roman general, not from the myth.'),
      sort('co-rich', 'c-riches', 'What was Colchis rich in?', ['Colchis was rich in', 'Not from Colchis'], [
        ['Gold', 'Colchis was rich in', 'Colchis was rich in gold.'],
        ['Iron', 'Colchis was rich in', 'Colchis was rich in iron.'],
        ['Wood', 'Colchis was rich in', 'Colchis was rich in wood.'],
        ['Linen', 'Colchis was rich in', 'Colchis was rich in linen.'],
        ['Olive oil', 'Not from Colchis', 'Colchis bought olive oil from the Greeks.'],
      ], 'Gold, iron, wood and linen.', 'What did Colchis have to buy?'),
      clues('co-vani-clues', 'c-riches', 'Which town is this?', ['It was in Colchis.', 'It was an important town.', 'It is famous for rich gold jewellery.'],
        'Vani', { Mtskheta: 'Mtskheta was the capital of Kartli.', Gori: 'Uplistsikhe is near Gori.', Dmanisi: 'Dmanisi is famous for early human skulls.' },
        'Vani: an important town with rich gold jewellery.', 'Gold jewellery…', 'h-vani-gold'),
      clues('co-tetri', 'a-tetri', 'Which artifact is this?', ['It is made of silver.', 'It was made in Colchis.', 'People used it to buy and sell.'],
        'The Colchian tetri', { 'The Greek amphora': 'An amphora is a clay jar.', 'The Trialeti gold cup': 'The cup is gold, from a kurgan.', 'The Stele of Vespasian': 'The Stele is a stone.' },
        'The Colchian tetri: a silver coin made in Colchis.', 'Buy and sell = money.', 'g-tetri'),
      match('co-tetri-match', 'a-tetri', 'Fill in the museum label for the Colchian tetri.', [['What is it?', 'A silver coin'], ['Where made?', 'In Colchis'], ['It shows', 'A strong economy and trade'], ['Only an organised state…', '…can make its own money']],
        'A silver coin made in Colchis: a strong economy, trade, an organised state.', 'Money needs an organised state.', 'g-tetri'),
    ]],
    ['The Greeks arrive', 'Trade with the Greeks, and Strabo\'s explanation.', [
      match('co-col', 'c-colonies', 'Match each Greek colony to the town near it today.', [['Phasis', 'Poti'], ['Dioscurias', 'Sukhumi'], ['Gyenos', 'Ochamchire']],
        'Phasis (near Poti), Dioscurias (Sukhumi), Gyenos (Ochamchire).', 'Phasis has the same name as the river.'),
      clues('co-miletus', 'c-colonies', 'Where did most Greek colonists come from?', ['It is a Greek city.', 'Its name starts with M.', 'They came in the 6th century BC.'],
        'Miletus', { Rome: 'Rome is not Greek, and came later.', Persia: 'Persia is not Greek.', Mtskheta: 'Mtskheta was the capital of Kartli.' },
        'Mostly from Miletus, in the 6th century BC.', 'M… for Miletus.'),
      sort('co-trade', 'c-trade', 'What did Colchis sell, and what did it buy?', ['Colchis sold', 'Colchis bought'], [
        ['Wood', 'Colchis sold', 'Colchis sold wood.'],
        ['Linen', 'Colchis sold', 'Colchis sold linen.'],
        ['Honey', 'Colchis sold', 'Colchis sold honey.'],
        ['Wax', 'Colchis sold', 'Colchis sold wax.'],
        ['Wine', 'Colchis bought', 'Colchis bought wine, in amphorae.'],
        ['Olive oil', 'Colchis bought', 'Colchis bought olive oil, in amphorae.'],
        ['Pottery', 'Colchis bought', 'Colchis bought pottery.'],
        ['Jewellery', 'Colchis bought', 'Colchis bought jewellery.'],
      ], 'Sold: wood, linen, honey, wax. Bought: wine, olive oil, pottery, jewellery.', 'Wine and oil came in Greek jars.'),
      spot('co-trade-spot', 'c-trade', 'Nino', ['Colchis sold wood and linen.', 'Colchis sold honey and wax.', 'Colchis sold wine and olive oil to the Greeks.'],
        2, 'Colchis bought wine and olive oil from the Greeks.', ['Colchis sold gold coins to Rome.', 'Colchis bought wood from the Greeks.'],
        'Wine and olive oil came from the Greeks, in amphorae.', 'Who made the amphorae of wine?'),
      pick('co-amph', 'a-amphora', 'A Greek amphora is found in Colchis. What does it prove?', 'Trade between Greeks and Colchians',
        { 'Colchis was ruled by Persia': 'An amphora is about Greek trade.', 'Farming began here': 'The Shulaveri-Shomu jar shows farming.', 'Colchis made its own coins': 'The tetri shows that.' },
        'It was brought by Greek traders: it proves trade.', 'Who brought it?', 'g-amphora'),
      sort('co-amph-sort', 'a-amphora', 'Which facts are about the Greek amphora?', ['Greek amphora', 'Colchian tetri'], [
        ['A clay jar', 'Greek amphora', 'An amphora is a clay jar.'],
        ['For wine or olive oil', 'Greek amphora', 'Amphorae held wine or olive oil.'],
        ['Brought by Greek traders', 'Greek amphora', 'Greek traders brought them.'],
        ['A silver coin', 'Colchian tetri', 'The tetri is a silver coin.'],
        ['Made in Colchis', 'Colchian tetri', 'The tetri was made in Colchis.'],
      ], 'Amphora: Greek clay jar for wine or oil. Tetri: Colchian silver coin.', 'Clay or silver?'),
      order('co-steps', 's-steps', 'Before you read Source B: put the four steps in order.', ['Content', 'Origin', 'Reliability', 'Open questions'],
        'Content → Origin → Reliability → Open questions.', 'Start with what the source says.'),
      order('co-strabo', 's-strabo', 'Source B: put Strabo\'s explanation in order.', ['Mountain streams carry down gold', 'People catch it with fleecy sheepskins', 'The sheepskins shine with gold', 'This is where the story of the golden fleece comes from'],
        'Gold in streams → sheepskins catch it → the story of the golden fleece.', 'Start with the mountain streams.', 'h-art-fleece-river'),
      spot('co-strabo-spot', 's-strabo', 'Tamar', ['Source B was written by Strabo, a Greek geographer.', 'He says mountain streams carry down gold.', 'He saw it all himself.'],
        2, 'He writes "it is said": he heard stories.', ['He was a Persian king.', 'He wrote in AD 75 on a stone.'],
        '"It is said" and "they say": he reports stories he heard.', 'Look for "it is said" in Source B.'),
    ]],
  ]);

// ---------- World 5: The Great King's Court (Colchis and Persia) ----------
const persia = world('persia', 'The Great King\'s Court', '👑', 'h-persepolis', '#8b4513', 'Royal Envoy',
  'Travel to the Persian Empire, the biggest power of the time. Was Colchis ruled by Persia, or a free neighbour?', [
    ['The empire', 'Meet the biggest power of the time.', [
      clues('pe-empire', 'p-empire', 'Which power is this?', ['It was the biggest power of the time.', 'Its name starts with "Achaemenid".', 'Colchians sent gifts to it.'],
        'The Persian Empire', { Rome: 'Rome came later and is in the Rome world.', Colchis: 'Colchis sent the gifts.', Miletus: 'Miletus was a Greek city.' },
        'The Achaemenid Persian Empire was the biggest power of the time.', 'Achaemenid…'),
      clues('pe-xerxes', 'p-xerxes', 'Who is this king?', ['He was a king of Persia.', 'He led an army against Greece.', 'Colchian soldiers marched in his army in 480 BC.'],
        'Xerxes', { Pharnavaz: 'Pharnavaz was the first king of Kartli.', Aeetes: 'Aeetes is the king of Colchis in the myth.', Artag: 'Artag was a king of Kartli.' },
        'King Xerxes. Colchians marched in his army against Greece in 480 BC.', 'Think of 480 BC and Greece.'),
      clues('pe-objects', 'p-objects', 'Where were Persian-style gold and silver objects found?', ['Two places in Colchis.', 'One is famous for rich gold jewellery.', 'The other is Sairkhe.'],
        'Vani and Sairkhe', { 'Dmanisi and Shulaveri': 'Those are much older sites, in Kvemo Kartli.', 'Mtskheta and Armazi': 'Those are in Kartli.', 'Phasis and Gyenos': 'Those were Greek colonies.' },
        'Persian-style gold and silver were found at Vani and Sairkhe.', 'One of them is Vani.', 'h-phiale'),
    ]],
    ['Source A', 'Read what Herodotus wrote.', [
      match('pe-sources', 's-herodotus', 'Match each source to who wrote it.', [['Source A', 'Herodotus, about 430 BC'], ['Source B', 'Strabo, about AD 20'], ['Source C', 'Stele of Vespasian, AD 75']],
        'A = Herodotus, B = Strabo, C = the Stele of Vespasian.', 'A comes first: the oldest.'),
      spot('pe-gifts', 'p-gifts', 'Levan', ['Herodotus wrote Source A.', 'The Colchians sent gifts to Persia every year.', 'They sent a hundred boys and a hundred girls.'],
        1, 'The Colchians sent gifts to Persia every four years.', ['The Colchians sent gifts only once.', 'The Colchians sent gifts to Rome.'],
        'Source A: every four years.', 'How many years? Read Source A.'),
      match('pe-gifts-match', 'p-gifts', 'Match the facts from Source A.', [['How often?', 'Every four years'], ['What was sent?', '100 boys and 100 girls'], ['Sent to', 'Persia'], ['Written by', 'Herodotus']],
        'Every four years: 100 boys and 100 girls, to Persia. Herodotus wrote it.', 'A hundred of each.'),
      clues('pe-herodotus', 's-herodotus', 'Who wrote this?', ['"They did not pay a fixed tax."', '"Every four years they sent a hundred boys and a hundred girls."', 'He was a Greek historian, about 430 BC.'],
        'Herodotus', { Strabo: 'Strabo wrote Source B about gold and the fleece.', 'Leonti Mroveli': 'He wrote the story of Pharnavaz.', Vespasian: 'Vespasian is named on the Stele.' },
        'Herodotus, "Histories", about 430 BC: Source A.', 'A Greek historian…'),
    ]],
    ['The big question', 'Was Colchis ruled by Persia? Weigh the evidence.', [
      sort('pe-question', 'p-question', 'Which side does each piece of evidence support?', ['Ruled by Persia', 'A free neighbour'], [
        ['They sent gifts every four years', 'Ruled by Persia', 'Sending gifts again and again shows Persia was strong.'],
        ['Colchians marched in Xerxes\' army', 'Ruled by Persia', 'Fighting for the Persian king fits "ruled".'],
        ['They did not pay a fixed tax', 'A free neighbour', 'Ruled people paid a fixed tax.'],
        ['They set the gifts themselves', 'A free neighbour', 'They chose their own gifts.'],
        ['Beyond the Caucasus, people did not obey the Persians', 'A free neighbour', 'Source A says they did not obey.'],
      ], 'There is evidence for both sides. In the test, give one for each side.', 'Who decides the gifts?'),
      spot('pe-question-spot', 'p-question', 'Saba', ['Source A is by Herodotus.', 'The Colchians paid a fixed tax to Persia.', 'They sent gifts every four years.'],
        1, 'The Colchians did not pay a fixed tax.', ['The Colchians paid tax to Rome.', 'The Colchians never sent anything.'],
        'Source A: "did not pay a fixed tax".', 'Read the first line of Source A.'),
      match('pe-dates', 'tl-dates', 'Match the date to the event.', [['About 6000 BC', 'Shulaveri-Shomu villages'], ['6th century BC', 'Greek colonies'], ['480 BC', 'Colchians in Xerxes\' army']],
        'About 6000 BC farmers, 6th century BC Greeks, 480 BC Xerxes.', 'The bigger BC number is older.'),
      order('pe-xerxes-order', 'p-xerxes', 'Put these in order, oldest first.', ['Greek colonies on the coast (6th century BC)', 'Colchians in Xerxes\' army (480 BC)', 'Pharnavaz becomes king (about 300 BC)'],
        '6th century BC → 480 BC → about 300 BC.', 'The 6th century BC comes before 480 BC.'),
      pick('pe-empire-pick', 'p-empire', 'What was the biggest power of the time?', 'The Achaemenid Persian Empire',
        { Colchis: 'Colchis was a kingdom, not the biggest power.', Kartli: 'Kartli was a small kingdom.', Miletus: 'Miletus was a Greek city.' },
        'The Achaemenid Persian Empire.', 'It was an empire.'),
      pick('pe-objects-pick', 'p-objects', 'Persian-style gold and silver found in Colchis are evidence of…', 'Contact between Colchis and Persia',
        { 'Trade with Rome': 'They are Persian-style, not Roman.', 'The Golden Fleece': 'They are real objects, not a myth.', 'The first farmers': 'Farming started about 6000 BC.' },
        'Persian-style objects at Vani and Sairkhe show contact with Persia.', 'Persian style…', 'h-phiale'),
    ]],
  ]);

// ---------- World 6: The First King (Pharnavaz and Kartli) ----------
const kartli = world('kartli', 'The First King', '🏰', 'h-art-crown-king', '#9c27b0', 'Royal Historian',
  'Go east to Kartli, about 300 BC. Meet the first king. Then check his story like a real historian.', [
    ['The kingdom', 'Find Kartli and its capital.', [
      tap('ka-region', 'm-regions', 'Tap Kartli (Iberia) on the map.', 'kartli', 'Kartli (Iberia) was in eastern Georgia.', 'East = right. Not by the sea.', REGIONS),
      tap('ka-capital', 'm-east', 'Tap Mtskheta, the capital of Kartli.', 'mtskheta', 'Mtskheta was the capital of Kartli.', 'It is in the east, north of Dmanisi.'),
      match('ka-king', 'k-pharnavaz', 'Match the facts about Pharnavaz.', [['Pharnavaz', 'First king of Kartli'], ['Capital', 'Mtskheta'], ['Idol', 'Armazi'], ['When?', 'About 300 BC']],
        'First king of Kartli, about 300 BC, capital Mtskheta, idol Armazi.', 'Armazi was an idol.'),
    ]],
    ['The king\'s deeds', 'What did Pharnavaz do?', [
      clues('ka-who', 'k-pharnavaz', 'Who is this?', ['He was the first king of Kartli (Iberia).', 'He made Mtskheta his capital.', 'He put up the idol Armazi.'],
        'Pharnavaz', { Artag: 'Artag was the king Pompey defeated in 65 BC.', Aeetes: 'Aeetes is the king of Colchis in the myth.', Xerxes: 'Xerxes was a Persian king.' },
        'Pharnavaz, the first king of Kartli.', 'The first king…'),
      order('ka-deeds', 'k-azon', 'Put the story in order.', ['Pharnavaz defeats Azon', 'He divides the country into regions', 'Eristavis rule the regions'],
        'He defeated Azon, then divided the country into regions ruled by eristavis.', 'First he had to win.'),
      spot('ka-azon', 'k-azon', 'Elene', ['Pharnavaz was the first king of Kartli.', 'He defeated Pompey.', 'The regions were ruled by eristavis.'],
        1, 'He defeated Azon.', ['He defeated Xerxes.', 'He defeated Jason.'],
        'Pharnavaz defeated Azon. Pompey came much later, in 65 BC.', 'Pompey came in 65 BC.'),
    ]],
    ['Check the story', 'Can we trust everything in the story?', [
      clues('ka-mroveli', 'k-mroveli', 'Who wrote the story of Pharnavaz?', ['He wrote "The Life of the Kings".', 'He lived in the 11th century.', 'He wrote about 1,300 years after Pharnavaz.'],
        'Leonti Mroveli', { Herodotus: 'Herodotus wrote Source A.', Strabo: 'Strabo wrote Source B.', Vespasian: 'Vespasian is named on the Stele.' },
        'Leonti Mroveli, "The Life of the Kings", 11th century.', 'His first name is Leonti.', 'h-art-chronicle'),
      spot('ka-mroveli-spot', 'k-mroveli', 'Luka', ['The story comes from Leonti Mroveli.', 'He wrote it at the same time as Pharnavaz.', 'So it is partly a legend.'],
        1, 'He wrote it about 1,300 years later.', ['He wrote it in AD 75.', 'He wrote it in Rome.'],
        'About 1,300 years later. So it is partly a legend and we must check it.', 'The 11th century is long after 300 BC.'),
      sort('ka-history', 'k-azon', 'Who did what?', ['Pharnavaz', 'Eristavis'], [
        ['Defeated Azon', 'Pharnavaz', 'Pharnavaz defeated Azon.'],
        ['Made Mtskheta the capital', 'Pharnavaz', 'Pharnavaz made Mtskheta his capital.'],
        ['Ruled the regions', 'Eristavis', 'Eristavis ruled the regions.'],
      ], 'The king defeated Azon; eristavis ruled the regions.', 'An eristavi ruled one region.'),
    ]],
  ]);

// ---------- World 7: The Eagle and the Gate (Rome) ----------
const rome = world('rome', 'The Eagle and the Gate', '🦅', 'h-art-rome', '#b22222', 'Friend of Rome',
  'A great empire arrives from the west. Find out why Rome cared so much about a small kingdom in the mountains.', [
    ['Rome arrives', 'Pompey marches into Kartli.', [
      clues('ro-parthia', 'r-parthia', 'Who was Rome\'s big rival in the east?', ['It was an empire in the east.', 'Kartli was a buffer state between it and Rome.', 'Its name starts with P.'],
        'Parthia', { Colchis: 'Colchis was a small kingdom.', Miletus: 'Miletus was a Greek city.', Kartli: 'Kartli became Rome\'s ally.' },
        'Parthia was Rome\'s big rival in the east.', 'Read the last clue again.'),
      clues('ro-pompey', 'r-pompey', 'Who is this?', ['He was a Roman general.', 'He marched into Kartli in 65 BC.', 'He defeated King Artag.'],
        'Pompey', { Vespasian: 'Vespasian was an emperor, named on the Stele in AD 75.', Jason: 'Jason is a hero of the myth.', Pharnavaz: 'Pharnavaz was the first king of Kartli.' },
        'In 65 BC Pompey marched into Kartli and defeated King Artag.', 'A Roman general in 65 BC.'),
      order('ro-order', 'r-pompey', 'Put these in order, oldest first.', ['Pharnavaz becomes king (about 300 BC)', 'Pompey marches into Kartli (65 BC)', 'Stele of Vespasian (AD 75)'],
        'About 300 BC → 65 BC → AD 75.', 'BC comes before AD.'),
    ]],
    ['The Stele', 'Read the stone like a historian.', [
      match('ro-stele', 'a-stele', 'Fill in the museum label for the Stele of Vespasian.', [['What is it?', 'A stone with a Greek inscription'], ['When?', 'AD 75'], ['Where found?', 'Near Mtskheta'], ['It proves', 'The alliance of Kartli and Rome']],
        'A stone with a Greek inscription, AD 75, near Mtskheta: Kartli and Rome were allies.', 'An inscription is writing on stone.', 'g-stele'),
      clues('ro-stele-clues', 'a-stele', 'Which artifact is this?', ['It is made of stone.', 'It has a Greek inscription.', 'It is from AD 75 and was found near Mtskheta.'],
        'The Stele of Vespasian', { 'The Colchian tetri': 'The tetri is a silver coin.', 'The Greek amphora': 'An amphora is a clay jar.', 'The Dmanisi skull': 'The skull is bone, 1.8 million years old.' },
        'The Stele of Vespasian: stone, Greek inscription, AD 75.', 'Stone with writing…', 'g-stele'),
      spot('ro-source', 's-stele', 'Irakli', ['Source C is the Stele of Vespasian.', 'Vespasian destroyed the walls of the Iberians.', 'The king is called "friend of the Romans".'],
        1, 'Vespasian strengthened the walls for the king of the Iberians.', ['Vespasian built the Argo.', 'Vespasian made Pharnavaz king.'],
        'Source C: Vespasian strengthened these walls for Mithridates, king of the Iberians.', 'Would a friend destroy the walls?', 'g-stele'),
      sort('ro-primary', 's-stele', 'Primary or secondary? Look at the origin.', ['Primary (from the time)', 'Secondary (written later)'], [
        ['The Stele of Vespasian, AD 75', 'Primary (from the time)', 'It was made at the time, in AD 75.'],
        ['The story of Pharnavaz, written 1,300 years later', 'Secondary (written later)', 'Leonti Mroveli wrote it long after.'],
      ], 'From the time = primary. Written later = secondary.', 'Was it made at the time?'),
      pick('ro-friend', 'r-ally', 'What does "friend of Caesar and friend of the Romans" tell us?', 'Kartli and Rome were allies',
        { 'Kartli was at war with Rome': 'A "friend of the Romans" is not an enemy.', 'Caesar lived in Mtskheta': 'It is a title for the king of Kartli.', 'Kartli was ruled by Persia': 'The words are about Rome.' },
        'Kartli became a friend and ally of Rome.', 'Friends are on the same side.'),
      spot('ro-ally', 'r-ally', 'Ani', ['Pompey marched into Kartli in 65 BC.', 'The Stele shows that Kartli was Rome\'s enemy.', 'It was found near Mtskheta.'],
        1, 'The Stele shows that Kartli became a friend and ally of Rome.', ['The Stele shows that Kartli ruled Rome.', 'The Stele shows nothing.'],
        'The Stele proves the alliance between Kartli and Rome.', '"Friend of the Romans"…'),
    ]],
    ['Why the Caucasus mattered', 'Four reasons Rome wanted Kartli.', [
      tap('ro-darial', 'm-caucasus', 'Tap the Greater Caucasus mountains.', 'caucasus', 'The Greater Caucasus is in the north. The Darial Pass goes through it.', 'Mountains are in the north.', SEAS),
      tap('ro-pass', 'm-east', 'Tap the Darial Pass.', 'darial', 'The Darial Pass is a way through the Greater Caucasus.', 'Look in the mountains, north of Mtskheta.'),
      sort('ro-why', 'r-why', 'Which are reasons why Rome cared about Kartli?', ['Rome\'s reason', 'Not a reason'], [
        ['Mountain passes like Darial', 'Rome\'s reason', 'To stop attacks from the north.'],
        ['A buffer state against Parthia', 'Rome\'s reason', 'Kartli was between Rome and Parthia.'],
        ['Trade routes', 'Rome\'s reason', 'Trade routes are one of the reasons.'],
        ['Natural riches', 'Rome\'s reason', 'Natural riches are one of the reasons.'],
        ['To find the Golden Fleece', 'Not a reason', 'The fleece is a myth.'],
        ['To make the first wine', 'Not a reason', 'Wine-making began about 6000 BC.'],
      ], 'Passes, buffer state, trade routes, natural riches.', 'Which ones are real and useful to an empire?'),
      match('ro-why-match', 'r-why', 'Match each reason to what it means.', [['Darial Pass', 'Stop attacks from the north'], ['Buffer state', 'Between Rome and Parthia'], ['Trade routes', 'Ways for goods'], ['Natural riches', 'Useful things from the land']],
        'Four reasons: Darial, buffer state, trade routes, natural riches.', 'A buffer sits in between.'),
      match('ro-parthia-match', 'r-parthia', 'Match.', [['Rome\'s big rival in the east', 'Parthia'], ['A buffer state', 'Kartli'], ['Rome\'s general in 65 BC', 'Pompey']],
        'Parthia was the rival, Kartli the buffer, Pompey the general.', 'The rival starts with P, and so does the general.'),
    ]],
  ]);

// ---------- World 8: Map & Time Quest (Part A of the test, the timeline, source questions) ----------
const quest = world('quest', 'Map & Time Quest', '🗺️', 'g-map-states', '#2e7d32', 'Map Master',
  'The final quest before the mock tests. Mark everything on the map, put time in order, and master source questions.', [
    ['The map', 'Label the blank map, like Part A of the test.', [
      label('qu-west', 'm-west', 'Drag each name to its number on the map.', ['phasis', 'dioscurias', 'vani'],
        'Phasis and Dioscurias are on the coast. Vani is inland, in Colchis.', 'Dioscurias is further north on the coast.'),
      label('qu-east', 'm-east', 'Drag each name to its number on the map.', ['mtskheta', 'dmanisi', 'shulaveri', 'darial'],
        'Darial in the mountains, Mtskheta in the middle, Dmanisi and Shulaveri in the south.', 'Dmanisi is west of Shulaveri.'),
      label('qu-seas', 'm-seas', 'Name the two seas and the mountains.', ['black-sea', 'caspian-sea', 'caucasus'],
        'Black Sea in the west, Caspian Sea in the east, Greater Caucasus in the north.', 'Black = west.'),
      label('qu-regions', 'm-regions', 'Name the two kingdoms.', ['colchis', 'kartli'],
        'Colchis in the west, Kartli (Iberia) in the east.', 'Colchis is by the Black Sea.'),
      label('qu-rivers', 'm-rivers', 'Name the two rivers.', ['rioni', 'mtkvari'],
        'The Rioni (Phasis) in the west, the Mtkvari (Kura) in the east.', 'The Rioni flows into the Black Sea.'),
      tap('qu-caspian', 'm-seas', 'Tap the Caspian Sea.', 'caspian-sea', 'The Caspian Sea is in the east.', 'It is on the right of the map.', SEAS),
      tap('qu-kura', 'm-rivers', 'Tap the Mtkvari (Kura).', 'mtkvari', 'The Mtkvari (Kura) flows through the east.', 'It is in the east, near Mtskheta.', RIVERS),
      tap('qu-dioscurias', 'm-west', 'Tap Dioscurias.', 'dioscurias', 'Dioscurias is on the coast, at Sukhumi today.', 'It is the northern one on the coast.'),
      label('qu-mountains', 'm-caucasus', 'Find the mountains and the pass through them.', ['caucasus', 'darial'],
        'The Darial Pass goes through the Greater Caucasus.', 'The pass is a dot in the mountains.'),
      tap('qu-colchis', 'm-regions', 'Tap Colchis.', 'colchis', 'Colchis was in the west, on the Black Sea.', 'West, by the sea.', REGIONS),
    ]],
    ['The timeline', 'Put Georgia\'s past in order.', [
      order('qu-time1', 'tl-order', 'Oldest first.', ['Early humans at Dmanisi', 'Shulaveri-Shomu farming villages', 'Bronze Age: Trialeti kurgans', 'Greek colonies in Colchis'],
        '1.8 million years ago → 6000 BC → 3500–1500 BC → 6th century BC.', 'Dmanisi is the oldest of all.'),
      order('qu-time2', 'tl-order', 'Oldest first.', ['Colchians in Xerxes\' army', 'Pharnavaz becomes king', 'Pompey marches into Kartli', 'Stele of Vespasian'],
        '480 BC → about 300 BC → 65 BC → AD 75.', 'AD 75 is the newest.'),
      sort('qu-before', 'tl-order', 'Before or after Pharnavaz (about 300 BC)?', ['Before Pharnavaz', 'After Pharnavaz'], [
        ['Dmanisi', 'Before Pharnavaz', 'About 1.8 million years ago.'],
        ['Greek colonies', 'Before Pharnavaz', '6th century BC.'],
        ['Xerxes\' army', 'Before Pharnavaz', '480 BC.'],
        ['Pompey', 'After Pharnavaz', '65 BC.'],
        ['Stele of Vespasian', 'After Pharnavaz', 'AD 75.'],
      ], 'Bigger BC numbers are older.', '480 BC is older than 300 BC.'),
      match('qu-dates', 'tl-dates', 'Match the date to the event.', [['About 6000 BC', 'Shulaveri-Shomu'], ['6th century BC', 'Greek colonies'], ['480 BC', 'Xerxes\' army'], ['65 BC', 'Pompey']],
        '6000 BC farmers, 6th century BC Greeks, 480 BC Xerxes, 65 BC Pompey.', 'Pompey is the newest of these.'),
      spot('qu-dates-spot', 'tl-dates', 'Mate', ['About 1.8 million years ago: Dmanisi.', 'About 300 BC: Pharnavaz becomes king.', 'AD 75: Pompey marches into Kartli.'],
        2, 'AD 75: Stele of Vespasian.', ['AD 75: Greek colonies.', 'AD 75: Shulaveri-Shomu.'],
        'Pompey came in 65 BC. AD 75 is the Stele of Vespasian.', 'When did Pompey come?'),
    ]],
    ['Source questions', 'The four steps for every source.', [
      order('qu-steps', 's-steps', 'Put the four steps in order.', ['Content', 'Origin', 'Reliability', 'Open questions'],
        'Content → Origin → Reliability → Open questions.', 'Start with what the source says.'),
      match('qu-steps-match', 's-steps', 'Match each step to its question.', [['Content', 'What does the source say?'], ['Origin', 'Who made it, and when?'], ['Reliability', 'Was the author there?'], ['Open questions', 'Answer + 2 pieces of evidence']],
        'Content, Origin, Reliability, Open questions.', 'Origin = where it comes from.'),
    ]],
  ]);

export const adventure: Adventure = {
  worlds: [dmanisi, farmers, bronze, colchis, persia, kartli, rome, quest],
  parts: {
    phasis: { name: 'Phasis', job: 'A Greek colony on the coast, near Poti today.' },
    dioscurias: { name: 'Dioscurias', job: 'A Greek colony on the coast, Sukhumi today.' },
    vani: { name: 'Vani', job: 'An important town of Colchis, with rich gold jewellery.' },
    mtskheta: { name: 'Mtskheta', job: 'The capital of Kartli.' },
    dmanisi: { name: 'Dmanisi', job: 'The oldest early humans outside Africa were found here.' },
    shulaveri: { name: 'Shulaveri', job: 'The Shulaveri-Shomu farming villages, about 6000 BC.' },
    darial: { name: 'Darial Pass', job: 'A mountain pass through the Greater Caucasus.' },
    'black-sea': { name: 'Black Sea', job: 'The sea in the west.' },
    'caspian-sea': { name: 'Caspian Sea', job: 'The sea in the east.' },
    caucasus: { name: 'Greater Caucasus', job: 'The mountains in the north.' },
    colchis: { name: 'Colchis', job: 'The kingdom in the west, on the Black Sea.' },
    kartli: { name: 'Kartli (Iberia)', job: 'The kingdom in the east.' },
    rioni: { name: 'Rioni (Phasis)', job: 'The river of Colchis, in the west.' },
    mtkvari: { name: 'Mtkvari (Kura)', job: 'The river in the east.' },
  },
};
