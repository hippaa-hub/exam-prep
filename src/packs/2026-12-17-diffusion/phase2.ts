// Phase 2: Criterion C strands ii–v (conclusion, validity of the hypothesis and of the method, improvements)
// and the command words. Worked on the food colouring and potato experiments only, never pore size.
// "Write, then compare" questions are the app's written answers: she writes first, the model answer comes after.
import { idea, short } from '../../content/build';
import type { Item, Topic } from '../../content/types';
import { build, q, sort, TF, tf } from './items';

const RESULTS = 'Mean times: 176.0 s at 10 °C, 121.0 s at 20 °C, 68.0 s at 40 °C, 38.0 s at 60 °C.';

// ---------- C4. Observations, pattern and conclusion ----------
const C4: Item[] = [
  q('c4-observe', 'c4-observe-1', 'What goes in "Observations & Calculations"?', 'What the graph shows: the pattern, with numbers and calculations',
    [['Your hypothesis', 'The hypothesis is in Criterion B, before the experiment.'],
      ['The list of equipment', 'Equipment goes in Materials & Digital Tools.'],
      ['How to improve the test', 'Improvements are strand v, at the end.']],
    'Write down what you saw happening in the graph using scientific/mathematical reasoning. Identify the patterns in the data.'),
  tf('c4-observe', 'c4-observe-2', 'Observations should use numbers from your own data.', TF, 'True',
    'It is not false. Numbers from the data show the pattern clearly.',
    'True. "The data shows that as ___ increased, ___ increased/decreased from ___ to ___."'),

  q('c4-pattern', 'c4-pattern-1', `Food colouring test. ${RESULTS}\nWhich sentence describes the pattern best?`,
    'As temperature increased from 10 °C to 60 °C, the mean time fell from 176.0 s to 38.0 s.',
    [['The time changed.', 'It does not say which way, or give any numbers.'],
      ['As temperature increased, the time increased.', 'Look again: the times get smaller, so the time decreased.'],
      ['Hot water is nice.', 'This is an opinion, not a pattern in the data.']],
    'Say the direction (increased/decreased) and give the numbers from the start to the end.'),
  build('c4-pattern', 'c4-pattern-2', 'Potato test: 0% +0.27 g, 10% −0.12 g, 20% −0.40 g, 30% −0.58 g. Build the pattern sentence.', [
    ['The data shows that as', 'the sugar concentration increased from 0% to 30%,', ['the potato got bigger,', 'the time increased,']],
    ['the mean change in mass', 'decreased from +0.27 g to −0.58 g.', ['increased from +0.27 g to −0.58 g.', 'stayed the same.']],
  ], 'The data shows that as the sugar concentration increased from 0% to 30%, the mean change in mass decreased from +0.27 g to −0.58 g.'),

  q('c4-science', 'c4-science-1', 'Which sentence explains the food colouring pattern with science?',
    'Particles in warmer water have more kinetic energy, so they spread from high to low concentration faster.',
    [['Hot water is a nicer colour.', 'Colour is not a scientific reason for the speed.'],
      ['The beaker was bigger.', 'The beaker was kept the same, so it cannot explain the pattern.'],
      ['The stopwatch was faster.', 'The stopwatch measures time; it does not change it.']],
    'Higher temperature → faster diffusion, because particles have more kinetic energy and spread from high to low concentration faster.'),
  q('c4-science', 'c4-science-2', 'Potato test: in 0% sugar (pure water) the potato GAINED mass. Why?',
    'Inside the potato cells had the higher concentration, so water moved in by osmosis',
    [['Sugar moved into the potato', 'There was no sugar in pure water. It was water that moved.'],
      ['The potato grew in 30 minutes', 'It did not grow. Water moved into its cells.'],
      ['Water moved out of the potato', 'Then it would lose mass. It gained mass, so water moved in.']],
    'In pure water the potato GAINED mass, because the inside of the potato cells had the higher concentration, so water moved in.'),
  short('c4-write-1', 'c4-science', `Write, then compare. Food colouring test. ${RESULTS}\nWrite a conclusion: the pattern, with numbers, explained with science.`, [
    idea('The pattern: higher temperature, less time', 'decreas', 'fell', 'went down', 'less time', 'faster', 'shorter'),
    idea('Numbers from the data', '176', '38'),
    idea('The science reason', 'kinetic', 'particles', 'high to low', 'concentration'),
  ], 'As temperature increased from 10 °C to 60 °C, the mean time fell from 176.0 s to 38.0 s. Higher temperature → faster diffusion, because particles have more kinetic energy and spread from high to low concentration faster.'),
  short('c4-write-2', 'c4-science', 'Write, then compare. Potato test: in pure water (0% sugar) the potato pieces gained 0.27 g. Explain why.', [
    idea('Water moved into the potato', 'water moved in', 'into the potato', 'moved in', 'entered', 'went in', 'gained water'),
    idea('Higher concentration inside the cells', 'higher concentration', 'more concentrated', 'inside', 'more sugar'),
    idea('Osmosis across the membrane', 'osmosis', 'membrane'),
  ], 'In pure water the potato gained mass, because the inside of the potato cells had the higher concentration, so water moved in by osmosis across the semi-permeable cell membranes.', 2),
];

