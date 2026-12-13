// Exam pack: Spanish (Phase 1), Unit 2 "¿Quién eres?" summative, Friday 18 December 2026 at 1:30 PM.
// The second of the two summatives in the revision guide "Summatives (A, C)" (listening and speaking).
// Everything from the Tuesday pack (the guide), plus the formative pack's topics that the guide also asks for
// (name and age, SER, TENER, family, masculine and feminine). "Me parezco a" is not in the guide, so it is left out.
import { conceptOf } from '../../content/types';
import type { Pack } from '../../content/types';
import { topics as habla } from '../2026-12-14-habla/items';
import { examples as hablaExamples, simple as hablaSimple } from '../2026-12-14-habla/why';
import { examMorning, examTips, review } from '../2026-12-15-summative/guide';
import { topics as guide } from '../2026-12-15-summative/items';
import { examples, simple } from '../2026-12-15-summative/why';

const topics = [...guide, ...habla.filter((t) => t.id !== 'PAR')];
const known = new Set(topics.flatMap((t) => t.items.flatMap((it) => [it.id, conceptOf(it)])));
const only = <T,>(byId: Record<string, T>): Record<string, T> => Object.fromEntries(Object.entries(byId).filter(([k]) => known.has(k)));

export const pack: Pack = {
  id: '2026-12-18-summative',
  subject: 'Spanish',
  title: 'Unit 2 summative (Friday): listening and speaking',
  date: '2026-12-18',
  time: '13:30',
  language: 'es-ES',
  criteria: ['A: listening', 'C: speaking'],
  topics,
  simple: only({ ...hablaSimple, ...simple }),
  examples: only({ ...hablaExamples, ...examples }),
  sizes: { round: 20, lastDay: 25 },
  plan: [
    { day: -3, label: 'Listening and the new words: Texts 1 and 2, short sentences, SER and TENER', topics: ['TXT1', 'TXT2', 'OIR', 'PAL', 'GRAM'] },
    { day: -2, label: 'Speaking: you, your family, SER and TENER, -o and -a, presenting two people', topics: ['YO', 'SER', 'TENER', 'FAM', 'DESC', 'HAB'] },
    { day: -1, label: 'Everything once more: a mixed round of all of it' },
  ],
  review,
  examTips,
  examMorning,
};
