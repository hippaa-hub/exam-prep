// Exam pack: History of Georgia (Grade 7), test on Tuesday 15 December 2026 at 11:15.
// Jenia (5 Dec): "create app only with this material, covering only this material, make it fun".
// The only source is the teacher's Revision Guide (Grade7_Revision_Guide.docx, 6 pages): the timeline, the seven
// topics and their key words, the map to know, the six artifacts, Sources A–C with the four steps, and the
// eight "Practise these questions". Pictures: the guide's own (g-*) and the Georgia Time Machine app's (h-*).
// A daily journey like the science pack: clues → learn → today's world → explain it; mocks on the last two days.
import type { Item, Pack, Topic } from '../../content/types';
import { adventure } from './adventure';
import { topics, written } from './items';
import { lessons } from './lessons';
import { mocks } from './mocks';
import { examples, simple } from './why';

/** The picture shown after she answers, for each thing to know. */
const photoOf: Record<string, string> = {
  'd-where': 'h-dmanisi-site', 'd-oldest': 'g-skull', 'd-erectus': 'h-art-hominin', 'd-skull5': 'h-art-five-skulls', 'd-care': 'h-art-care',
  'd-finds': 'h-art-sabretooth', 'a-skull': 'g-skull',
  'n-revolution': 'h-art-wheat', 'n-shulaveri': 'h-art-village', 'n-wine': 'g-jar', 'a-jar': 'g-jar',
  'b-kvatskhelebi': 'h-art-valley-village', 'b-abuli': 'h-abuli', 'b-uplistsikhe': 'h-uplistsikhe', 'b-bronze': 'h-art-furnace', 'b-kurgans': 'h-art-kurgan', 'a-cup': 'g-cup',
  'c-kingdom': 'h-rioni', 'c-riches': 'h-vani-gold', 'c-fleece': 'h-art-argo', 'c-colonies': 'h-art-greek-ships', 'c-trade': 'g-amphora',
  'a-tetri': 'g-tetri', 'a-amphora': 'g-amphora', 's-strabo': 'h-art-fleece-river',
  'p-empire': 'h-persepolis', 'p-gifts': 'h-art-gift', 'p-xerxes': 'h-art-soldier', 'p-objects': 'h-phiale', 'p-question': 'h-art-between', 's-herodotus': 'h-art-gift',
  'k-pharnavaz': 'h-art-crown-king', 'k-azon': 'h-art-allies', 'k-mroveli': 'h-art-chronicle',
  'r-parthia': 'h-art-buffer', 'r-pompey': 'h-art-rome', 'r-ally': 'g-stele', 'r-why': 'h-darial', 'a-stele': 'g-stele', 's-stele': 'g-stele',
  'm-seas': 'g-map-states', 'm-caucasus': 'h-darial', 'm-regions': 'g-map-states', 'm-rivers': 'g-map-states', 'm-west': 'g-map-states', 'm-east': 'g-map-states',
  'tl-order': 'h-art-ages', 'tl-dates': 'h-art-ages', 's-steps': 'h-art-inscription',
};

const complete = (t: Topic): Topic => ({
  ...t,
  items: [...t.items, ...(written[t.id] ?? [])].map((it): Item => {
    const photo = it.concept ? photoOf[it.concept] : undefined;
    return photo ? { ...it, photo } : it;
  }),
});