// ---------- C5. Validity of the hypothesis ----------
const C5: Item[] = [
  q('c5-supported', 'c5-supported-1', `Hypothesis: hotter water → the colour spreads in less time. ${RESULTS}\nThe hypothesis is…`, 'Supported',
    [['Not supported', 'The times fell at every temperature, just as predicted.'],
      ['Partly supported', 'Every result fits the hypothesis, so it is fully supported.']],
    'The hypothesis is supported: the mean time fell from 176.0 s to 38.0 s as the temperature rose.'),
  q('c5-supported', 'c5-supported-2', 'Hypothesis: more sugar → the potato loses more mass. Results: 0% +0.27 g, 10% −0.12 g, 20% −0.40 g, 30% −0.58 g.\nThe hypothesis is…', 'Supported',
    [['Not supported', 'The mass change fell at every step, as predicted.'],
      ['Partly supported', 'Every result fits, so it is fully supported.']],
    'Supported: the more sugar, the more mass the potato lost.'),
  q('c5-supported', 'c5-supported-3', 'Another class: 176.0 s at 10 °C, 121.0 s at 20 °C, 130.0 s at 40 °C, 38.0 s at 60 °C.\nHypothesis: hotter water → less time. The hypothesis is…', 'Partly supported',
    [['Supported', 'The 40 °C result does not fit: it is slower than at 20 °C.'],
      ['Not supported', 'Most results fit: the time fell overall from 176.0 s to 38.0 s.']],
    'Partly supported: most results fit, but 40 °C breaks the pattern. Say which result, and check it for an error.'),

  q('c5-why', 'c5-why-1', 'What is wrong with this evaluation?\n"My hypothesis was right."', 'No data, no pattern, no science',
    [['It is too long', 'It is very short. That is the problem: it gives no evidence.'],
      ['It should say "wrong"', 'Right or wrong is not the problem. It gives no evidence.'],
      ['Nothing is wrong', 'Without data and science it stays in the lowest band.']],
    'Conclusion "My hypothesis was right." → no data, no pattern, no science.'),
  q('c5-why', 'c5-why-2', 'A strong "validity of the hypothesis" answer has…', 'Supported or not, numbers from the data, and the science',
    [['Only "supported"', 'Add why: the numbers and the science.'],
      ['Only the equipment list', 'Equipment is not evidence for the hypothesis.'],
      ['A new hypothesis only', 'First say if your hypothesis was supported, with evidence.']],
    'My hypothesis was supported / partly supported / not supported because ___ (data and science). Was it what you expected?'),
  short('c5-write-1', 'c5-why', `Write, then compare. Hypothesis: hotter water → the colour spreads in less time. ${RESULTS}\nWas the hypothesis supported? Discuss it.`, [
    idea('Supported', 'support', 'right', 'correct', 'matched'),
    idea('Numbers from the data', '176', '38', '121', '68'),
    idea('The science reason', 'kinetic', 'particles', 'concentration', 'faster'),
  ], 'My hypothesis was supported. The mean time fell at every step, from 176.0 s at 10 °C to 38.0 s at 60 °C, as I predicted. This fits the science: warmer particles have more kinetic energy and diffuse faster. It was what I expected.'),
];

