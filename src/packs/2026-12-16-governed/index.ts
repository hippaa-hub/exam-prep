// Exam pack: Individuals & Societies, summative test "How Are Societies Governed?", Wednesday 16 December 2026, 5:00 PM.
// The test task lists only the topics (democracy, monarchy, dictatorship, their characteristics, how power is
// distributed). The material: the revision handout and the three lesson decks (Democracy: Who Has the Power to
// Decide?, Monarchy: Who Inherits Power?, Dictatorship: Who Controls the Power?).
// The monarchy, democracy, dictatorship, five-countries and comparing topics are re-used from the first pack
// (same unit, same teacher). New here: the three lessons' own content (D3, M2, X5), and on exam day the teacher's
// 47 exit-ticket, reflection, detective and debate questions as cards to read (`review`).
import { conceptOf } from '../../content/types';
import type { ArgumentItem, Item, Pack, Topic } from '../../content/types';
import { argumentQuestions } from '../2026-11-18-societies/arguments';
import { g2 } from '../2026-11-18-societies/g2';
import { s1 } from '../2026-11-18-societies/s1';
import { s2 } from '../2026-11-18-societies/s2';
import { s3 } from '../2026-11-18-societies/s3';
import { s4 } from '../2026-11-18-societies/s4';
import { s5 } from '../2026-11-18-societies/s5';
import { examples as oldExamples, meanings, simple as oldSimple, whyNot } from '../2026-11-18-societies/why';
import { written } from '../2026-11-18-societies/written';
import { d3 } from './d3';
import { m2 } from './m2';
import { reviewItems } from './review';
import { examples, simple } from './why';
import { x5 } from './x5';

const finish = (it: Item): Item =>
  ((it.type === 'choice' || it.type === 'pair') && !it.whyNot && whyNot[it.id] ? { ...it, whyNot: whyNot[it.id] } : it);

const build = (t: Topic, keep: (it: Item) => boolean = () => true): Topic => ({
  ...t,
  items: [...t.items, ...(written[t.id] ?? [])].filter(keep).map(finish),
});

/** Head of state and head of government: the pair a monarchy question needs. */
const heads: Topic = {
  ...build(g2, (it) => conceptOf(it) === 'g2-head-of-state-government'),
  title: 'Head of state and head of government',
  short: 'Heads',
};

const topics = [build(s1), build(s2), m2, d3, heads, build(s3), x5, build(s4), build(s5)];
const known = new Set(topics.flatMap((t) => t.items).flatMap((it) => [it.id, conceptOf(it)]));
const only = <T,>(byId: Record<string, T>): Record<string, T> =>
  Object.fromEntries(Object.entries(byId).filter(([id]) => known.has(id)));

/** The lessons' own debatable questions, for the Argument Builder and the mock. */
const newArguments: ArgumentItem[] = [
  {
    id: 'dx-democracy-fair',
    prompt: 'Is democracy always fair? 70% of citizens vote for a law that stops a minority from expressing its opinions.',
    example: 'No, democracy is not automatically fair. Majority rule is how democracies make decisions, and 70% is a clear majority. But this law takes away the minority\'s freedom of speech, which is a basic right. A democracy also needs a constitution, independent courts, human rights and the rule of law, so that a majority cannot remove the rights of smaller groups. Someone might say the majority decided, so it is democratic. However, if rights are not protected, the minority has no safe way to disagree. So a fair democracy is majority rule plus protected rights for everyone.',
  },
  {
    id: 'dx-strong-rule',
    prompt: 'Can a country develop and stay stable without political freedom? Test the arguments for strong rule.',
    example: 'Some people say strong rule gives faster decisions, stability and quick big projects. But we must test these claims. Who checks the leader\'s decisions? What happens if a decision is harmful? In Stalin\'s Soviet Union and in Chile under Pinochet, people who disagreed were punished, and mistakes could not be corrected peacefully. Economic development is not the same as freedom. Without political freedom, citizens cannot remove a bad government peacefully. So stability without freedom is risky, and claims of stability must be judged with evidence.',
  },
  {
    id: 'dx-compare-abs-dict',
    prompt: 'Compare an absolute monarchy and a dictatorship. How are they similar, and how are they different?',
    example: 'Both systems concentrate power in one person or a small group, and in both citizens cannot vote the ruler out. In Saudi Arabia the king makes the laws; in North Korea one leader and one party control everything. However, an absolute monarch gets power by birth and tradition, while a dictator usually takes power by force, a coup or controlled elections, like Pinochet in Chile in 1973. In contrast to a monarchy, a dictatorship often depends on the army, censorship and fear. So they are similar in how much power the ruler holds, but different in how that power is gained.',
  },
];
const KEEP = ['d-monarch-democratic', 'd-uk-both', 'd-north-korea', 'd-most-power', 'd-fairest'];

