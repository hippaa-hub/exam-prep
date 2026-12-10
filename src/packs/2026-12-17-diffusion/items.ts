// The questions for the science lab test (Thu 17 Dec 2026): a lab report on Criterion B and C.
// Science facts come only from the teacher's slides and textbook page (DIFFUSION_STUDIED.md, Part D).
// IMPORTANT: the test is a report on the pore-size simulation. No question here gives a research question,
// hypothesis, variables, method, conclusion or evaluation for that experiment. Every lab-skill question uses
// OTHER experiments: food colouring in water, potato pieces in sugar, and the Example 3 experiments.
// Easy English for a 12-year-old who is not a native speaker.
import type { BuildItem, ChoiceItem, GraphItem, GraphSpec, Item, NumericItem, PairItem, SortItem, Topic } from '../../content/types';
import { colouring, potato, practice, showTrial, type DataSet } from './data';

/** Multiple choice: the right answer, then each wrong answer with the reason it is wrong. */
export function q(concept: string, id: string, prompt: string, correct: string, wrong: [string, string][], explain: string): ChoiceItem {
  return { id, concept, type: 'choice', prompt, options: [correct, ...wrong.map((w) => w[0])], answer: 0, explain, whyNot: Object.fromEntries(wrong) };
}

/** This or that: two buttons. `whyOther` says why the other one is wrong. */
export function tf(concept: string, id: string, prompt: string, options: [string, string], correct: string, whyOther: string, explain: string): PairItem {
  const answer = options.indexOf(correct) as 0 | 1;
  if (answer < 0) throw new Error(`${id}: "${correct}" is not an option`);
  return { id, concept, type: 'pair', prompt, options, answer, explain, whyNot: { [options[1 - answer]]: whyOther } };
}

export const TF: [string, string] = ['True', 'False'];

/** Sort cards into boxes: [card, box index]. */
export function sort(concept: string, id: string, prompt: string, boxes: string[], cards: [string, number][], explain: string): SortItem {
  return { id, concept, type: 'sort', prompt, boxes, cards: cards.map(([text, box]) => ({ text, box })), explain };
}

/** Build a sentence: for each part, the right phrase first, then the wrong ones. */
export function build(concept: string, id: string, prompt: string, parts: [label: string, right: string, wrong: string[]][], explain: string): BuildItem {
  return { id, concept, type: 'build', prompt, parts: parts.map(([label, right, wrong]) => ({ label, options: [right, ...wrong], answer: 0 })), explain };
}

/** Work out the mean of one row of a data set. The answer is the mean written in the data set (numbers.test.ts checks it). */
function meanOf(concept: string, id: string, set: DataSet, row: number, prompt?: string): NumericItem {
  const r = set.rows[row];
  const sum = r.trials.join(' + ');
  const shown = r.trials.map((v) => showTrial(set, v)).join(' + ');
  return {
    id, concept, type: 'numeric', decimals: true,
    prompt: prompt ?? `Work out the mean.\n${setting(set, r.x)}. ${set.dpv}: ${r.trials.map((v) => showTrial(set, v)).join(', ')}`,
    fields: [{ label: `Mean ${unitOf(set.dpv)}`.trim(), answer: r.mean, calc: `(${sum}) / ${r.trials.length}` }],
    how: [`Add the ${r.trials.length} trials: ${shown}.`, `Divide the total by ${r.trials.length}, the number of trials.`, `Mean = ${r.mean.toFixed(set.places).replace('-', '−')}.`],
    slips: [{ answer: round2(r.trials.reduce((a, b) => a + b, 0)), say: `That is the total. Now divide it by ${r.trials.length}.` }],
    explain: 'Mean = (trial 1 + trial 2 + trial 3) ÷ 3.',
  };
}
/** "Temperature: 20 °C", "Cube size: Large". */
function setting(set: DataSet, x: string): string {
  const unit = set.idpv.match(/\((.*)\)$/)?.[1];
  return `${set.idpv.replace(/ \(.*\)$/, '')}: ${x}${unit ? (unit === '%' ? '%' : ` ${unit}`) : ''}`;
}
const round2 = (n: number) => Math.round(n * 100) / 100;
const unitOf = (header: string) => header.match(/\(.*\)$/)?.[0] ?? '';

/** Which graph? The first graph is the right one. */
function graph(concept: string, id: string, prompt: string, graphs: [GraphSpec, string][], explain: string): GraphItem {
  return { id, concept, type: 'graph', prompt, graphs: graphs.map(([spec, why]) => ({ spec, why })), answer: 0, explain };
}

