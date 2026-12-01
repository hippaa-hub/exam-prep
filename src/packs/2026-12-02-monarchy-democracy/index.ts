// Exam pack: Individuals & Societies, formative on Wednesday 2 December 2026 (monarchy and democracy).
// A small one-evening pack, asked for the day before the test. The test task has no text and no files,
// so every question here is the monarchy and democracy part of the first pack (the teacher's own decks
// for this unit): monarchy, democracy, and the four countries that are monarchies or democracies.
// Also from that pack: head of state and head of government, the monarchy and democracy part of
// "comparing the systems", and the glossary words about monarchy and democracy (optional Part 2).
// Dictatorship and North Korea are left out. Nothing new was written.
import { conceptOf } from '../../content/types';
import type { Item, Pack, Topic } from '../../content/types';
import { argumentQuestions } from '../2026-11-18-societies/arguments';
import { g2 } from '../2026-11-18-societies/g2';
import { glossary, glossaryExamples, glossaryOffSlides, glossarySimple } from '../2026-11-18-societies/glossary';
import { s1 } from '../2026-11-18-societies/s1';
import { s2 } from '../2026-11-18-societies/s2';
import { s4 } from '../2026-11-18-societies/s4';
import { s5 } from '../2026-11-18-societies/s5';
import { examples, meanings, simple, whyNot } from '../2026-11-18-societies/why';
import { written } from '../2026-11-18-societies/written';

const GROUP = 'The four countries';

const finish = (it: Item): Item => {
  let out = it;
  if (out.type === 'table') out = { ...out, group: GROUP };
  if (out.id === 's4-q-two-mon') out = { ...out, prompt: 'Which two of these countries are constitutional monarchies and democracies?' };
  if ((out.type === 'choice' || out.type === 'pair') && whyNot[out.id]) out = { ...out, whyNot: whyNot[out.id] };
  return out;
};

const build = (t: Topic, keep: (it: Item) => boolean = () => true): Topic => ({
  ...t,
  items: [...t.items, ...(written[t.id] ?? [])].filter(keep).map(finish),
});

const countries: Topic = {
  ...build(s4, (it) => conceptOf(it) !== 's4-north-korea'),
  title: 'The four countries',
  short: 'Four countries',
};

/** Head of state and head of government: the pair a monarchy question needs. */
const heads: Topic = {
  ...build(g2, (it) => conceptOf(it) === 'g2-head-of-state-government'),
  title: 'Head of state and head of government',
  short: 'Heads',
};

/** Comparing the systems, without the dictatorship questions and without the three-systems table. */
const COMPARE = [
  's5-flow-mon', 's5-flow-dem', 's5-sys-top', 's5-sys-people',
  's5-sys-adv-cm', 's5-sys-adv-am', 's5-q-def', 's5-q-both', 's5-q-warning', 's5-q-questions', 's5-q-dem-dis',
  's5-q-cm-dis', 's5-q-shape', 's5-q-most', 's5-q-opposition', 'w-both',
];
const compared: Topic = {
  ...build(s5, (it) => COMPARE.includes(it.id)),
  title: 'Monarchy and democracy compared',
  short: 'Compared',
};
// Two questions whose own group stayed behind with the table join the big ideas.
compared.items = compared.items.map((it) =>
  (['s5-q-most', 's5-q-opposition'].includes(it.id) ? { ...it, concept: 's5-big-ideas' } : it));

/** The glossary words about monarchy and democracy that are on the slides. */
const WORDS = [
  'citizen', 'voter', 'monarch', 'king-queen', 'emperor', 'royal-family', 'prime-minister', 'president', 'mp',
  'representative', 'opposition', 'candidate', 'parliament', 'house-of-commons', 'house-of-lords', 'national-diet',
  'consultative-council', 'palace', 'monarchy', 'absolute-monarchy', 'constitutional-monarchy', 'head-of-state',
  'head-of-government', 'democracy', 'direct-democracy', 'representative-democracy', 'republic', 'hereditary',
  'succession', 'abdication', 'election', 'free-fair-election', 'competitive-election', 'referendum',
  'popular-initiative', 'rights', 'freedom', 'freedom-of-speech', 'rule-of-law', 'accountability', 'majority',
  'minority', 'constitution', 'sovereign',
].map((id) => `v1-${id}`);
const words = glossary.filter((word) => WORDS.includes(word.id) && !glossaryOffSlides.includes(word.id));

const topics = [build(s1), build(s2), countries, heads, compared];
const known = new Set([...topics.flatMap((t) => t.items), ...words].flatMap((it) => [it.id, conceptOf(it)]));
const only = <T,>(byId: Record<string, T>): Record<string, T> =>
  Object.fromEntries(Object.entries(byId).filter(([id]) => known.has(id)));

export const pack: Pack = {
  id: '2026-12-02-monarchy-democracy',
  subject: 'Individuals & Societies',
  title: 'Monarchy and Democracy',
  date: '2026-12-02',
  criteria: ['A: knowing and understanding', 'D: thinking critically'],
  topics,
  meanings,
  simple: only({ ...simple, ...glossarySimple }),
  examples: only({ ...examples, ...glossaryExamples }),
  glossary: words,
  arguments: argumentQuestions.filter((a) => ['d-monarch-democratic', 'd-uk-both'].includes(a.id)),
  mocks: [
    {
      id: 'mock-1',
      title: 'Mock Test: monarchy and democracy',
      minutes: 30,
      partA: ['w-monarchy', 'w-abs-const', 'w-democracy', 'w-direct-rep', 'w-protects', 'w-heads', 'w-both'],
      partB: ['d-monarch-democratic'],
    },
  ],
  plan: [
    {
      day: -1, label: 'Monarchy, democracy and the four countries, then a short Mock Test',
      topics: ['S1', 'S2', 'S4', 'G2', 'S5'],
      extras: [{ kind: 'table', group: GROUP }],
      mock: 'mock-1',
    },
  ],
  examTips: [
    {
      title: 'Part A: knowing and understanding',
      points: [
        'Write definitions in full sentences, and use the key terms accurately.',
        'When a question says "explain", give more than one reason.',
        'Add a country example: the United Kingdom, Japan, Saudi Arabia or Switzerland.',
        'Watch the pairs: absolute and constitutional monarchy, direct and representative democracy.',
      ],
    },
    {
      title: 'Part B: thinking critically',
      points: [
        'Give one clear argument, one country example, and one other point of view.',
        'Remember: a country can be both a monarchy and a democracy.',
        'Finish with a clear conclusion.',
      ],
    },
  ],
};
