// Exam pack: Science, summative lab report on Criterion B and C, Thursday 17 December 2026.
// The test: a lab report on a membrane simulation (pore size). The teacher attached the slides
// "How Do Materials Get In and Out of Cells?", the task sheet with both rubrics, and the simulation.
// Notes and corrections: DIFFUSION_STUDIED.md (private). Phase 1 (10 Dec): the science, B1–B4, C1–C3 and the
// report checklist. Phase 2 (10 Dec): C4–C7 (conclusion and evaluation), command words, the band ladder,
// "Rate the answer" and "Write, then compare".
// RULE: nothing here answers her own pore-size experiment. Worked examples use other experiments only.
import type { Pack } from '../../content/types';
import { topics } from './items';
import { ladder, rateItems } from './ladder';
import { lessons } from './lessons';
import { phase2Topics } from './phase2';
import { examples, simple } from './why';

export const pack: Pack = {
  id: '2026-12-17-diffusion',
  subject: 'Science',
  title: 'Diffusion lab report: Criterion B and C',
  date: '2026-12-17',
  criteria: ['B: inquiring and designing', 'C: processing and evaluating'],
  // Phase 1 and Phase 2 topics, each with its "Rate the answer" questions from the band ladder.
  topics: [...topics, ...phase2Topics].map((t) => ({ ...t, items: [...t.items, ...(rateItems[t.id] ?? [])] })),
  lessons,
  ladder,
  minilab: {
    title: 'Mini-lab: table, mean and graph',
    intro: 'A pretend experiment (not your test): does warmer water make more particles cross the line in 10 s? Run 3 trials at each temperature, then work out the means. New results every time.',
  },
  simple,
  examples,
  // The plan file's days, with Phase 2 spread so the last day is not the heaviest: command words with the
  // science on Saturday (explaining is her weak point), the conclusion with the graph on Tuesday.
  plan: [
    {
      day: -5, label: 'The science (membranes, diffusion, osmosis) and the command words', topics: ['D', 'WORDS'],
      extras: [{ kind: 'learn', topic: 'D' }, { kind: 'learn', topic: 'WORDS' }],
    },
    {
      day: -4, label: 'Criterion B: research question and hypothesis', topics: ['B1', 'B2'],
      extras: [{ kind: 'learn', topic: 'B1' }, { kind: 'learn', topic: 'B2' }],
    },
    {
      day: -3, label: 'Criterion B: variables, fair test and method', topics: ['B3', 'B4'],
      extras: [{ kind: 'learn', topic: 'B3' }, { kind: 'learn', topic: 'B4' }],
    },
    {
      day: -2, label: 'Criterion C: raw table, mean, graph and conclusion', topics: ['C1', 'C2', 'C3', 'C4'],
      extras: [{ kind: 'learn', topic: 'C1' }, { kind: 'learn', topic: 'C2' }, { kind: 'learn', topic: 'C3' }, { kind: 'learn', topic: 'C4' }],
    },
    {
      day: -1, label: 'Criterion C: evaluation and improvements, then everything mixed', topics: ['C5', 'C6', 'C7'],
      extras: [{ kind: 'learn', topic: 'C5' }, { kind: 'learn', topic: 'C6' }, { kind: 'learn', topic: 'C7' }],
    },
  ],
  // Her own report, ticked off on the phone. Taken from the task sheet and the rubric. No example answers.
  checklist: {
    title: 'My report checklist',
    intro: 'Tick each one when your own report has it. Nothing here gives you answers: it is only what the teacher asks for.',
    groups: [
      {
        title: 'Criterion B: inquiring and designing',
        items: [
          'My title and research question name BOTH variables ("How does … affect …?"), with units',
          'My prediction says what I think will happen',
          'My hypothesis explains WHY, with "because …" and science words (pores, molecule size, concentration, semi-permeable)',
          'My variables table has 1 IDPV, 1 DPV and 3 CVs, each with how I change, measure or keep it the same',
          'My method is numbered steps someone else could repeat; it says how many trials and the fixed time',
          'I listed the simulation, the sliders and settings I used, and the timer',
        ],
      },
      {
        title: 'Criterion C: processing and evaluating',
        items: [
          'My raw table has a title, headers with units, and at least 3 trials for each pore size',
          'My transformed table has the mean for each pore size',
          'My graph has a title, IDPV on x, DPV on y, units, and is a scatter or bar chart',
          'My observations say what the graph shows, with numbers from my data',
          'My conclusion explains the pattern (the relationship between the variables) with science',
          'I said if my hypothesis was supported, partly supported or not, and why; and if it was what I expected',
          'I discussed my method: what was controlled, difficulties, possible errors, enough repeats, a well-chosen sample',
          'I named a strength and a weakness of my investigation',
          'I described at least one improvement and why it would help (real life only with very strong reasons, not "more fun")',
          'I described an extension: what I would test next if I had more time',
        ],
      },
    ],
  },
  examTips: [
    {
      title: 'Criterion B: inquiring and designing (/8)',
      points: [
        'i. Title and research question: "How does … affect …?", both variables, with units.',
        'ii. Prediction (what will happen) AND hypothesis (why, with scientific reasoning).',
        'iii. Variables table: 1 IDPV, 1 DPV, 3 CVs, and how to change, measure or keep each the same.',
        'iv. Method in numbered steps; materials: the simulation, its sliders, and the timer.',
      ],
    },
    {
      title: 'Criterion C: processing and evaluating (/8)',
      points: [
        'i. Raw table (title, headers with units, at least 3 trials), transformed table (the mean), graph (title, IDPV on x, DPV on y, units).',
        'ii. Observations and conclusion: the pattern, with numbers, explained with science.',
        'iii. Was the hypothesis supported? Why?',
        'iv. Was the method valid? Controls, errors, repeats, strengths and weaknesses.',
        'v. Improvements AND an extension, each with why it would help.',
      ],
    },
  ],
  examMorning: {
    title: 'Before you start your report',
    points: [
      'Research question: How does … (unit) affect … (unit)?',
      'Hypothesis: If … then … because (science: pores, molecule size, concentration, semi-permeable).',
      '1 IDPV, 1 DPV, 3 CVs. At least 3 trials. Mean = add, then divide by the number of trials.',
      'Graph: title, IDPV on x, DPV on y, units.',
      'Open "My report checklist" below and tick it as you go. Good luck! 🍀',
    ],
  },
};