// ---------- D. The science: membranes, diffusion, osmosis ----------
const D: Item[] = [
  q('d-two-way', 'd-two-way-1', 'Why do cells need "two-way traffic"?', 'They take substances in and remove wastes out',
    [['They only take food in', 'Cells also need to get rid of harmful wastes.'],
      ['They only push wastes out', 'Cells also need to take water and nutrients in.'],
      ['They swap places with other cells', 'Cells stay where they are. Substances move in and out.']],
    'Cells need two-way traffic. Take substances in: water and nutrients enter for energy. Remove wastes out: harmful cell wastes exit safely.'),
  tf('d-two-way', 'd-two-way-2', 'Water and nutrients enter the cell, and harmful wastes exit.', TF, 'True',
    'It is not false. This is the two-way traffic of a cell.',
    'True. Water and nutrients enter for energy; harmful cell wastes exit safely.'),

  q('d-sieve', 'd-sieve-1', 'Your teacher says a cell membrane is like…', 'A sieve, full of tiny holes',
    [['A brick wall, with no holes', 'A membrane has tiny holes. Some things pass through them.'],
      ['An open door, everything passes', 'Big particles are stopped. Only small ones slip through.'],
      ['A sponge that keeps all the water', 'Water slips through the membrane. It does not keep it.']],
    'Cell membranes act like sieves. Full of tiny holes: microscopic openings dot the outer membrane.'),
  tf('d-sieve', 'd-sieve-2', 'At the membrane, size matters: small water slips through, big particles…', ['stop', 'pass too'], 'stop',
    'Big particles are too big for the tiny holes, so they do not pass.',
    'Size matters: small water slips through; big particles stop.'),
  q('d-sieve', 'd-sieve-3', 'In a kitchen sieve, water runs out but rice stays in. Why?', 'The rice is bigger than the holes',
    [['The rice is heavier than water', 'It is about size. The rice grains are too big for the holes.'],
      ['The water is colder than the rice', 'Temperature has nothing to do with it here. It is about size.'],
      ['The sieve has no holes', 'A sieve is full of holes. That is why water runs out.']],
    'Size matters: small things slip through the holes; big things stop. A cell membrane works the same way.'),

  q('d-semi', 'd-semi-1', 'What does semi-permeable mean?', 'Letting some substances cross while controlling others',
    [['Letting every substance cross', 'Then it would be fully permeable. Semi means only some.'],
      ['Letting no substance cross', 'Water crosses freely. So some substances do cross.'],
      ['Making new substances', 'A membrane does not make substances. It controls what crosses.']],
    'Semi-permeable means letting some substances cross while controlling others.'),
  tf('d-semi', 'd-semi-2', 'Which molecules get a "free pass" through the membrane holes?', ['Water molecules', 'Sucrose molecules'], 'Water molecules',
    'Sucrose molecules are large. They are too big to pass freely.',
    'Free pass: tiny water molecules fit easily through membrane holes.'),
  q('d-semi', 'd-semi-3', 'Why can water cross the membrane, but sucrose can\'t?', 'Water molecules are smaller than the holes; sucrose molecules are too big',
    [['Sucrose is a liquid and water is not', 'It is about the size of the molecules, not liquid or solid.'],
      ['Water is pushed by the cell', 'Water slips through on its own, because its molecules are tiny.'],
      ['Sucrose molecules are smaller than water', 'It is the other way round. Sucrose (sugar) molecules are large.']],
    'Tiny water molecules fit easily through membrane holes. Large sucrose molecules are too big to pass freely.'),

  q('d-diffusion', 'd-diffusion-1', 'In which direction does diffusion go?', 'From high concentration to low concentration',
    [['From low concentration to high concentration', 'It is the other way. Particles spread out from the crowded place.'],
      ['Always from left to right', 'Direction depends on concentration, not on left or right.'],
      ['It does not move at all', 'In diffusion, particles do move and spread out.']],
    'Diffusion spreads particles from high to low concentration.'),
  q('d-diffusion', 'd-diffusion-2', 'A drop of blue ink goes into a glass of water. When does diffusion stop spreading it?', 'When the concentration is equal everywhere',
    [['After exactly one minute', 'There is no fixed time. It goes on until it is even.'],
      ['When the ink reaches the bottom', 'It keeps spreading until it is balanced evenly everywhere.'],
      ['It never stops', 'It stops when particles are balanced evenly.']],
    'Equal everywhere: particles spread until balanced evenly.'),
  tf('d-diffusion', 'd-diffusion-3', 'Diffusion: molecules naturally spread out from crowded spaces.', TF, 'True',
    'It is not false. This is the teacher\'s own sentence about diffusion.',
    'True. Diffusion is how molecules naturally spread out from crowded spaces.'),

  q('d-concentration', 'd-concentration-1', 'What is a high concentration?', 'A crowded area with many particles',
    [['An open space with few particles', 'That is a low concentration.'],
      ['A place with no particles', 'High concentration means many particles in one place.'],
      ['A very hot place', 'Concentration is about how many particles, not temperature.']],
    'High concentration: crowded area with many particles.'),
  q('d-concentration', 'd-concentration-2', 'What is a low concentration?', 'An open space with few particles',
    [['A crowded area with many particles', 'That is a high concentration.'],
      ['A place where particles cannot move', 'Low concentration means few particles, with lots of space.'],
      ['A very cold place', 'Concentration is about how many particles, not temperature.']],
    'Low concentration: open space with few particles.'),

  q('d-osmosis', 'd-osmosis-1', 'What is osmosis?', 'The special movement of water across a semi-permeable membrane',
    [['The movement of sugar across a membrane', 'In osmosis it is water that moves. The sugar stays put.'],
      ['Any substance spreading out in air', 'That is closer to diffusion. Osmosis is about water and a membrane.'],
      ['A cell making its own water', 'Osmosis is water moving, not water being made.']],
    'Osmosis: the special movement of water across a semi-permeable membrane.'),
  q('d-osmosis', 'd-osmosis-2', 'In osmosis, water flows toward the side with…', 'The higher sucrose concentration',
    [['The lower sucrose concentration', 'It is the other way. Water flows toward the higher sucrose concentration.'],
      ['More water already', 'Water moves to the side with more sucrose, so less water.'],
      ['No membrane', 'Osmosis always happens across a semi-permeable membrane.']],
    'Water flows toward higher sucrose concentration.'),
  tf('d-osmosis', 'd-osmosis-3', 'In Figure 2.18, the red sucrose molecules move across the membrane too.', TF, 'False',
    'It is not true. Sucrose stays put: the large sugar molecules cannot fit through the holes.',
    'False. Red sucrose stays put: large sugar molecules cannot fit through holes.'),

  {
    id: 'd-steps-1', concept: 'd-steps', type: 'order',
    prompt: 'How does osmosis balance concentrations? Put the 3 steps in order.',
    steps: ['Water crosses over: from the low to the high substance side', 'Volumes shift: one side concentrates, the other dilutes', 'Equal balance: flow stops once concentrations match'],
    explain: '1. Water crosses over. 2. Volumes shift. 3. Equal balance: flow stops once concentrations match.',
  },
  q('d-steps', 'd-steps-2', 'When does osmosis stop?', 'When the concentrations on both sides are equal',
    [['When all the water is on one side', 'Water does not all move. It stops when the concentrations match.'],
      ['When the sucrose crosses over', 'Sucrose cannot cross. Water moves until the concentrations are equal.'],
      ['It never stops', 'Flow stops once concentrations match.']],
    'Equal balance: flow stops once concentrations match.'),
  q('d-steps', 'd-steps-3', 'Water leaves one side by osmosis. What happens to that side?', 'It gets more concentrated',
    [['It gets more dilute', 'The side that gets the water becomes more dilute. This side lost water.'],
      ['Nothing changes', 'Volumes shift: one side concentrates, the other dilutes.'],
      ['Its sucrose leaves too', 'The sucrose stays put. Only the water moves.']],
    'As the water moves it leaves the substance behind, in a smaller volume, so its concentration increases.'),
];