// ---------- C6. Validity of the method ----------
const C6: Item[] = [
  q('c6-controls', 'c6-controls-1', 'Food colouring test. Which sentence shows the method was valid?',
    'The method was fair because the volume of water and the size of the drop were kept the same.',
    [['The method was fun.', 'Fun is not a reason for being valid.'],
      ['The method was valid because I used food colouring.', 'Using colouring does not make it fair. Controls do.'],
      ['The method was valid because the times went down.', 'The results do not show the method was fair. The controls do.']],
    'The method was valid/fair because ___ was kept the same.'),
  tf('c6-controls', 'c6-controls-2', 'If a control variable changed during the test, the method is less valid.', TF, 'True',
    'It is not false. A changing CV could change the results too.',
    'True. "Did you control the variables properly?"'),

  q('c6-errors', 'c6-errors-1', 'Which is a possible error in the food colouring test?', 'Judging "evenly spread" by eye is subjective',
    [['Using 200 mL every time', 'That is a control. It makes the test fairer.'],
      ['Doing 3 trials', 'Repeats make results more reliable. They are not an error.'],
      ['Using a thermometer', 'A thermometer helps you measure the temperature well.']],
    'Possible error: judging "evenly spread" by eye is subjective; water cooled during the test.'),
  q('c6-errors', 'c6-errors-2', 'The hot water cooled during the test. What could this do to the results?',
    'Make the times longer than they should be, because cooler particles move more slowly',
    [['Nothing at all', 'Temperature is the IDPV. If it changes, the results change.'],
      ['Make the times shorter', 'Cooler water means slower particles, so longer times.'],
      ['Change the volume of water', 'Cooling changes the temperature, not the volume.']],
    'A possible error was ___; this could have made the results ___.'),

  q('c6-reliable', 'c6-reliable-1', 'Trials at 20 °C: 120, 126, 117 s. Are the results reliable?', 'Yes: the trials are close together',
    [['No: they are not all the same', 'Trials are never exactly the same. Close together is reliable.'],
      ['No: there should be only one trial', 'More trials make results more reliable, not less.'],
      ['We cannot tell', 'We can: the three trials are within 9 s of each other.']],
    '3 trials per temperature; trials were close together, so results are reliable.'),
  q('c6-reliable', 'c6-reliable-2', 'Trials: 120, 126, 190 s. What should you do?', 'Check the 190 s trial and repeat it: it is far from the others',
    [['Use 190 s as the mean', '190 s is one trial, not the mean.'],
      ['Nothing, it is fine', 'One trial far from the others is a sign of an error.'],
      ['Stop doing trials', 'Repeat it, so you have reliable data.']],
    'Did you repeat your reading enough times? A trial far from the others should be checked and repeated.'),
  tf('c6-reliable', 'c6-reliable-3', 'Enough repeats means at least 3 trials for each setting.', TF, 'True',
    'It is not false. The task sheet asks for at least 3 trials.',
    'True. At least 3 trials per setting.'),

  sort('c6-discuss', 'c6-discuss-1', 'Food colouring test. Sort into strengths and weaknesses of the method.', ['Strength', 'Weakness'],
    [['Volume kept at 200 mL', 0], ['3 close trials per temperature', 0], ['Same dropper for every drop', 0],
      ['Judging "evenly spread" by eye', 1], ['The water cooled during the test', 1]],
    'Strengths: controls kept the same, 3 close trials. Weaknesses: judging by eye, the water cooling.'),
  q('c6-discuss', 'c6-discuss-2', 'To DISCUSS the validity of your method, you should…', 'Give strengths AND weaknesses, with evidence',
    [['Only say it was good', 'Discuss means both sides, with evidence.'],
      ['Only list the equipment', 'Equipment is not an evaluation.'],
      ['Copy your method again', 'Evaluate the method; do not repeat it.']],
    'Identify your strengths and weaknesses in the investigation.'),
  short('c6-write-1', 'c6-discuss', 'Write, then compare. Discuss the validity of the method of the food colouring test (3 trials at each temperature, judged by eye).', [
    idea('What was controlled', 'kept the same', 'controlled', 'volume', 'drop', 'same'),
    idea('A possible error and its effect', 'by eye', 'subjective', 'cooled', 'error'),
    idea('Repeats', '3 trials', 'three trials', 'repeat', 'close', 'reliable'),
  ], 'Volume and drop size were controlled. Possible error: judging "evenly spread" by eye is subjective; water cooled during the test. 3 trials per temperature; trials were close together, so results are reliable.'),
];

