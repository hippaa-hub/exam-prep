// Exam pack: Spanish (Phase 1), Unit 2 "¿Quién eres?" summative, Tuesday 15 December 2026 at 3:20 PM.
// Jenia (13 Dec) sent the teacher's revision guide "Summatives (A, C)": Criterion A – Listening and
// Criterion C – Speaking. It covers both summatives (Tue 15 and Fri 18 Dec) and does not say which is when,
// so this pack prepares for both. Built only from that guide (see items.ts). The day before is Monday, the day
// of the formative speaking test, so it opens an hour after that test (habla pack, time 13:40).
import type { Pack } from '../../content/types';
import { examMorning, examTips, review } from './guide';
import { topics } from './items';
import { examples, simple } from './why';

export const pack: Pack = {
  id: '2026-12-15-summative',
  subject: 'Spanish',
  title: 'Summative 1 (Unit 2): listening and speaking',
  date: '2026-12-15',
  time: '15:20',
  language: 'es-ES',
  criteria: ['A: listening', 'C: speaking'],
  topics,
  simple,
  examples,
  sizes: { round: 22, lastDay: 28 },
  plan: [
    {
      day: -1, label: 'Listening (the guide\'s Texts 1 and 2), the new words, all of SER and TENER, and presenting a family',
      topics: ['TXT1', 'TXT2', 'OIR', 'PAL', 'GRAM', 'HAB'],
    },
  ],
  review,
  examTips,
  examMorning,
};