// ---------- B1. Title and research question ----------
const B1: Item[] = [
  q('b1-form', 'b1-form-1', 'Which is the best research question?', 'How does the temperature of water (°C) affect the time (s) for food colouring to spread?',
    [['Does temperature affect stuff?', 'It does not name what is measured, and it has no units.'],
      ['Food colouring is fun to watch.', 'This is not a question, so it cannot be tested.'],
      ['Why is water wet?', 'It does not name a variable you change and one you measure.']],
    'A good research question names BOTH variables, with units: "How does … affect …?"'),
  q('b1-form', 'b1-form-2', 'A good research question names…', 'The variable you change AND the variable you measure',
    [['Only the variable you change', 'It must also say what you measure.'],
      ['Only your equipment', 'Equipment goes in Materials, not in the research question.'],
      ['The answer you expect', 'What you expect goes in the prediction and hypothesis.']],
    'Use the pattern "How does [what I change] affect [what I measure]?"'),
  tf('b1-form', 'b1-form-3', '"How does the sugar concentration of a solution (%) affect the change in mass (g) of potato pieces after 30 minutes?" Is this a good research question?', ['Yes', 'No'], 'Yes',
    'It is a good one: it names both variables, with their units.',
    'Yes. It names the variable changed (sugar %) and the variable measured (change in mass, g).'),
  {
    id: 'b1-form-4', concept: 'b1-form', type: 'build',
    prompt: 'Build a research question for the pendulum experiment.',
    parts: [
      { label: 'How does', options: ['the length of the pendulum (cm)', 'the time for 10 swings (s)', 'the stopwatch'], answer: 0 },
      { label: 'affect', options: ['the time for 10 swings (s)?', 'the length of the pendulum (cm)?', 'my teacher?'], answer: 0 },
    ],
    explain: 'How does the length of the pendulum (cm) affect the time for 10 swings (s)? First what you change, then what you measure.',
  },

  q('b1-spot', 'b1-spot-1', 'What is wrong with this research question?\n"Does temperature affect stuff?"', 'It does not name the measured variable or its units',
    [['It is too long', 'It is short. The problem is that "stuff" is not a variable you can measure.'],
      ['It should not be a question', 'A research question must be a question. That part is fine.'],
      ['Nothing is wrong', '"Stuff" cannot be measured, so the question cannot be tested.']],
    'It does not name the measured variable or units. Say exactly what you measure, for example "the time (s)".'),
  q('b1-spot', 'b1-spot-2', 'What is missing from this research question?\n"How does temperature affect the colour spreading?"', 'The units, and exactly what is measured',
    [['A "because"', '"Because" belongs in the hypothesis, not in the research question.'],
      ['The name of the scientist', 'A research question does not need a name.'],
      ['Nothing is missing', 'Add units (°C) and what is measured: the time (s) to spread evenly.']],
    'Better: "How does the temperature of water (°C) affect the time (s) it takes for a drop of food colouring to spread evenly?"'),
  tf('b1-spot', 'b1-spot-3', 'A title of investigation and a research question are both needed in Criterion B strand i.', TF, 'True',
    'It is not false. The task sheet has a box for each one.',
    'True. Strand i: "Title of investigation" and "Research question".'),
];

