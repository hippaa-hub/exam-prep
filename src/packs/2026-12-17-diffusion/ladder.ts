// The band ladder (screen 4) and the "Rate the answer" questions made from it.
// Rubric wording: the teacher's task sheet (Criterion B and C rubrics), shortened with "…" only.
// Every answer is about the food colouring experiment (Example 1), never the pore-size test.
import type { Pack, RateItem } from '../../content/types';

export const BANDS = ['1–2', '3–4', '5–6', '7–8'];

interface Strand {
  strand: string;
  /** Short name for the question. */
  short: string;
  /** The thing to know the rate questions belong to. */
  concept: string;
  rubric: string[];
  levels: string[];
  /** Why each answer is in its band. */
  why: string[];
}

const strands: Strand[] = [
  {
    strand: 'B ii. Prediction and hypothesis', short: 'a hypothesis', concept: 'b2-spot',
    rubric: ['select a testable prediction', 'state a testable prediction', 'outline a testable prediction',
      'outline a testable prediction using scientific reasoning'],
    levels: [
      'Something will happen to the colour.',
      'The hotter the water, the faster the colour will spread.',
      'If the water is hotter, then the colour will spread evenly in less time, because hot water makes things go faster.',
      'If the water temperature is increased, then the colouring will spread evenly in less time, because particles in warmer water have more kinetic energy and move faster, so they diffuse from high to low concentration more quickly.',
    ],
    why: [
      'It does not say what will happen, so it is hard to test.',
      'A clear, testable prediction, but there is no "because".',
      'It says what and why, but the reason is not really science.',
      'The reason uses science: kinetic energy, particles, high to low concentration.',
    ],
  },
  {
    strand: 'B iii. Variables', short: 'a variables answer', concept: 'b3-how',
    rubric: ['state a variable', 'state how to manipulate the variables, and state how data will be collected',
      'outline how to manipulate the variables, and state how relevant data will be collected',
      'outline how to manipulate the variables, and outline how sufficient, relevant data will be collected'],
    levels: [
      'Variable: temperature.',
      'I will change the temperature and time how long the colour takes.',
      'IDPV: water temperature, changed to 10, 20, 40, 60 °C. DPV: time to spread evenly (s), with a stopwatch. CV: volume of water.',
      'IDPV: water temperature, changed to 10, 20, 40, 60 °C, checked with a thermometer. DPV: time to spread evenly (s), with a stopwatch. CVs: 200 mL of water (measuring cylinder), 1 drop from the same dropper, the same beaker. 3 trials at each temperature.',
    ],
    why: [
      'It only names one variable.',
      'It says what to change and measure, but no values, units, tools or CVs.',
      'Values, units and a tool, but only one CV and no repeats.',
      'Every variable with how; three CVs; 3 trials each, so the data is sufficient.',
    ],
  },
  {
    strand: 'C ii. Observations and conclusion', short: 'a conclusion', concept: 'c4-science',
    rubric: ['interpret data', 'accurately interpret data and outline results',
      'accurately interpret data and outline results using scientific reasoning',
      'accurately interpret data and outline results using correct scientific reasoning'],
    levels: [
      'The colour spread in the water.',
      'As the temperature went up, the mean time went down, from 176.0 s at 10 °C to 38.0 s at 60 °C.',
      'As the temperature went up, the mean time went down, from 176.0 s at 10 °C to 38.0 s at 60 °C. This is because hot water is more active.',
      'As the temperature increased from 10 °C to 60 °C, the mean time fell from 176.0 s to 38.0 s. Higher temperature gives faster diffusion, because the particles have more kinetic energy and spread from high to low concentration faster.',
    ],
    why: [
      'It says something about the data, but no pattern and no numbers.',
      'An accurate pattern with numbers, but no science.',
      'Pattern, numbers and a reason, but the science is vague.',
      'Pattern, numbers and correct science: kinetic energy, high to low concentration.',
    ],
  },
  {
    strand: 'C iii. Validity of the hypothesis', short: 'a hypothesis evaluation', concept: 'c5-why',
    rubric: ['state the validity of a prediction … with limited success', 'state the validity of a prediction',
      'outline the validity of a prediction', 'discuss the validity of a prediction'],
    levels: [
      'My hypothesis was right.',
      'My hypothesis was supported.',
      'My hypothesis was supported, because the mean time went down as the temperature went up.',
      'My hypothesis was supported. The mean time fell at every step, from 176.0 s at 10 °C to 38.0 s at 60 °C, as I predicted. This fits the science: warmer particles have more kinetic energy and diffuse faster. It was what I expected.',
    ],
    why: [
      'No data, no pattern, no science.',
      'Clear, but it does not say why.',
      'A reason from the data, but no numbers and no science.',
      'Numbers, the whole pattern, the science, and whether it was expected.',
    ],
  },
  {
    strand: 'C iv. Validity of the method', short: 'a method evaluation', concept: 'c6-discuss',
    rubric: ['state the validity of the method … with limited success', 'state the validity of the method',
      'outline the validity of the method', 'discuss the validity of the method'],
    levels: [
      'It was good.',
      'My method was valid.',
      'My method was valid, because the volume of water and the size of the drop were kept the same.',
      'The volume and drop size were kept the same, so the test was fair. But judging "evenly spread" by eye is subjective, and the water cooled during the test, which could change the times. I did 3 trials per temperature and they were close together, so the results are reliable.',
    ],
    why: [
      'Too vague: what was good, and why?',
      'It states it, but gives no reason.',
      'One reason (the controls), but no errors and no repeats.',
      'Both sides: controls and repeats, and errors with their effect.',
    ],
  },
  {
    strand: 'C v. Improvements and extensions', short: 'an improvement', concept: 'c7-improve',
    rubric: ['state improvements or extensions … with limited success', 'state improvements or extensions',
      'outline improvements or extensions', 'describe improvements or extensions'],
    levels: [
      'Do it in real life because it is more fun.',
      'Use a water bath.',
      'Use a water bath to keep the temperature steady.',
      'Keep the beaker in a water bath, so the temperature stays steady in each trial, because the water cooled during the test; this makes the results more accurate. To extend, I could also test 30 and 50 °C.',
    ],
    why: [
      'Real life only with very strong reasons, never "more fun".',
      'An improvement, but no how and no why.',
      'It says how it helps, but not which problem it fixes.',
      'The problem, the fix, why it helps, and an extension.',
    ],
  },
];

export const ladder: NonNullable<Pack['ladder']> = {
  title: 'Band ladder: what makes 7–8?',
  intro: 'The same answer written at each band, for the food colouring test (not your test). Tap two bands to compare them.',
  bands: BANDS,
  strands: strands.map(({ strand, rubric, levels }) => ({ strand, rubric, levels })),
};

/** "Rate the answer": every answer on the ladder, keyed by the topic its thing to know belongs to. */
export const rateItems: Record<string, RateItem[]> = {};
const topicOf: Record<string, string> = { 'b2-spot': 'B2', 'b3-how': 'B3', 'c4-science': 'C4', 'c5-why': 'C5', 'c6-discuss': 'C6', 'c7-improve': 'C7' };
for (const s of strands) {
  const topic = topicOf[s.concept];
  rateItems[topic] = [...(rateItems[topic] ?? []), ...s.levels.map((answerText, band): RateItem => ({
    id: `rate-${s.concept}-${band}`, concept: s.concept, type: 'rate',
    prompt: `Food colouring test. Which band is this ${s.short}? (${s.strand})`,
    answerText, bands: BANDS, band, why: `${s.why[band]} The rubric for ${BANDS[band]}: "${s.rubric[band]}".`,
  }))];
}
