// D3: Democracy lesson 03 "Who has the power to decide?" - the kinds of democracy, its principles,
// its advantages and challenges, and majority rule versus minority rights (the 70% debate).
import { idea, match, pair, short, withConcepts } from '../../content/build';
import type { ChoiceItem, PairItem, Topic } from '../../content/types';

/** A choice with a reason for every wrong option. The right answer comes first. */
export const ch = (id: string, prompt: string, correct: string, wrong: [string, string][], explain: string): ChoiceItem => ({
  id, type: 'choice', prompt, options: [correct, ...wrong.map(([o]) => o)], answer: 0, explain,
  whyNot: Object.fromEntries(wrong),
});

/** This or That with a reason why the other button is wrong. */
export const tt = (id: string, prompt: string, options: [string, string], correct: string, explain: string, whyOther: string): PairItem => {
  const base = pair(id, prompt, options, correct, explain);
  const other = options[1 - base.answer];
  return { ...base, whyNot: { [other]: whyOther } };
};

const PP: [string, string] = ['Parliamentary democracy', 'Presidential democracy'];
const pp = 'Parliamentary: the government comes from parliament and a prime minister leads it. Presidential: the president is elected separately from the legislature.';

export const d3: Topic = {
  id: 'D3',
  title: 'Democracy: the kinds and the principles',
  short: 'Kinds of democracy',
  items: withConcepts([
    // Parliamentary, presidential, semi-presidential (detective files B, C, D)
    tt('d3-pp-1', 'Citizens elect parliament, and the prime minister leads the government.', PP, 'Parliamentary democracy', pp,
      'In a presidential democracy the president is elected on their own, not chosen from parliament.'),
    tt('d3-pp-2', 'Citizens elect a president who leads the executive separately from the legislature.', PP, 'Presidential democracy', pp,
      'In a parliamentary democracy the leader comes from parliament. Here the president is elected separately.'),
    tt('d3-pp-3', 'The United Kingdom and India.', PP, 'Parliamentary democracy', pp,
      'The UK and India have a prime minister who comes from parliament, not a separately elected president.'),
    tt('d3-pp-4', 'The United States of America.', PP, 'Presidential democracy', pp,
      'The USA has no prime minister. Its president is elected separately from Congress.'),
    ch('d3-pp-semi', 'Citizens elect both a president and a parliament, and a prime minister also leads the government. What is this?',
      'Semi-presidential democracy', [
        ['Direct democracy', 'In a direct democracy citizens vote on decisions themselves. Here they elect leaders.'],
        ['Absolute monarchy', 'There is no monarch here. Citizens elect a president and a parliament.'],
        ['Presidential democracy', 'A presidential democracy has no prime minister. This one has both.'],
      ], 'Semi-presidential: a president and a prime minister share power. France is an example.'),
    ch('d3-pp-diff', 'Which is a difference between parliamentary and presidential democracy?',
      'In a parliamentary democracy the government comes from parliament; in a presidential one the president is elected separately', [
        ['Only presidential democracies hold elections', 'Both kinds hold free elections.'],
        ['A parliamentary democracy always has a king', 'Some do, like the UK, but India has no king and is parliamentary.'],
        ['In a presidential democracy citizens cannot vote', 'Citizens vote in both kinds. In a presidential one they elect the president.'],
      ], pp),
    match('d3-pp-match', 'Match each democracy to its kind.', [
      ['Switzerland', 'Direct democracy'],
      ['United Kingdom', 'Parliamentary democracy'],
      ['USA', 'Presidential democracy'],
      ['France', 'Semi-presidential democracy'],
    ], 'Switzerland: referendums. UK: prime minister from parliament. USA: president elected separately. France: president and prime minister.'),
    short('d3-pp-w', 'd3-parl-pres', 'Give one difference between parliamentary and presidential democracy.', [
      idea('Parliamentary: the government or prime minister comes from parliament', 'parliament', 'prime minister', 'pm'),
      idea('Presidential: the president is elected separately', 'president', 'separately', 'separate', 'elected'),
    ], 'In a parliamentary democracy, like the UK or India, the government comes from parliament and a prime minister leads it. In a presidential democracy, like the USA, the president is elected separately from the legislature.'),

    // Direct and representative (detective file A, exit ticket 2)
    tt('d3-dr-1', 'Citizens vote directly on important national decisions through referendums.', ['Direct democracy', 'Representative democracy'], 'Direct democracy',
      'Voting on the decision yourself is direct democracy, like in Switzerland.',
      'In a representative democracy people elect others to decide for them. Here they vote on the decision themselves.'),
    tt('d3-dr-2', 'Citizens elect MPs who make laws for them.', ['Direct democracy', 'Representative democracy'], 'Representative democracy',
      'Electing people who decide for you is representative democracy.',
      'In a direct democracy citizens decide themselves. Here they elect MPs to decide.'),
    short('d3-dr-w', 'd3-direct-rep', 'Explain one difference between direct and representative democracy.', [
      idea('Direct: citizens vote on decisions themselves', 'themselves', 'directly', 'referendum', 'vote on'),
      idea('Representative: citizens elect representatives who decide', 'representative', 'elect', 'mp', 'decide for'),
    ], 'In a direct democracy citizens vote on decisions themselves, for example in referendums in Switzerland. In a representative democracy citizens elect representatives, such as MPs, who make decisions for them.'),

    // The principles and the role of elections (exit tickets 3 and 5)
    ch('d3-pr-elect', 'What is the role of elections in a democracy?', 'Citizens choose their leaders and can replace them', [
      ['The leader chooses who can vote', 'In a democracy every adult citizen can vote. The leader does not choose.'],
      ['Elections show who the heir is', 'An heir is part of a monarchy, not of an election.'],
      ['Elections let the army choose the leader', 'Leaders chosen by the army belong to a military dictatorship.'],
    ], 'Elections let citizens choose leaders and vote them out. So leaders are accountable.'),
    ch('d3-pr-fair', 'What makes an election free and fair?', 'Secret, regular voting with a real choice, and every vote counts equally', [
      ['Only one party can stand', 'With one party there is no real choice, so it is not free and fair.'],
      ['The leader counts the votes alone', 'A leader counting alone could cheat. Fair elections are open and checked.'],
      ['Only rich people can vote', 'In a fair election every adult citizen\'s vote counts the same.'],
    ], 'Free and fair: secret, regular, a real choice, every vote equal.'),
    ch('d3-pr-rights', 'Why are citizens\' rights important in a democracy?', 'They protect people and let them take part and criticise leaders', [
      ['They let the leader stay for life', 'Rights limit leaders. They do not keep a leader in power.'],
      ['They stop people from voting', 'Voting is itself a right. Rights help people take part.'],
      ['They let the majority do anything', 'Rights also protect minorities from the majority.'],
    ], 'Rights like free speech, a free press and equality protect people and let them take part.'),
    ch('d3-pr-success', '"A democracy is successful when…" Which ending fits the lesson best?',
      '…citizens take part freely, elections are free and fair, and everyone follows the law', [
        ['…one party wins every election', 'If one party always wins with no real choice, it is not a working democracy.'],
        ['…the leader never has to explain decisions', 'Leaders in a democracy must explain decisions. That is accountability.'],
        ['…nobody criticises the government', 'Criticism is a sign of a healthy democracy, not a problem.'],
      ], 'Participation, free and fair elections, the rule of law and protected rights make a democracy work.'),
    short('d3-pr-w', 'd3-principles', 'What is the role of elections in a democracy?', [
      idea('Citizens choose their leaders', 'choose', 'elect', 'vote for'),
      idea('Leaders can be replaced or voted out', 'replace', 'vote out', 'voted out', 'remove', 'accountable'),
      idea('Elections must be free and fair', 'free', 'fair', 'secret'),
    ], 'Elections let citizens choose their leaders and replace them if they do a bad job, so leaders are accountable. Elections must be free and fair: secret, regular, with a real choice.', 2),

    // Advantages and challenges (exit ticket 6)
    tt('d3-ac-1', 'Leaders can be questioned and voted out.', ['Advantage of democracy', 'Challenge of democracy'], 'Advantage of democracy',
      'Accountability is an advantage: power changes peacefully.',
      'This is a good thing about democracy: leaders must answer to the people.'),
    tt('d3-ac-2', 'Decisions can be slow because debate takes time.', ['Advantage of democracy', 'Challenge of democracy'], 'Challenge of democracy',
      'Slow decisions are a challenge of democracy.',
      'Slow decisions are a problem, not an advantage.'),
    tt('d3-ac-3', 'False information can mislead voters.', ['Advantage of democracy', 'Challenge of democracy'], 'Challenge of democracy',
      'Misinformation is a challenge: voters can be misled.',
      'Being misled is a problem for democracy, not a strength.'),
    tt('d3-ac-4', 'Citizens can take part and share their views freely.', ['Advantage of democracy', 'Challenge of democracy'], 'Advantage of democracy',
      'Participation and free speech are advantages of democracy.',
      'Taking part freely is a strength of democracy, not a problem.'),
    short('d3-ac-w', 'd3-adv-challenge', 'Give one advantage and one challenge of democracy.', [
      idea('Advantage: accountability, participation or rights', 'accountab', 'voted out', 'vote out', 'take part', 'freedom', 'rights', 'peaceful'),
      idea('Challenge: slow decisions, misinformation or ignored minorities', 'slow', 'time', 'misinformation', 'false', 'minorit'),
    ], 'Advantage: leaders are accountable, because citizens can question them and vote them out, so power changes peacefully. Challenge: decisions can be slow because debate takes time.'),

    // Majority rule and minority rights (the 70% debate)
    ch('d3-mm-70', '70% of citizens vote for a law that stops a minority from expressing its opinions. What does the lesson say?',
      'Democracy is not always fair: minority rights must be protected too', [
        ['It is fair, because the majority always decides', 'Majority rule alone can take away a minority\'s rights. That is not fair.'],
        ['The minority should leave the country', 'In a democracy everyone keeps their rights, including minorities.'],
        ['Elections should be stopped', 'The answer is protecting rights, not stopping elections.'],
      ], 'A majority can still be unfair. Constitutions, courts and human rights protect minorities.'),
    ch('d3-mm-protect', 'What protects a minority from an unfair majority in a democracy?', 'A constitution, courts and human rights', [
      ['A bigger army', 'An army does not protect rights. Laws and courts do.'],
      ['Fewer elections', 'Fewer elections would weaken democracy, not protect rights.'],
      ['A stronger leader with no limits', 'A leader with no limits is a danger to rights, not a protection.'],
    ], 'The constitution, independent courts, human rights and the rule of law protect minorities.'),
    short('d3-mm-w', 'd3-majority-minority', 'Is democracy always fair? Use the 70% example.', [
      idea('No, a majority can be unfair', 'not always', 'no', 'unfair', 'majority'),
      idea('Minority rights or free speech must be protected', 'minorit', 'rights', 'free speech', 'freedom of speech'),
      idea('Constitution, courts or rule of law protect them', 'constitution', 'court', 'rule of law', 'human rights'),
    ], 'No, not automatically. Majority rule is how democracies decide, but a law that stops a minority from speaking takes away their freedom of speech. A fair democracy also needs a constitution, courts and human rights.', 2),
  ], [
    ['d3-parl-pres', /^d3-pp-/],
    ['d3-direct-rep', /^d3-dr-/],
    ['d3-principles', /^d3-pr-/],
    ['d3-adv-challenge', /^d3-ac-/],
    ['d3-majority-minority', /^d3-mm-/],
  ]),
};