// ---------- B2. Prediction and hypothesis ----------
const B2: Item[] = [
  q('b2-pred-hyp', 'b2-pred-hyp-1', 'What is the difference between a prediction and a hypothesis?', 'A prediction says what will happen; a hypothesis also explains WHY',
    [['They are exactly the same', 'The task sheet has two boxes: what will happen, and why.'],
      ['A hypothesis is a guess with no reason', 'A hypothesis needs scientific reasoning: the "why".'],
      ['A prediction is written after the experiment', 'Both are written before you do the experiment.']],
    'Prediction: what do you think will happen? Hypothesis: explain why you think things will be as you predict.'),
  q('b2-pred-hyp', 'b2-pred-hyp-2', '"The hotter the water, the faster the colour will spread." What is this?', 'A prediction',
    [['A hypothesis', 'It has no "because" and no science. So it is only a prediction.'],
      ['A conclusion', 'A conclusion comes after the results. This is said before.'],
      ['A research question', 'It is not a question. It says what will happen.']],
    'This is a prediction: what you think will happen. A hypothesis adds "because…" with science.'),
  tf('b2-pred-hyp', 'b2-pred-hyp-3', 'For the 7–8 band, the hypothesis must use scientific reasoning.', TF, 'True',
    'It is not false. The rubric says "outline a testable prediction using scientific reasoning".',
    'True. 7–8: "outline a testable prediction using scientific reasoning".'),

  build('b2-build', 'b2-build-1', 'Build the hypothesis for the food colouring experiment.', [
    ['If', 'the water temperature is increased,', ['the beaker is bigger,', 'I like hot water,']],
    ['then', 'the colouring will spread evenly in less time,', ['the water will turn into ice,', 'nothing will happen,']],
    ['because', 'particles in warmer water have more kinetic energy and move faster.', ['I think so.', 'hot water is nicer.']],
  ], 'If the water temperature is increased, then the colouring will spread evenly in less time, because particles in warmer water have more kinetic energy and move faster.'),
  build('b2-build', 'b2-build-2', 'Build the hypothesis for the potato experiment.', [
    ['If', 'the sugar concentration is higher,', ['the potato is purple,', 'the beaker is smaller,']],
    ['then', 'the potato pieces will lose more mass,', ['the potato will grow roots,', 'the sugar will disappear,']],
    ['because', 'water moves by osmosis toward the side with the higher sugar concentration, out of the potato.', ['potatoes do not like sugar.', 'I think so.']],
  ], 'If the sugar concentration is higher, then the potato pieces will lose more mass, because water moves by osmosis across the semi-permeable cell membranes toward the higher sugar concentration.'),
  build('b2-build', 'b2-build-3', 'Build a hypothesis for cold water and food colouring.', [
    ['If', 'the water temperature is decreased,', ['the water is stirred,', 'the drop is red,']],
    ['then', 'the colouring will take more time to spread evenly,', ['the colouring will spread faster,', 'the water will boil,']],
    ['because', 'particles in colder water have less kinetic energy and move more slowly.', ['cold water is boring.', 'colder water has more particles.']],
  ], 'If the water is colder, then the colouring takes longer to spread, because particles have less kinetic energy and move more slowly.'),

  q('b2-spot', 'b2-spot-1', 'What is wrong with this hypothesis?\n"The colour will spread faster in hot water because I think so."', 'There is no scientific reasoning',
    [['It is too scientific', '"Because I think so" has no science at all.'],
      ['It should not say what will happen', 'Saying what will happen is good. The "why" is the problem.'],
      ['Nothing is wrong', '"Because I think so" is not a scientific reason.']],
    '"…because I think so" gives no scientific reasoning. Use science words: particles, kinetic energy, concentration.'),
  q('b2-spot', 'b2-spot-2', 'What is missing?\n"Hypothesis: The colour will spread faster."', 'The "because" with science: it is only a prediction',
    [['A title', 'A title is a separate box. The hypothesis itself needs a "because".'],
      ['The units of the graph', 'Units go in the table and graph, not here.'],
      ['Nothing is missing', 'Without "because" and science, it is only a prediction.']],
    'A prediction only: no "because", no science. Add: "…because particles in warmer water have more kinetic energy."'),
  q('b2-spot', 'b2-spot-3', 'Which "because" uses science words?', 'because particles spread from high to low concentration more quickly',
    [['because it is more interesting', 'This is an opinion, not science.'],
      ['because my friend said so', 'This is not a scientific reason.'],
      ['because hot water looks nicer', 'How it looks is not a scientific reason.']],
    'Science words make a hypothesis strong: particles, concentration, kinetic energy, semi-permeable, molecule size.'),
];

