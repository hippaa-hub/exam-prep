// Exam pack: Individuals & Societies, formative on Wednesday 2 December 2026 (monarchy and democracy).
// A small one-evening pack, asked for the day before the test. The test task has no text and no files,
// so every question here is the monarchy and democracy part of the first pack (the teacher's own decks
// for this unit): monarchy, democracy, and the four countries that are monarchies or democracies.
// Dictatorship and North Korea are left out. Nothing new was written.
import { conceptOf } from '../../content/types';
import type { Item, Pack, Topic } from '../../content/types';
import { argumentQuestions } from '../2026-11-18-societies/arguments';
import { s1 } from '../2026-11-18-societies/s1';
import { s2 } from '../2026-11-18-societies/s2';
import { s4 } from '../2026-11-18-societies/s4';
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

const topics = [build(s1), build(s2), countries];
const known = new Set(topics.flatMap((t) => t.items.flatMap((it) => [it.id, conceptOf(it)])));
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
  simple: only(simple),
  examples: only(examples),
  arguments: argumentQuestions.filter((a) => ['d-monarch-democratic', 'd-uk-both'].includes(a.id)),
  mocks: [
    {
      id: 'mock-1',
      title: 'Mock Test: monarchy and democracy',
      minutes: 30,
      partA: ['w-monarchy', 'w-abs-const', 'w-democracy', 'w-direct-rep', 'w-protects', 'w-uk-both'],
      partB: ['d-monarch-democratic'],
    },
  ],
  plan: [
    {
      day: -1, label: 'Monarchy, democracy and the four countries, then a short Mock Test',
      topics: ['S1', 'S2', 'S4'],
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