export const pack: Pack = {
  id: '2026-12-15-history',
  subject: 'History',
  title: 'History of Georgia: the December test',
  date: '2026-12-15',
  criteria: ['Maps', 'Artifacts', 'Written sources', 'Open questions'],
  topics: topics.map(complete),
  simple,
  examples,
  mocks,
  journey: true,
  // Jenia (5 Dec): the lesson first, before any questions; and the last day before the test is free.
  lessonFirst: true,
  // 49 things to know (science has 29), so a few more clues each day to keep them all fresh.
  clues: { day: 15, mock: 24 },
  adventure,
  lessons,
  // Monday (the free day): cards with the guide's "Practise these questions" and answers in the guide's exact sentences
  // (Jenia, 5 Dec). Only for reading: not marked, not part of the ring.
  review: {
    title: 'The guide\'s questions, with answers',
    intro: 'The 8 "Practise these questions" from your Revision Guide. The answers are the guide\'s own words. Say your answer, open the card, then mark it: I knew it, or Not yet.',
    items: [
      { q: 'Why is Dmanisi important for the history of the whole world?',
        a: 'Archaeologists found skulls and bones about 1.8 million years old. They are the oldest early humans found outside Africa.\nDmanisi skull: shows early humans left Africa and reached the Caucasus.' },
      { q: 'Name two changes of the Neolithic Revolution. Give an example from Shulaveri-Shomu.',
        a: 'Neolithic Revolution: people started farming, keeping animals, making pottery and living in one place.\nShulaveri-Shomu culture (Kvemo Kartli, about 6000 BC): round houses made of mud bricks, stone and bone tools, pottery.\nPottery jars with grape remains show the earliest wine-making in Georgia (about 8,000 years ago).' },
      { q: 'Why were bronze tools better than stone tools? What can kurgans tell us?',
        a: 'Bronze = copper + tin. Bronze tools and weapons were harder than stone ones. Metalworkers became important.\nKurgans are big burial mounds. Rich kurgans in Trialeti had gold and silver objects, like the Trialeti gold cup. They show that society had rich leaders and believed in life after death.' },
      { q: 'What did Colchis sell to the Greeks, and what did it buy?',
        a: 'Colchis sold wood, linen, honey and wax and bought wine, olive oil (in amphorae), pottery and jewellery.' },
      { q: 'Was Colchis ruled by Persia? Give one piece of evidence for each side.',
        a: 'Herodotus wrote that Colchians sent gifts to Persia every four years: 100 boys and 100 girls (see Source A).\nColchian soldiers marched in the army of King Xerxes against Greece (480 BC).\nSource A: "The Colchians and their neighbours up to the Caucasus mountains did not pay a fixed tax. Instead, they brought gifts which they set for themselves."\nBig question: was Colchis ruled by Persia, or a free neighbour that showed respect?' },
      { q: 'How does Strabo explain the Golden Fleece myth?',
        a: 'Source B: "In the land of the Soanes [the Svans], it is said that mountain streams carry down gold. The people catch the gold with troughs full of holes and with fleecy sheepskins. This, they say, is where the story of the golden fleece comes from."' },
      { q: 'Why should historians be careful with the story of Pharnavaz?',
        a: 'His story comes from Leonti Mroveli ("The Life of the Kings", 11th century), written about 1,300 years later. So it is partly a legend and we must check it carefully.' },
      { q: 'What does "friend of Caesar and friend of the Romans" tell us? Why did Rome want this friendship?',
        a: 'The Stele of Vespasian (AD 75) shows that Kartli became a friend and ally of Rome (see Source C).\nWhy Rome cared: mountain passes like Darial (to stop attacks from the north), Kartli as a buffer state between Rome and Parthia, trade routes and natural riches.' },
    ],
  },
  plan: [
    { day: -10, label: 'Learn about Dmanisi, then The First Travellers', topics: ['D'], extras: [{ kind: 'play', world: 'dmanisi', title: 'The First Travellers' }] },
    { day: -9, label: 'Learn about the first farmers, then their village', topics: ['N'], extras: [{ kind: 'play', world: 'farmers', title: 'First Farmers\' Village' }] },
    { day: -8, label: 'Learn about the Bronze Age, then Masters of Bronze', topics: ['B'], extras: [{ kind: 'play', world: 'bronze', title: 'Masters of Bronze' }] },
    { day: -7, label: 'Learn about Colchis and the Greeks, then the Land of the Golden Fleece', topics: ['C'], extras: [{ kind: 'play', world: 'colchis', title: 'Land of the Golden Fleece' }] },
    { day: -6, label: 'Learn about Colchis and Persia, then the Great King\'s Court', topics: ['P'], extras: [{ kind: 'play', world: 'persia', title: 'The Great King\'s Court' }] },
    { day: -5, label: 'Learn about Pharnavaz, then The First King', topics: ['K'], extras: [{ kind: 'play', world: 'kartli', title: 'The First King' }] },
    { day: -4, label: 'Learn about Rome, then The Eagle and the Gate', topics: ['R'], extras: [{ kind: 'play', world: 'rome', title: 'The Eagle and the Gate' }] },
    { day: -3, label: 'The map, the timeline and source questions: the Map & Time Quest', topics: ['MAP', 'Q'], extras: [{ kind: 'play', world: 'quest', title: 'Map & Time Quest' }] },
    { day: -2, label: 'Final mission: a mock test', mock: 'mock-1' },
    { day: -1, label: 'Free day: read the guide\'s questions and answers', rest: true },
  ],
  examTips: [
    {
      title: 'The test: four parts',
      points: [
        'Maps: find the seas, the Greater Caucasus, Colchis and Kartli, the two rivers and the seven places.',
        'Artifacts: for each one say what it is, where and when it is from, and what it tells us.',
        'Written sources: Content, Origin, Reliability, then the open question with 2 pieces of evidence.',
        'Open questions: give your answer, then prove it with 2 pieces of evidence (a fact, an artifact or a source).',
        'Learn the key words and the order of the timeline.',
      ],
    },
    {
      title: 'Picture credits',
      points: [
        'Maps and artifact pictures marked as the guide\'s: from the teacher\'s Revision Guide.',
        'Painted pictures: illustrations made with AI for this app, not photos of real objects.',
        "Abuli Fortress 2: Kojima Yasuhiro, CC BY 4.0, Wikimedia Commons.",
        "Darial Gorge, Terek Valley, Georgia: Vyacheslav Argenberg, CC BY 4.0, Wikimedia Commons.",
        "Dmanisi excavation site (2007): Georgian National Museum, CC BY-SA 3.0, Wikimedia Commons.",
        "Bas Reliefs of Tribute Bearers, Persepolis, Iran (4693735854): A.Davey from Portland, Oregon, EE UU, CC BY 2.0, Wikimedia Commons.",
        "Phiale (drinking bowl), Iran, Achaemenid Period, 521-330 BC, silver with gold overlays - Museum of Fine Arts, Boston - DSC02826: Daderot, CC0, Wikimedia Commons.",
        "Rioni river in Kutaisi: infinette from San Francisco, USA, CC BY 2.0, Wikimedia Commons.",
        "Mtskhet stella - Greek text: P. Uvarova, Public domain, Wikimedia Commons.",
        "Uplistsikhe view: EvgenyGenkin, CC BY-SA 3.0, Wikimedia Commons.",
        "Ancient gold objects from Vani, Georgia: https://www.flickr.com/photos/rosemania/, CC BY 2.0, Wikimedia Commons.",
      ],
    },
  ],
  examMorning: {
    title: 'Before you go: the last things to remember',
    points: [
      'Dmanisi 1.8 million years → Shulaveri-Shomu 6000 BC → Bronze Age → Greek colonies → Xerxes 480 BC → Pharnavaz 300 BC → Pompey 65 BC → Stele AD 75.',
      'West: Black Sea, Colchis, Rioni (Phasis), Phasis, Dioscurias, Vani. East: Kartli, Mtkvari (Kura), Mtskheta, Dmanisi, Shulaveri. North: Darial Pass.',
      'Every artifact: What is it? Where and when? What does it tell us?',
      'Every source: Content, Origin, Reliability, Open question + 2 pieces of evidence.',
      'Good luck! 🍀',
    ],
  },
};