// ---------- C7. Improvements and extensions ----------
const C7: Item[] = [
  q('c7-improve', 'c7-improve-1', 'Problem: judging "evenly spread" by eye. Which improvement fixes it?', 'Use a colour sensor, or a white card with a fixed colour chart',
    [['Look harder', 'Looking harder is still judging by eye.'],
      ['Do it once only', 'Fewer trials make results less reliable.'],
      ['Use hotter water', 'That changes the IDPV. It does not fix the judging.']],
    'Use a colour sensor or a white card with a fixed colour chart to decide when it is evenly spread.'),
  q('c7-improve', 'c7-improve-2', 'Problem: the water cooled during the test. Which improvement fixes it?', 'Keep the beaker in a water bath to hold the temperature steady',
    [['Use a bigger beaker', 'A bigger beaker still cools down.'],
      ['Use cold water only', 'Then you cannot test different temperatures.'],
      ['Write the results faster', 'Writing faster does not keep the water warm.']],
    'Keep the beaker in a water bath to hold the temperature steady.'),
  short('c7-write-1', 'c7-improve', 'Write, then compare. Describe one improvement to the food colouring test, and why it would help.', [
    idea('The improvement', 'water bath', 'colour sensor', 'colour chart', 'white card', 'sensor'),
    idea('Why it helps', 'accurate', 'reliable', 'steady', 'same temperature', 'because'),
  ], 'Keep the beaker in a water bath, so the temperature stays steady in each trial, because the water cooled during the test. This would make the results more accurate.'),

  q('c7-extend', 'c7-extend-1', 'Which is an EXTENSION (a further experiment), not an improvement?', 'Also test whether the size of the drop changes the time',
    [['Use a water bath to keep the temperature steady', 'That improves this experiment. It is not a new one.'],
      ['Use a colour sensor', 'That improves the measuring in this experiment.'],
      ['Do more trials', 'That makes this experiment more reliable.']],
    'To extend, I could also test ___. An extension is a further experiment for more evidence.'),
  tf('c7-extend', 'c7-extend-2', 'The task sheet asks for improvements AND what you would do if you had more time.', TF, 'True',
    'It is not false. Strand v has both questions.',
    'True. "If you would be given more time for this experiment, what would you do as a continuation/extension?"'),

  q('c7-real-life', 'c7-real-life-1', 'What is wrong with this improvement?\n"Do it in real life because it\'s more fun."', 'Real life only with very strong evidence, never because it is more interesting',
    [['Nothing, real life is always better', 'The teacher says you need very strong reasons for real life.'],
      ['It is too scientific', 'It has no science at all.'],
      ['It should say "more boring"', 'Fun or boring is not a scientific reason.']],
    'If the experiment is virtual and you say to conduct it in real life, you need very strong evidence, not because it will be more interesting.'),
  tf('c7-real-life', 'c7-real-life-2', 'For a virtual experiment, "do it in real life" can be an improvement only with very strong reasons.', TF, 'True',
    'It is not false. The task sheet says so.',
    'True. Very strong evidence, and never "because it will be more interesting".'),
];

// ---------- WORDS. Command words ----------
const W = ['State', 'Outline', 'Describe', 'Explain', 'Discuss'];
const WHY: Record<string, string> = {
  State: 'State = a short answer, no explanation.',
  Outline: 'Outline = a brief account or summary.',
  Describe: 'Describe = a detailed account.',
  Explain: 'Explain = give reasons or causes ("because…").',
  Discuss: 'Discuss = a balanced review, for and against, with evidence.',
};
const cmd = (concept: string, id: string, prompt: string, right: string, explain: string) =>
  q(concept, id, prompt, right, W.filter((w) => w !== right).map((w) => [w, WHY[w]] as [string, string]), explain);