// ---------- B3. Variables ----------
const B3: Item[] = [
  q('b3-idpv', 'b3-idpv-1', 'What is the independent variable (IDPV)?', 'The one variable you change on purpose',
    [['The variable you measure', 'That is the dependent variable (DPV).'],
      ['The variables you keep the same', 'Those are the control variables (CVs).'],
      ['The result you expect', 'That is your prediction.']],
    'IDPV: the variable you change. In the food colouring test: the water temperature (°C).'),
  q('b3-idpv', 'b3-idpv-2', 'Food colouring test: water at 10, 20, 40 and 60 °C. What is the IDPV?', 'The water temperature (°C)',
    [['The time to spread (s)', 'You measure the time, so it is the DPV.'],
      ['The volume of water (200 mL)', 'You keep the volume the same, so it is a CV.'],
      ['The stopwatch', 'A stopwatch is equipment, not a variable.']],
    'IDPV: water temperature (°C); change it: 10, 20, 40, 60 °C, measured with a thermometer.'),

  q('b3-dpv', 'b3-dpv-1', 'What is the dependent variable (DPV)?', 'The variable you measure',
    [['The variable you change', 'That is the independent variable (IDPV).'],
      ['A variable you keep the same', 'That is a control variable (CV).'],
      ['The title of the experiment', 'The title is not a variable.']],
    'DPV: the variable you observe and measure. It depends on the IDPV.'),
  q('b3-dpv', 'b3-dpv-2', 'Potato test: pieces in 0%, 10%, 20% and 30% sugar for 30 minutes. What is the DPV?', 'The change in mass (g)',
    [['The sugar concentration (%)', 'You change the sugar %, so it is the IDPV.'],
      ['The time (30 min)', 'The time is kept the same, so it is a CV.'],
      ['The digital balance', 'The balance is equipment. You use it to measure the DPV.']],
    'DPV: change in mass (g), using a digital balance.'),

  q('b3-cv', 'b3-cv-1', 'What is a control variable (CV)?', 'A variable you keep the same, so the test is fair',
    [['The variable you change', 'That is the IDPV.'],
      ['The variable you measure', 'That is the DPV.'],
      ['A variable you forget about', 'You must control it on purpose, or the test is not fair.']],
    'CV: a variable you keep the same. The task sheet asks for three CVs.'),
  q('b3-cv', 'b3-cv-2', 'How many control variables does the task sheet\'s variables table ask for?', 'Three',
    [['One', 'The table has three rows for control variables.'],
      ['None', 'Control variables are needed for a fair test.'],
      ['Ten', 'The table has three CV rows.']],
    'The variables table has: 1 IDPV, 1 DPV and 3 CVs.'),
  tf('b3-cv', 'b3-cv-3', 'In the variables table, "time" is written as the IDPV and also as a CV. Is that OK?', ['Yes', 'No'], 'No',
    'The same variable cannot be both. You either change it or keep it the same.',
    'No. The same variable can\'t be both the IDPV and a CV.'),

  sort('b3-sort', 'b3-sort-1', 'Food colouring test. Sort the variables.', ['IDPV (change)', 'DPV (measure)', 'CV (keep the same)'],
    [['Water temperature (°C)', 0], ['Time to spread evenly (s)', 1], ['Volume of water (200 mL)', 2], ['Size of drop', 2], ['Same beaker', 2]],
    'IDPV: temperature. DPV: time to spread (s). CVs: volume of water, size of drop, same type of beaker, no stirring.'),
  sort('b3-sort', 'b3-sort-2', 'Pendulum test: does the length affect the time for 10 swings? Sort the variables.', ['IDPV (change)', 'DPV (measure)', 'CV (keep the same)'],
    [['Length (cm)', 0], ['Time for 10 swings (s)', 1], ['Mass of bob', 2], ['Starting angle', 2], ['Same string', 2]],
    'IDPV: length (cm). DPV: time for 10 swings (s). CVs: mass of bob, starting angle, same string.'),
  sort('b3-sort', 'b3-sort-3', 'Pondweed test: does light affect how many bubbles in 1 minute? Sort the variables.', ['IDPV (change)', 'DPV (measure)', 'CV (keep the same)'],
    [['Distance of lamp (cm)', 0], ['Bubbles per minute', 1], ['Same plant', 2], ['Water temperature', 2], ['Same time', 2]],
    'IDPV: distance of lamp (cm). DPV: bubbles per minute. CVs: same plant, same water temperature, same time.'),
  sort('b3-sort', 'b3-sort-4', 'Fertiliser test: does fertiliser affect plant height after 2 weeks? Sort the variables.', ['IDPV (change)', 'DPV (measure)', 'CV (keep the same)'],
    [['Fertiliser (g)', 0], ['Height (cm)', 1], ['Water', 2], ['Light', 2], ['Pot size', 2], ['Type of plant', 2]],
    'IDPV: fertiliser (g). DPV: height (cm). CVs: water, light, pot size, type of plant.'),
  sort('b3-sort', 'b3-sort-5', 'Sugar cube test: does the size of a cube affect how fast it dissolves? Sort the variables.', ['IDPV (change)', 'DPV (measure)', 'CV (keep the same)'],
    [['Cube size', 0], ['Time to dissolve (s)', 1], ['Water volume', 2], ['Temperature', 2], ['Stirring', 2]],
    'IDPV: cube size. DPV: time to dissolve (s). CVs: water volume, temperature, stirring.'),
  sort('b3-sort', 'b3-sort-6', 'Potato test. Sort the variables.', ['IDPV (change)', 'DPV (measure)', 'CV (keep the same)'],
    [['Sugar concentration (%)', 0], ['Change in mass (g)', 1], ['Starting mass of pieces', 2], ['Volume of solution', 2], ['Time (30 min)', 2]],
    'IDPV: sugar concentration. DPV: change in mass (g). CVs: size/starting mass, volume of solution, time, temperature.'),

  q('b3-how', 'b3-how-1', 'In the variables table, what do you write next to each variable?', 'How you change it, observe and measure it, or keep it the same',
    [['Only its name', 'The table has a second column: how to manipulate each variable.'],
      ['Your conclusion', 'The conclusion comes much later, after the data.'],
      ['Why you like it', 'Write how you change, measure, or keep it the same.']],
    'Outline how to manipulate (change, observe and measure, or keep the same) variables.'),
  q('b3-how', 'b3-how-2', 'Food colouring test. How do you keep the volume of water the same?', 'Measure 200 mL with a measuring cylinder every time',
    [['Guess by looking at the beaker', 'Guessing is not accurate. Use a measuring cylinder.'],
      ['Use more water for hot water', 'Then the volume changes, and the test is not fair.'],
      ['Use a thermometer', 'A thermometer measures temperature, not volume.']],
    'CV: volume of water (200 mL, measuring cylinder).'),
  q('b3-how', 'b3-how-3', 'Food colouring test. How do you measure the DPV (time to spread evenly)?', 'With a stopwatch, in seconds',
    [['With a ruler, in cm', 'A ruler measures length. Time needs a stopwatch.'],
      ['With a thermometer, in °C', 'A thermometer measures the IDPV, temperature.'],
      ['By counting the drops', 'The drop is a CV. Time is measured with a stopwatch.']],
    'DPV: time for the colour to spread evenly (s); measure with a stopwatch.'),
];