export const pack: Pack = {
  id: '2026-12-16-governed',
  subject: 'Individuals & Societies',
  title: 'How Are Societies Governed? The summative test',
  date: '2026-12-16',
  criteria: ['A: knowing and understanding', 'D: thinking critically'],
  topics,
  // 36 things to know in three days: slightly longer rounds, so finishing the last day can fill the ring to 95%.
  sizes: { round: 18, lastDay: 22 },
  meanings,
  simple: { ...only(oldSimple), ...simple },
  examples: { ...only(oldExamples), ...examples },
  arguments: [...argumentQuestions.filter((a) => KEEP.includes(a.id)), ...newArguments],
  mocks: [
    {
      id: 'mock-1',
      title: 'Mock Test: the teacher\'s exit tickets',
      minutes: 45,
      partA: [
        'w-democracy', 'd3-dr-w', 'd3-pr-w', 'd3-pp-w', 'd3-ac-w',
        'w-monarchy', 'm2-fl-w', 'm2-fa-w',
        'x5-df-w', 'x5-gn-w', 'x5-kp-w', 'x5-cs-w', 'w-dem-dict', 'x5-wm-w',
      ],
      partB: ['dx-compare-abs-dict', 'd-monarch-democratic', 'dx-democracy-fair'],
    },
  ],
  plan: [
    {
      day: -3, label: 'Monarchy and democracy: the systems, the kinds and the detective files',
      topics: ['S1', 'S2', 'M2', 'D3', 'G2'],
      extras: [{ kind: 'game', game: 'this-or-that' }],
    },
    {
      day: -2, label: 'Dictatorship: how power is gained and kept, the forms and the cases, and the five countries',
      topics: ['S3', 'X5', 'S4'],
      extras: [{ kind: 'table', group: 'The five countries' }],
    },
    {
      day: -1, label: 'Comparing the systems, a mixed round, then the Mock Test',
      topics: ['S5'],
      extras: [{ kind: 'argument' }],
      mock: 'mock-1',
    },
  ],
  // Exam day (the test is at 5 PM): the teacher's own questions as cards to read, after the warm-up.
  review: {
    title: 'The teacher\'s own questions, with answers',
    intro: 'Every exit ticket, reflection, detective case and debate question from the three lessons. Say your answer, open the card, then mark it: I knew it, or Not yet.',
    items: reviewItems,
  },
  examTips: [
    {
      title: 'Part A: knowing and understanding',
      points: [
        'Write definitions in full sentences and use the key terms: concentrated, accountable, hereditary, constitution.',
        'Identify: name it. Describe: say what it is. Explain: give the reason ("because…").',
        'Compare: give similarities AND differences ("Both… However, in contrast…").',
        'Add a country example: UK, Japan, Saudi Arabia, Switzerland, USA, France, Malaysia, Chile, North Korea.',
      ],
    },
    {
      title: 'Part B: thinking critically',
      points: [
        'Evaluate: "On one hand… On the other hand… Overall…".',
        'Justify: give your opinion with reasons and evidence ("I believe this because…").',
        'Remember: elections alone do not make a democracy; a constitutional monarchy can be a democracy.',
        'Absolute monarchy and dictatorship both concentrate power; the difference is how power is gained.',
      ],
    },
  ],
  examMorning: {
    title: 'Before the test at 5 PM: the last things to remember',
    points: [
      'Democracy: power belongs to the people. Free and fair elections, rights, rule of law, accountability.',
      'Absolute monarchy: the monarch rules. Constitutional monarchy: the monarch reigns, an elected government rules.',
      'Dictatorship: power concentrated, unaccountable, kept by force or fear. Gained by coup, crisis, backsliding or revolution.',
      'Detective clues: who holds power? How are leaders chosen? Can people criticise? Can power be checked?',
      'Good luck! 🍀',
    ],
  },
};