const WORDS: Item[] = [
  cmd('w-state', 'w-state-1', 'Which command word means: give a short answer, no explanation?', 'State', WHY.State),
  q('w-state', 'w-state-2', '"State the IDPV of the food colouring test." What do you write?', 'Water temperature (°C)',
    [['A paragraph about particles', 'State means a short answer. No explanation needed.'],
      ['Water temperature, because hot water…', 'State needs no "because".'],
      ['Nothing', 'State still needs an answer: a short one.']],
    'State: give a short answer, no explanation.'),
  cmd('w-outline', 'w-outline-1', 'Which command word means: give a brief account or summary?', 'Outline', WHY.Outline),
  q('w-outline', 'w-outline-2', 'In Criterion B, which command word does the top band (7–8) use?', 'Outline',
    [['State', 'State is for the lower bands (3–4).'],
      ['Draw', 'Draw is not in the B rubric.'],
      ['List', 'List is not in the B rubric.']],
    'Top band B: outline a problem; outline a testable prediction using scientific reasoning; outline how to manipulate the variables.'),
  {
    id: 'w-outline-3', concept: 'w-outline', type: 'match', prompt: 'Match each command word to what it asks for.',
    pairs: [['State', 'A short answer, no explanation'], ['Outline', 'A brief account or summary'], ['Describe', 'A detailed account'],
      ['Explain', 'Reasons or causes ("because…")'], ['Discuss', 'For and against, with evidence']].map(([left, right]) => ({ left, right })),
    explain: 'State, outline, describe, explain, discuss: each asks for a little more.',
  },
  cmd('w-describe', 'w-describe-1', 'Which command word means: give a detailed account?', 'Describe', WHY.Describe),
  q('w-describe', 'w-describe-2', 'Criterion C, 7–8: "describe improvements or extensions". What does that ask for?', 'A detailed account of the improvement and how it helps',
    [['One word, like "water bath"', 'That only states it. Describe needs detail.'],
      ['A drawing only', 'Describe means writing a detailed account.'],
      ['The results again', 'Describe the improvement, not the results.']],
    'Describe = a detailed account.'),
  cmd('w-explain', 'w-explain-1', 'Which command word means: give reasons or causes ("because…")?', 'Explain', WHY.Explain),
  q('w-explain', 'w-explain-2', 'Which answer EXPLAINS why the colour spread faster in hot water?', 'Because particles in warmer water have more kinetic energy and move faster',
    [['The colour spread faster.', 'This states what happened, but gives no reason.'],
      ['It took 38.0 s at 60 °C.', 'This is data, not a reason.'],
      ['The water was hot.', 'This states a fact. Explain needs "because…" with science.']],
    'Explain: give reasons or causes. Your teacher wants "because…" with science.'),
  cmd('w-discuss', 'w-discuss-1', 'Which command word means: a balanced review, for and against, with evidence?', 'Discuss', WHY.Discuss),
  q('w-discuss', 'w-discuss-2', '"Discuss the validity of the method." What does that ask for?', 'Strengths and weaknesses, with evidence',
    [['Only the strengths', 'Discuss means both sides.'],
      ['Only "it was valid"', 'That only states it. Discuss needs evidence for and against.'],
      ['The method steps again', 'Evaluate the method, do not repeat it.']],
    'Discuss: a balanced review, with arguments for and against, supported by evidence.'),
];

export const phase2Topics: Topic[] = [
  { id: 'WORDS', title: 'Command words: state, outline, describe, explain, discuss', short: 'Command words', items: WORDS },
  { id: 'C4', title: 'Observations and conclusion', short: 'Conclusion', items: C4 },
  { id: 'C5', title: 'Validity of the hypothesis', short: 'Hypothesis check', items: C5 },
  { id: 'C6', title: 'Validity of the method', short: 'Method check', items: C6 },
  { id: 'C7', title: 'Improvements and extensions', short: 'Improvements', items: C7 },
];