// ---------- B4. Fair test, repeats, method, materials ----------
const B4: Item[] = [
  q('b4-fair', 'b4-fair-1', 'What makes a test fair?', 'Change only one variable (the IDPV) and keep the others the same',
    [['Change all the variables at once', 'Then you cannot tell which change caused the result.'],
      ['Do it only once', 'Doing it once is not reliable. Fair means only the IDPV changes.'],
      ['Use the biggest beaker', 'Size alone does not make it fair. Keeping CVs the same does.']],
    'A fair test: change only the IDPV, measure the DPV, keep the CVs the same.'),
  tf('b4-fair', 'b4-fair-2', 'Food colouring test: Maria stirs the hot water but not the cold water. Is it a fair test?', ['Yes', 'No'], 'No',
    'Stirring changes how fast the colour spreads. It must be the same for all.',
    'No. "No stirring" is a control variable. Stirring only some beakers makes the test unfair.'),

  q('b4-repeats', 'b4-repeats-1', 'How many trials does the task sheet ask for at each setting?', 'At least 3',
    [['1 is enough', 'One trial is not enough repeats to be reliable.'],
      ['Exactly 2', 'The task sheet says at least 3 trials.'],
      ['As many as you like, 0 is fine', 'You need data! At least 3 trials for each setting.']],
    'Include at least 3 trials per setting in your raw data table.'),
  q('b4-repeats', 'b4-repeats-2', 'Why do scientists repeat each trial at least 3 times?', 'So the results are more reliable, and a mean can be found',
    [['To make the report longer', 'Repeats are about reliable data, not length.'],
      ['Because the first try is always wrong', 'Not always wrong. Repeats show if results agree.'],
      ['To change the IDPV', 'Repeats use the same IDPV value again.']],
    '3 trials per temperature; trials close together show that the results are reliable.'),
  tf('b4-repeats', 'b4-repeats-3', 'Only 1 trial per temperature was done. Is that enough?', ['Yes', 'No'], 'No',
    'One trial is not enough repeats to be reliable.',
    'No. Not enough repeats to be reliable; you need at least 3.'),

  {
    id: 'b4-method-1', concept: 'b4-method', type: 'order',
    prompt: 'Food colouring test. Put the method in order.',
    steps: ['Measure 200 mL of water with a measuring cylinder', 'Pour it into the beaker and check the temperature with a thermometer',
      'Add 1 drop of food colouring and start the stopwatch', 'Stop the stopwatch when the colour is evenly spread',
      'Repeat 3 times for each temperature'],
    explain: 'A method is numbered steps in order, so someone else could repeat it exactly.',
  },
  q('b4-method', 'b4-method-2', 'What does a good method look like?', 'Numbered steps someone else could repeat, with how many trials',
    [['One long sentence', 'Numbered steps are much easier to follow and repeat.'],
      ['Only a list of equipment', 'Equipment goes in Materials. The method says what to do.'],
      ['The results of the test', 'Results go in the data table, not in the method.']],
    'Method: how you will carry out your experiment. Logical, complete and safe; numbered steps.'),
  tf('b4-method', 'b4-method-3', 'The rubric\'s top band (7–8) asks for a method that is logical, complete and safe.', TF, 'True',
    'It is not false. These are the rubric\'s own words for 7–8.',
    'True. 7–8: "design a logical, complete and safe method".'),

  q('b4-materials', 'b4-materials-1', 'In a virtual experiment, what does "Materials & Digital Tools" ask you to list?', 'The simulation software, its tools and sliders, and the timing device',
    [['Only a pencil and paper', 'The task sheet asks for the simulation, its sliders and a timer.'],
      ['Your results', 'Results go in the data tables.'],
      ['Your hypothesis', 'The hypothesis has its own box at the start.']],
    'List the simulation software, specific simulation tools/sliders, and timing device you will use.'),
  q('b4-materials', 'b4-materials-2', 'Food colouring test. Which list of materials is complete?', 'Beaker, measuring cylinder, thermometer, dropper, food colouring, stopwatch',
    [['Beaker and food colouring', 'How will you measure the volume, temperature and time?'],
      ['Stopwatch only', 'You also need the beaker, cylinder, thermometer and dropper.'],
      ['Thermometer and ruler', 'A ruler is not used. You need a stopwatch and more.']],
    'Every tool in the method must be in the materials list, including the timing device.'),
];

