// The Learn cards: each topic is taught before it is tested. The science cards use the teacher's slides;
// the lab-skill cards use OTHER experiments (food colouring, potato, Example 3), never the pore-size test.
import type { LearnCard, Lesson } from '../../content/types';

type Step = [show: string, why: string];
type Tap = [question: string, options: string[], answer: number, why: string];

/** The quick check's options in a fixed but mixed order (from the card id), so the right one is not always first. */
function mixed(id: string, options: string[], answer: number): { options: string[]; answer: number } {
  const seed = [...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const shift = seed % options.length;
  const out = options.map((_, i) => options[(i + shift) % options.length]);
  return { options: out, answer: out.indexOf(options[answer]) };
}

function card(id: string, emoji: string, title: string, intro: string, steps: Step[], tap: Tap, remember: string): LearnCard {
  const { options, answer } = mixed(id, tap[1], tap[2]);
  return { id, emoji, title, intro, steps: steps.map(([show, why]) => ({ show, why })), tap: { question: tap[0], options, answer, why: tap[3] }, remember };
}

const D: Lesson = {
  topic: 'D',
  title: 'Membranes, diffusion and osmosis',
  blurb: 'The science behind your lab test, from your teacher\'s slides.',
  cards: [
    card('l-d-traffic', '🚦', 'Cells need two-way traffic', 'To survive, a cell must let things in and out.', [
      ['Take substances in: water and nutrients enter for energy.', 'Without them the cell has no energy.'],
      ['Remove wastes out: harmful cell wastes exit safely.', 'Wastes would harm the cell if they stayed.'],
    ], ['What goes OUT of a cell?', ['Harmful wastes', 'Water and nutrients only', 'Nothing'], 0, 'Harmful cell wastes exit safely.'],
    'In: water and nutrients. Out: wastes.'),
    card('l-d-sieve', '🥣', 'The membrane is like a sieve', 'Think of rinsing rice in a kitchen sieve.', [
      ['Full of tiny holes: microscopic openings dot the outer membrane.', 'Like the holes in a sieve.'],
      ['Size matters: small water slips through; big particles stop.', 'Water runs out of the sieve; the rice stays in.'],
    ], ['Why does the rice stay in the sieve?', ['It is bigger than the holes', 'It is heavier', 'It is colder'], 0, 'Size matters: big particles stop.'],
    'Membranes act like sieves with tiny holes. Size matters.'),
    card('l-d-semi', '🚪', 'Semi-permeable', 'A big word with a simple meaning. Semi = half.', [
      ['Semi-permeable means letting some substances cross while controlling others.', 'Some get through, some do not.'],
      ['Free pass: tiny water molecules fit easily through membrane holes.', 'Water is small.'],
      ['Controlled entry: large sucrose (sugar) molecules are too big to pass freely.', 'Sucrose is big.'],
    ], ['Which molecules are too big to pass freely?', ['Sucrose', 'Water', 'All of them'], 0, 'Large sucrose molecules are too big to pass freely.'],
    'Water: free pass. Sucrose: too big.'),
    card('l-d-diffusion', '💧', 'Diffusion', 'Molecules naturally spread out from crowded spaces. Think of ink in a glass of water.', [
      ['High concentration: a crowded area with many particles.', 'Where the ink drop goes in.'],
      ['Low concentration: an open space with few particles.', 'The clear water around it.'],
      ['Particles spread from high to low concentration until they are equal everywhere.', 'Then the colour is even.'],
    ], ['Diffusion goes from…', ['High to low concentration', 'Low to high concentration', 'Left to right'], 0, 'Diffusion spreads particles from high to low concentration.'],
    'High → low, until equal everywhere.'),
    card('l-d-osmosis', '🌊', 'Osmosis', 'The special movement of water across a semi-permeable membrane (Figure 2.18).', [
      ['Blue water moves right: water flows toward the higher sucrose concentration.', 'Water moves to the side with more sugar.'],
      ['Red sucrose stays put: large sugar molecules cannot fit through the holes.', 'Only the water crosses.'],
    ], ['In osmosis, what moves across the membrane?', ['Water', 'Sucrose', 'Both'], 0, 'Water moves; the sucrose stays put.'],
    'Osmosis = water across a semi-permeable membrane, toward more sugar.'),
    card('l-d-balance', '⚖️', 'How osmosis balances concentrations', 'Three steps, in order.', [
      ['1. Water crosses over: it moves from the low to the high substance side.', 'Toward more sucrose.'],
      ['2. Volumes shift: one side gets more concentrated, the other more dilute.', 'The side that lost water is more concentrated.'],
      ['3. Equal balance: the flow stops once the concentrations match.', 'Then nothing more changes.'],
    ], ['When does the flow of water stop?', ['When the concentrations match', 'After one minute', 'Never'], 0, 'Flow stops once concentrations match.'],
    'Three big ideas: sieves with tiny holes; diffusion high → low; osmosis moves water until equal.'),
  ],
};

const B1: Lesson = {
  topic: 'B1',
  title: 'The title and research question',
  blurb: 'Criterion B strand i: say exactly what you will test.',
  cards: [
    card('l-b1-pattern', '❓', 'The research question pattern', 'Strand i: describe a problem or question to be tested. Example: food colouring in water.', [
      ['Pattern: "How does [what I change] affect [what I measure]?"', 'Name BOTH variables.'],
      ['Add units: "How does the temperature of water (°C) affect the time (s) it takes for a drop of food colouring to spread evenly through 200 mL of water?"', 'Units make it exact.'],
      ['Title of investigation: a short name, for example "Temperature and diffusion".', 'The task sheet has a box for the title too.'],
    ], ['What must a research question name?', ['Both variables, with units', 'Only the equipment', 'The answer'], 0, 'Name what you change and what you measure, with units.'],
    'How does … (unit) affect … (unit)?'),
    card('l-b1-spot', '🔎', 'Spot a weak question', 'Can you see what is missing?', [
      ['"Does temperature affect stuff?"', '"Stuff" cannot be measured.'],
      ['It does not name the measured variable or units.', 'What is measured? In what unit?'],
      ['Better: "How does the temperature of water (°C) affect the time (s) for food colouring to spread evenly?"', 'Now both variables are named.'],
    ], ['What is wrong with "Does temperature affect stuff?"', ['No measured variable or units', 'It is too long', 'Nothing'], 0, 'It does not name the measured variable or units.'],
    'No "stuff". Name what you measure, with its unit.'),
  ],
};

const B2: Lesson = {
  topic: 'B2',
  title: 'Prediction and hypothesis',
  blurb: 'Strand ii: what will happen, and WHY, with science.',
  cards: [
    card('l-b2-two', '🔮', 'Prediction and hypothesis', 'The task sheet has two parts in strand ii.', [
      ['Prediction: what do you think will happen?', 'Example: "The hotter the water, the faster the colour will spread."'],
      ['Hypothesis: explain WHY you think things will be as you predict.', 'This is where the science goes.'],
      ['7–8 band: "outline a testable prediction using scientific reasoning".', 'No science, no top band.'],
    ], ['Which one explains WHY?', ['The hypothesis', 'The prediction', 'The title'], 0, 'The hypothesis explains why, using scientific reasoning.'],
    'Prediction = what. Hypothesis = what + why.'),
    card('l-b2-ifthen', '🧩', 'If… then… because…', 'A hypothesis in three parts. Example: food colouring.', [
      ['If the water temperature is increased,', 'What you change.'],
      ['then the colouring will spread evenly in less time,', 'What you expect to happen.'],
      ['because particles in warmer water have more kinetic energy and move faster, so they diffuse from high to low concentration more quickly.', 'The science reason.'],
    ], ['Which part holds the science?', ['because…', 'If…', 'then…'], 0, 'The "because" part holds the scientific reasoning.'],
    'If … then … because (science).'),
    card('l-b2-osmosis', '🥔', 'Another example: potato in sugar', 'This one uses osmosis.', [
      ['If the sugar concentration is higher,', 'What you change.'],
      ['then the potato pieces will lose more mass,', 'What you expect.'],
      ['because water moves by osmosis across the semi-permeable cell membranes toward the higher sugar concentration, out of the potato.', 'Science words: osmosis, semi-permeable, concentration.'],
    ], ['Which "because" is scientific?', ['…water moves by osmosis toward more sugar', '…because I think so', '…because it is fun'], 0, 'Use science words: osmosis, concentration, membrane.'],
    'Never "because I think so". Always a science reason.'),
  ],
};

const B3: Lesson = {
  topic: 'B3',
  title: 'The variables',
  blurb: 'Strand iii: one IDPV, one DPV and three CVs.',
  cards: [
    card('l-b3-three', '🎛️', 'Three kinds of variable', 'Example: food colouring in water at different temperatures.', [
      ['IDPV (independent): what you CHANGE. Water temperature (°C): 10, 20, 40, 60 °C.', 'Only one IDPV.'],
      ['DPV (dependent): what you MEASURE. Time for the colour to spread evenly (s).', 'It depends on the IDPV.'],
      ['CV (control): what you KEEP THE SAME. Volume of water, size of drop, same beaker, no stirring.', 'The table asks for three CVs.'],
    ], ['The time to spread (s) is the…', ['DPV', 'IDPV', 'CV'], 0, 'You measure it, so it is the DPV.'],
    'IDPV: I change. DPV: I measure. CV: I keep the same.'),
    card('l-b3-how', '📏', 'Say HOW for each variable', 'The table\'s last column: outline how to change, observe and measure, or keep the same.', [
      ['IDPV: change it to 10, 20, 40, 60 °C; check with a thermometer.', 'Say the values you will use.'],
      ['DPV: measure the time with a stopwatch, in seconds.', 'Name the tool and the unit.'],
      ['CV: keep the volume at 200 mL, measured with a measuring cylinder.', 'Say how you keep it the same.'],
    ], ['How do you keep the volume the same?', ['Measure 200 mL with a measuring cylinder', 'Guess it', 'Use a thermometer'], 0, 'Measure it the same way every time.'],
    'For each variable: change it, measure it, or keep it the same, and HOW.'),
    card('l-b3-trap', '⚠️', 'A common mistake', 'One variable can only have one job.', [
      ['"Time" written as the IDPV and as a CV.', 'Can you change it and keep it the same at once?'],
      ['The same variable can\'t be both.', 'Each variable is in one row only.'],
    ], ['Can one variable be both IDPV and CV?', ['No', 'Yes', 'Only on Mondays'], 0, 'No. Each variable has one job.'],
    'One variable, one job.'),
  ],
};

const B4: Lesson = {
  topic: 'B4',
  title: 'Fair test, method and materials',
  blurb: 'Strand iv: a logical, complete and safe method.',
  cards: [
    card('l-b4-fair', '⚖️', 'A fair test', 'Change one thing only.', [
      ['Change only the IDPV.', 'Then you know what caused the change.'],
      ['Keep the CVs the same.', 'Same volume, same drop size, no stirring.'],
      ['Repeat: at least 3 trials for each setting.', 'Close results show they are reliable.'],
    ], ['How many trials at each setting?', ['At least 3', '1', '2'], 0, 'At least 3 trials per setting.'],
    'Fair = one change. Reliable = at least 3 trials.'),
    card('l-b4-method', '📝', 'Writing the method', 'Method: how you will carry out your experiment. Example: food colouring.', [
      ['1. Measure 200 mL of water with a measuring cylinder.', 'Numbered steps.'],
      ['2. Pour it into the beaker and check the temperature with a thermometer.', 'In order.'],
      ['3. Add 1 drop of food colouring and start the stopwatch. 4. Stop it when the colour is evenly spread.', 'Say when to start and stop timing.'],
      ['5. Repeat 3 times for each temperature.', 'Say how many trials.'],
    ], ['What makes a good method?', ['Numbered steps someone could repeat', 'One long sentence', 'Only the results'], 0, 'Someone else must be able to repeat it exactly.'],
    'Numbered steps, in order, with the number of trials.'),
    card('l-b4-materials', '🧰', 'Materials and digital tools', 'List everything you use.', [
      ['Food colouring test: beaker, measuring cylinder, thermometer, dropper, food colouring, stopwatch.', 'Every tool in the method.'],
      ['For a virtual experiment, the task sheet asks for: the simulation software, the specific tools and sliders, and the timing device.', 'Name exactly what you used.'],
    ], ['Which must be in the materials list?', ['The timing device', 'Your hypothesis', 'Your results'], 0, 'List the software, the sliders and the timer.'],
    'Every tool, including the timer.'),
  ],
};

const C1: Lesson = {
  topic: 'C1',
  title: 'The raw data table',
  blurb: 'Criterion C strand i: present the data you collected.',
  cards: [
    card('l-c1-table', '📋', 'A raw data table', 'Example: the food colouring results.', [
      ['Title: "The effect of water temperature on the time for food colouring to spread evenly".', 'Name both variables.'],
      ['Headers with units: Temperature (°C) | Trial 1 (s) | Trial 2 (s) | Trial 3 (s).', 'The unit goes in the header, once.'],
      ['Row: 20 | 120 | 126 | 117.', 'The IDPV first, then every trial.'],
    ], ['Where does the unit go?', ['In the header, in brackets', 'After every number', 'Nowhere'], 0, 'Headers with the variable names and their units.'],
    'Title, headers with units, at least 3 trials.'),
    card('l-c1-raw', '🧪', 'Raw or transformed?', 'Two different tables.', [
      ['Raw data: the numbers exactly as you measured them, every trial.', '120, 126, 117.'],
      ['Transformed data: what you worked out from them, like the mean.', '121.0.'],
    ], ['The mean is…', ['Transformed data', 'Raw data', 'A variable'], 0, 'The mean is worked out from the raw data.'],
    'Raw = measured. Transformed = worked out.'),
  ],
};

const C2: Lesson = {
  topic: 'C2',
  title: 'The mean',
  blurb: 'Transform your data: the mean for each setting.',
  cards: [
    card('l-c2-mean', '➗', 'How to find the mean', 'Mean = (trial 1 + trial 2 + trial 3) ÷ 3.', [
      ['Food colouring at 20 °C: 120, 126, 117 s.', 'Three trials.'],
      ['Add: 120 + 126 + 117 = 363.', 'The total.'],
      ['Divide by 3: 363 ÷ 3 = 121.0 s.', 'Divide by the number of trials.'],
    ], ['Mean of 120, 126, 117?', ['121.0', '363', '126'], 0, '(120 + 126 + 117) ÷ 3 = 363 ÷ 3 = 121.0 s.'],
    'Add, then divide by the number of trials.'),
    card('l-c2-check', '✅', 'Check your mean', 'Two quick checks.', [
      ['The mean is between the smallest and biggest trial.', '121.0 is between 117 and 126.'],
      ['363 is not the mean: that is the total. Forgot to divide by 3!', 'A very common slip.'],
      ['Give the mean to 1 decimal place, with its unit: 121.0 s.', 'Like the table in the example.'],
    ], ['A mean of 363 for 120, 126, 117 means…', ['They forgot to divide by 3', 'It is right', 'They multiplied'], 0, '363 is the total. Divide by 3.'],
    'Is the mean between the trials? Did I divide?'),
    card('l-c2-minus', '🥔', 'Negative numbers', 'The potato pieces can lose mass. Example: 10% sugar.', [
      ['Change in mass: −0.10, −0.14, −0.12 g.', 'Minus = the potato lost mass.'],
      ['Add: −0.10 + −0.14 + −0.12 = −0.36.', 'Keep the minus.'],
      ['Divide by 3: −0.36 ÷ 3 = −0.12 g.', 'Same rule as always.'],
    ], ['The potato in 0% sugar GAINED mass. Why?', ['Water moved into the potato cells', 'Sugar moved in', 'It grew'], 0, 'Inside the potato cells had the higher concentration, so water moved in.'],
    'A minus means a loss. Keep the sign.'),
  ],
};

const C3: Lesson = {
  topic: 'C3',
  title: 'The graph',
  blurb: 'Strand i: a scatter or bar chart with a title, axes and units.',
  cards: [
    card('l-c3-axes', '📈', 'Which variable goes where?', 'Remember! The task sheet says it.', [
      ['The independent variable (IDPV) is on the x-axis, across.', 'Food colouring: Temperature (°C).'],
      ['The dependent variable (DPV) is on the y-axis, going up.', 'Food colouring: Mean time (s).'],
      ['Plot the means from your transformed table.', '176.0, 121.0, 68.0, 38.0 s.'],
    ], ['What goes on the y-axis?', ['The DPV', 'The IDPV', 'A control variable'], 0, 'IDPV on x, DPV on y.'],
    'IDPV across (x), DPV up (y).'),
    card('l-c3-check', '🏷️', 'Title, units and type', 'Three things the teacher looks for.', [
      ['A title naming both variables: "Effect of water temperature on mean time to spread".', 'No title = marks lost.'],
      ['Units on both axes: (°C) and (s).', 'Indicate the units.'],
      ['A scatter or bar chart. Food colouring: scatter, because temperature is continuous numbers.', 'The task sheet allows scatter or bar.'],
    ], ['A graph has axes "Temperature" and "Time". What is missing?', ['The units', 'Colours', 'Nothing'], 0, 'Add (°C) and (s).'],
    'Title + IDPV on x + DPV on y + units.'),
  ],
};

const WORDS: Lesson = {
  topic: 'WORDS',
  title: 'Command words',
  blurb: 'State, outline, describe, explain, discuss: what each one asks for.',
  cards: [
    card('l-w-five', '🗣️', 'Five command words', 'The command word tells you how much to write.', [
      ['State: give a short answer, no explanation.', 'The IDPV is water temperature (°C).'],
      ['Outline: give a brief account or summary.', 'The top band in Criterion B uses "outline".'],
      ['Describe: give a detailed account.', 'C v, 7–8: "describe improvements".'],
      ['Explain: give reasons or causes ("because…").', 'Your teacher wants you to explain more.'],
      ['Discuss: a balanced review, for and against, with evidence.', 'C iii and iv, 7–8: "discuss the validity".'],
    ], ['Which command word needs "because…"?', ['Explain', 'State', 'Outline'], 0, 'Explain = give reasons or causes.'],
    'State < outline < describe < explain < discuss.'),
    card('l-w-ladder', '🪜', 'Climbing the bands', 'The same answer can get more marks with more explaining. Food colouring hypothesis:', [
      ['3–4 (state): "The hotter the water, the faster the colour will spread."', 'A prediction only.'],
      ['7–8 (outline using scientific reasoning): "…because particles in warmer water have more kinetic energy and move faster."', 'The science reason lifts it to the top.'],
      ['Open the Band ladder on Home to compare every strand.', 'Tap two bands to see the difference.'],
    ], ['What lifts an answer to 7–8?', ['Scientific reasoning', 'Longer words', 'Nicer handwriting'], 0, 'The top band needs scientific reasoning.'],
    'Do not just state: explain with science.'),
  ],
};

const C4: Lesson = {
  topic: 'C4',
  title: 'Observations and conclusion',
  blurb: 'Strand ii: the pattern, with numbers, explained with science.',
  cards: [
    card('l-c4-pattern', '🔍', 'Describe the pattern', 'Food colouring: 176.0 s at 10 °C, 121.0 s at 20 °C, 68.0 s at 40 °C, 38.0 s at 60 °C.', [
      ['Which way does it go? As the temperature went up, the time went down.', 'Look at the graph.'],
      ['Give numbers: "As temperature increased from 10 °C to 60 °C, the mean time fell from 176.0 s to 38.0 s."', 'Start and end values.'],
      ['Sentence starter: "The data shows that as ___ increased, ___ increased/decreased from ___ to ___."', 'Use it in your report.'],
    ], ['What must a pattern sentence have?', ['The direction and numbers', 'Only "it changed"', 'Your opinion'], 0, 'Which way, and the numbers.'],
    'Which way + numbers.'),
    card('l-c4-science', '🧠', 'Explain it with science', 'Then say WHY, with science.', [
      ['"Higher temperature → faster diffusion,"', 'The relationship between the variables.'],
      ['"because particles have more kinetic energy and spread from high to low concentration faster."', 'The science reason.'],
      ['Potato in pure water gained mass, because the inside of the potato cells had the higher concentration, so water moved in.', 'Osmosis explains the potato.'],
    ], ['Which word starts the science part?', ['because', 'and', 'then'], 0, '"This happens because ___ (science)."'],
    'Pattern + numbers + because (science).'),
  ],
};

const C5: Lesson = {
  topic: 'C5',
  title: 'Was the hypothesis supported?',
  blurb: 'Strand iii: discuss the validity of the hypothesis.',
  cards: [
    card('l-c5-three', '✅', 'Supported, partly, or not', 'Compare how your results match your hypothesis.', [
      ['Supported: every result fits.', 'Food colouring: the time fell at every temperature.'],
      ['Partly supported: most results fit, but not all.', 'Say which result does not fit.'],
      ['Not supported: the results go the other way, or show no pattern.', 'That is fine too: say why.'],
    ], ['Most results fit, one does not. The hypothesis is…', ['Partly supported', 'Supported', 'Not supported'], 0, 'Partly supported, and name the result that breaks the pattern.'],
    'Supported / partly supported / not supported, because…'),
    card('l-c5-discuss', '⚖️', 'Discuss it', 'The top band says "discuss the validity".', [
      ['"My hypothesis was right." gives no data, no pattern, no science.', 'Bottom band.'],
      ['Add the numbers: "The mean time fell from 176.0 s at 10 °C to 38.0 s at 60 °C."', 'Evidence.'],
      ['Add the science, and say if it was what you expected.', 'The task sheet asks: "Was it what you expected?"'],
    ], ['What does "My hypothesis was right." lack?', ['Data, pattern and science', 'Nothing', 'A title'], 0, 'No data, no pattern, no science.'],
    'Supported? + numbers + science + expected?'),
  ],
};

const C6: Lesson = {
  topic: 'C6',
  title: 'Was the method valid?',
  blurb: 'Strand iv: controls, errors, repeats, strengths and weaknesses.',
  cards: [
    card('l-c6-questions', '🧐', 'The task sheet\'s questions', 'Answer these about your method.', [
      ['Did you control the variables properly?', 'Food colouring: volume and drop size were controlled.'],
      ['What errors were in your measurements? Did you meet difficulties?', 'Judging "evenly spread" by eye; the water cooled.'],
      ['Did you repeat enough times? Was your sample well-chosen?', '3 trials per temperature, close together.'],
    ], ['Which is a possible error?', ['Judging by eye', '3 close trials', 'Same volume'], 0, 'Judging "evenly spread" by eye is subjective.'],
    'Controls, errors, repeats, sample.'),
    card('l-c6-both', '⚖️', 'Both sides', 'Discuss = strengths AND weaknesses, with evidence.', [
      ['Strength: "The method was fair because the volume was kept the same."', 'The method was valid/fair because ___ was kept the same.'],
      ['Weakness: "A possible error was the water cooling; this could have made the times longer."', 'Say the error AND its effect.'],
      ['Reliability: "3 trials were close together, so the results are reliable."', 'Close trials = reliable.'],
    ], ['A weakness sentence should say…', ['The error and its effect', 'Only "it was bad"', 'The equipment list'], 0, 'A possible error was ___; this could have made the results ___.'],
    'Strength + weakness + effect.'),
  ],
};

const C7: Lesson = {
  topic: 'C7',
  title: 'Improvements and extensions',
  blurb: 'Strand v: how to make it better, and what to test next.',
  cards: [
    card('l-c7-improve', '🔧', 'An improvement fixes a problem', 'Start from a weakness you found.', [
      ['Problem: judging by eye → use a colour sensor or a white card with a colour chart.', 'More accurate.'],
      ['Problem: the water cooled → keep the beaker in a water bath.', 'Steady temperature.'],
      ['Say why: "To improve, I would ___, because this would make the results more accurate/reliable."', 'Describe = detail.'],
    ], ['The water cooled. Best improvement?', ['A water bath', 'A bigger beaker', 'Look harder'], 0, 'A water bath holds the temperature steady.'],
    'Problem → fix → why it helps.'),
    card('l-c7-extend', '🚀', 'An extension, and a warning', 'The task sheet has a second question.', [
      ['"If you had more time, what would you do next?" That is an extension: a further experiment.', 'To extend, I could also test ___.'],
      ['For a virtual experiment, "do it in real life" needs very strong evidence.', 'Never "because it will be more interesting".'],
    ], ['Is "do it in real life because it is more fun" OK?', ['No', 'Yes'], 0, 'Only with very strong evidence, never "more fun".'],
    'Improve AND extend. No "more fun".'),
  ],
};

export const lessons: Lesson[] = [D, WORDS, B1, B2, B3, B4, C1, C2, C3, C4, C5, C6, C7];