// ---------- C1. Raw data table ----------
const C1: Item[] = [
  q('c1-table', 'c1-table-1', 'What does a raw data table need?', 'A title, headers with the variable names and units, and every trial',
    [['Only the numbers', 'The task sheet asks for a title and headers with units too.'],
      ['Only the means', 'Means go in the transformed data table.'],
      ['A drawing of the equipment', 'A drawing is not part of the data table.']],
    'Set a table title and headers containing the variable names with their corresponding unit.'),
  q('c1-table', 'c1-table-2', 'Which column goes first in a raw data table?', 'The IDPV (what you changed)',
    [['The mean', 'The mean goes in the transformed table, or the last column.'],
      ['Trial 3', 'The trials come after the IDPV column.'],
      ['The date', 'The first column is the IDPV, the values you chose.']],
    'First column: the IDPV (for example Temperature (°C)). Then Trial 1, Trial 2, Trial 3.'),
  tf('c1-table', 'c1-table-3', 'A raw data table title should name both variables.', TF, 'True',
    'It is not false. A good title says what was changed and what was measured.',
    'True. For example: "The effect of water temperature on the time for food colouring to spread evenly".'),

  q('c1-units', 'c1-units-1', 'A table header says "Time". What is missing?', 'The unit: Time (s)',
    [['A title for the graph', 'The graph is separate. The header needs its unit.'],
      ['Nothing', 'Every header needs its unit, like (s).'],
      ['The word "Trial"', 'The header names the variable and its unit.']],
    'Table header "Time" with no unit → add (s).'),
  q('c1-units', 'c1-units-2', 'Where do the units go in a table?', 'In the header, in brackets, for example Time (s)',
    [['After every number, like 176 s, 172 s', 'Units go once, in the header. The cells hold just numbers.'],
      ['Nowhere', 'Units are needed. Put them in the header.'],
      ['At the bottom of the page', 'Put them in the header, next to the variable name.']],
    'Headers containing the variable names with their corresponding unit: Temperature (°C), Time (s).'),

  q('c1-trials', 'c1-trials-1', 'In the raw data table, how many trial columns for each temperature?', 'At least 3: Trial 1, Trial 2, Trial 3',
    [['One', 'One trial is not enough. Use at least 3.'],
      ['None, only the mean', 'Raw data means every trial you measured.'],
      ['Two', 'The task sheet asks for at least 3 trials.']],
    'Include at least 3 trials per setting in your raw data table.'),
  q('c1-trials', 'c1-trials-2', 'What is "raw" data?', 'The numbers exactly as you measured them in each trial',
    [['The mean of the trials', 'The mean is transformed data, worked out from the raw data.'],
      ['The graph', 'The graph shows the data. Raw data is in the table.'],
      ['Numbers you guessed', 'Raw data is measured, never guessed.']],
    'Raw data: what you collected. Transformed data: what you worked out from it, like the mean.'),
];

// ---------- C2. Mean and transformed data ----------
const C2: Item[] = [
  meanOf('c2-mean', 'c2-mean-1', colouring, 1),
  meanOf('c2-mean', 'c2-mean-2', colouring, 0),
  meanOf('c2-mean', 'c2-mean-3', colouring, 2),
  meanOf('c2-mean', 'c2-mean-4', colouring, 3),
  meanOf('c2-mean', 'c2-mean-5', practice[0], 0),
  meanOf('c2-mean', 'c2-mean-6', practice[1], 0),
  meanOf('c2-mean', 'c2-mean-7', practice[2], 0),
  meanOf('c2-mean', 'c2-mean-8', practice[3], 0, `Work out the mean, to 1 decimal place.\nHeight after 2 weeks (cm): ${practice[3].rows[0].trials.map((v) => showTrial(practice[3], v)).join(', ')}`),
  meanOf('c2-mean', 'c2-mean-9', potato, 0),
  meanOf('c2-mean', 'c2-mean-10', potato, 1),

  q('c2-transform', 'c2-transform-1', 'What goes in the transformed data table?', 'The mean (average) for each setting',
    [['Every trial again', 'The trials are in the raw data table.'],
      ['The hypothesis', 'The hypothesis is in Criterion B.'],
      ['The equipment', 'Equipment goes in Materials.']],
    'Calculate the mean (average) in your Transformed Data table.'),
  q('c2-transform', 'c2-transform-2', 'A student writes the mean of 120, 126 and 117 as 363. What went wrong?', 'They forgot to divide by 3',
    [['They added wrongly', '120 + 126 + 117 = 363 is right. They did not divide.'],
      ['Nothing, 363 is the mean', 'The mean must be between the smallest and biggest trial.'],
      ['They should multiply', 'Mean = add, then divide by how many trials.']],
    'Mean of 120, 126, 117 written as 363 → forgot to divide by 3. (120 + 126 + 117) ÷ 3 = 363 ÷ 3 = 121.0 s.'),
  tf('c2-transform', 'c2-transform-3', 'A mean is always between the smallest and the biggest trial.', TF, 'True',
    'It is not false. If your mean is outside the trials, check your sum and the division.',
    'True. A quick check: the mean of 120, 126 and 117 is 121.0, between 117 and 126.'),
];

// ---------- C3. Graphs ----------
const tempX = colouring.rows.map((r) => r.x);
const tempY = colouring.rows.map((r) => r.mean);
const potX = potato.rows.map((r) => r.x);
const potY = potato.rows.map((r) => r.mean);
/** The same points with the axes swapped (the DPV across), sorted left to right as a student would draw them. */
function swapped(xs: string[], ys: number[]): { xs: string[]; ys: number[] } {
  const pts = xs.map((x, i) => ({ x: ys[i], y: Number(x) })).sort((a, b) => a.x - b.x);
  return { xs: pts.map((p) => String(p.x)), ys: pts.map((p) => p.y) };
}
const tempTitle = 'Effect of water temperature on mean time to spread';
const potTitle = 'Effect of sugar concentration on mean change in mass';

const C3: Item[] = [
  q('c3-axes', 'c3-axes-1', 'Which variable goes on the x-axis (across)?', 'The IDPV (what you changed)',
    [['The DPV (what you measured)', 'The DPV goes on the y-axis, going up.'],
      ['A control variable', 'Control variables are kept the same, so they are not graphed.'],
      ['The trial number', 'Plot the IDPV across and the mean DPV up.']],
    'Remember! The independent variable is on the X-axis and the dependent variable is on the Y-axis.'),
  tf('c3-axes', 'c3-axes-2', 'Food colouring test: which goes on the y-axis (up)?', ['Mean time (s)', 'Temperature (°C)'], 'Mean time (s)',
    'Temperature is the IDPV, so it goes across, on the x-axis.',
    'Temperature (°C) on x, mean time (s) on y.'),
  graph('c3-axes', 'c3-axes-3', 'Food colouring test. Which graph is drawn correctly?', [
    [{ title: tempTitle, x: 'Temperature (°C)', y: 'Mean time (s)', kind: 'scatter', xs: tempX, ys: tempY }, 'Correct: a title, IDPV on x, DPV on y, units on both axes.'],
    [{ title: tempTitle, x: 'Mean time (s)', y: 'Temperature (°C)', kind: 'scatter', ...swapped(tempX, tempY) }, 'The axes are swapped: the DPV is on the x-axis.'],
    [{ x: 'Temperature (°C)', y: 'Mean time (s)', kind: 'scatter', xs: tempX, ys: tempY }, 'No title. Add a title naming both variables.'],
    [{ title: tempTitle, x: 'Temperature', y: 'Time', kind: 'scatter', xs: tempX, ys: tempY }, 'No units on the axes. Add (°C) and (s).'],
  ], 'IDPV on x, DPV on y, a title, and units on both axes.'),

  q('c3-title-units', 'c3-title-units-1', 'A graph has no title. How do you fix it?', 'Add a title naming both variables',
    [['Add more colours', 'Colours do not tell the reader what the graph shows.'],
      ['Remove the axes labels', 'Labels are needed. Add a title too.'],
      ['Nothing, titles are optional', 'The task sheet says: write a title for your graph.']],
    'Graph with no title → add a title naming both variables.'),
  graph('c3-title-units', 'c3-title-units-2', 'Potato test. Which graph is drawn correctly?', [
    [{ title: potTitle, x: 'Sugar concentration (%)', y: 'Mean change in mass (g)', kind: 'scatter', xs: potX, ys: potY }, 'Correct: title, IDPV on x, DPV on y, units, and a line at 0 g.'],
    [{ title: potTitle, x: 'Sugar concentration', y: 'Mean change in mass', kind: 'scatter', xs: potX, ys: potY }, 'No units on the axes. Add (%) and (g).'],
    [{ x: 'Sugar concentration (%)', y: 'Mean change in mass (g)', kind: 'scatter', xs: potX, ys: potY }, 'No title. Add a title naming both variables.'],
    [{ title: potTitle, x: 'Mean change in mass (g)', y: 'Sugar concentration (%)', kind: 'scatter', ...swapped(potX, potY) }, 'The axes are swapped: the DPV is on the x-axis.'],
  ], 'Sugar concentration (%) on x, mean change in mass (g) on y; a line at 0 g.'),
  tf('c3-title-units', 'c3-title-units-3', 'The axis labels on a graph must show the units, like Time (s).', TF, 'True',
    'It is not false. The task sheet says: indicate the units.',
    'True. "Indicate the units" on both axes.'),

  q('c3-type', 'c3-type-1', 'The task sheet says to draw which kind of graph?', 'A scatter or bar chart',
    [['A pie chart', 'The task sheet asks for a scatter or bar chart.'],
      ['No graph, only a table', 'A graph is part of strand i.'],
      ['A drawing of the beaker', 'A drawing is not a graph of the data.']],
    'Use the space below to draw a scatter or bar chart. Write a title for your graph.'),
  q('c3-type', 'c3-type-2', 'Food colouring test: why is a scatter (or line) graph a good choice?', 'The temperatures are continuous numbers',
    [['Because it looks nicer', 'Choose the graph for the kind of data, not the look.'],
      ['Because there are only words on the x-axis', 'The x-axis has numbers: 10, 20, 40, 60 °C.'],
      ['Because there is no DPV', 'There is a DPV: the mean time (s).']],
    'Scatter/line graph because temperature is continuous numbers.'),
  graph('c3-type', 'c3-type-3', 'Which graph shows the MEAN times for the food colouring test (176.0, 121.0, 68.0, 38.0 s)?', [
    [{ title: tempTitle, x: 'Temperature (°C)', y: 'Mean time (s)', kind: 'bar', xs: tempX, ys: tempY }, 'Correct: the means 176.0, 121.0, 68.0, 38.0, with title and units.'],
    [{ title: tempTitle, x: 'Temperature (°C)', y: 'Mean time (s)', kind: 'bar', xs: tempX, ys: colouring.rows.map((r) => r.trials[0]) }, 'These bars are Trial 1 only (180, 120, 66, 35), not the means.'],
    [{ title: tempTitle, x: 'Temperature (°C)', y: 'Mean time (s)', kind: 'bar', xs: tempX, ys: colouring.rows.map((r) => r.trials.reduce((a, b) => a + b, 0)) }, 'These bars are the totals (528, 363…). They forgot to divide by 3.'],
  ], 'Graph the transformed data: the mean for each setting.'),
];

export const topics: Topic[] = [
  { id: 'D', title: 'The science: membranes, diffusion, osmosis', short: 'The science', items: D },
  { id: 'B1', title: 'Title and research question', short: 'Research question', items: B1 },
  { id: 'B2', title: 'Prediction and hypothesis', short: 'Hypothesis', items: B2 },
  { id: 'B3', title: 'Variables: IDPV, DPV, CV', short: 'Variables', items: B3 },
  { id: 'B4', title: 'Fair test, repeats, method, materials', short: 'Method', items: B4 },
  { id: 'C1', title: 'Raw data table', short: 'Raw table', items: C1 },
  { id: 'C2', title: 'Mean and transformed data', short: 'Mean', items: C2 },
  { id: 'C3', title: 'Graphs', short: 'Graph', items: C3 },
];
