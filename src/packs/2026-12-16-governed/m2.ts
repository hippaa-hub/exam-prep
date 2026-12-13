// M2: Monarchy lesson "Who inherits power?" - the monarchy detective files (A-D), elective monarchy,
// the monarch's role in a parliamentary monarchy, and the advantages and disadvantages (exit ticket and reflection).
import { idea, short, withConcepts } from '../../content/build';
import type { Topic } from '../../content/types';
import { ch, tt } from './d3';

const AP: [string, string] = ['Absolute monarchy', 'Parliamentary monarchy'];
const ap = 'Absolute: the monarch holds the power. Parliamentary (constitutional): parliament and a prime minister hold the power, and the monarch is a symbol.';
const FA: [string, string] = ['For monarchy', 'Against monarchy'];

export const m2: Topic = {
  id: 'M2',
  title: 'Monarchy: the detective files',
  short: 'Monarchy files',
  items: withConcepts([
    // The detective files
    tt('m2-fl-a', 'File A: A king inherits his position and holds extensive executive power. No elected parliament can limit him.', AP, 'Absolute monarchy', ap,
      'In a parliamentary monarchy an elected parliament limits the monarch. Here nothing limits the king.'),
    tt('m2-fl-b', 'File B: A queen represents the country. Parliament makes laws, citizens vote, and a prime minister leads government.', AP, 'Parliamentary monarchy', ap,
      'An absolute monarch makes the laws. Here parliament makes them and the queen only represents the country.'),
    tt('m2-fl-c', 'File C: An emperor is the symbolic head of state. The constitution does not allow the emperor to govern.', AP, 'Parliamentary monarchy', ap,
      'An absolute monarch governs. This emperor is only a symbol, like in Japan.'),
    tt('m2-fl-sa', 'Saudi Arabia.', AP, 'Absolute monarchy', ap,
      'Saudi Arabia\'s king holds the power. No elected parliament limits him.'),
    tt('m2-fl-uk', 'The United Kingdom under King Charles III.', AP, 'Parliamentary monarchy', ap,
      'King Charles III does not make the laws. Parliament and the prime minister do.'),
    ch('m2-fl-role', 'What is the monarch\'s role in a parliamentary monarchy?', 'A symbol of the country who does not lead the government day to day', [
      ['Makes all the laws', 'In a parliamentary monarchy parliament makes the laws, not the monarch.'],
      ['Chooses the judges and leads the army in war', 'That would be an absolute monarch. Here the monarch has little real power.'],
      ['Wins an election every five years', 'A monarch inherits the throne. Nobody elects them.'],
    ], 'The monarch represents the country, opens parliament and signs laws by tradition. Parliament and the prime minister rule.'),
    ch('m2-fl-title', 'Can a monarch hold a title but very little real power?', 'Yes, in a constitutional monarchy like the UK or Japan', [
      ['No, a monarch always has all the power', 'Only an absolute monarch has all the power. A constitutional one has very little.'],
      ['Only if the monarch loses an election', 'Monarchs are not elected, so they cannot lose an election.'],
      ['Only in a dictatorship', 'A dictatorship has no title of king or queen in this sense. The answer is a constitutional monarchy.'],
    ], 'In a constitutional monarchy the constitution gives the real power to an elected government.'),
    short('m2-fl-w', 'm2-files', 'Explain one difference between an absolute and a constitutional monarchy.', [
      idea('Absolute: the monarch holds all the power', 'all the power', 'all power', 'monarch decides', 'makes the laws', 'no limit', 'not limited'),
      idea('Constitutional: a constitution limits the monarch', 'constitution', 'limit'),
      idea('An elected parliament or prime minister rules', 'parliament', 'prime minister', 'elected', 'government'),
    ], 'In an absolute monarchy, like Saudi Arabia, the monarch holds all the power and nothing limits them. In a constitutional monarchy, like the UK, a constitution limits the monarch and an elected parliament and prime minister make the real decisions.', 2),

    // Elective monarchy (file D)
    ch('m2-el-d', 'File D: A monarch is selected by a council of hereditary rulers for a fixed period of time. What kind of monarchy is this?',
      'Elective monarchy', [
        ['Absolute monarchy', 'An absolute monarch usually inherits the throne for life. This one is chosen for a fixed time.'],
        ['Direct democracy', 'In a direct democracy all citizens vote on decisions. Here a council chooses a monarch.'],
        ['Presidential democracy', 'A president is elected by the citizens. Here a council of rulers chooses a monarch.'],
      ], 'An elective monarchy: the monarch is chosen, not born to the role. Malaysia is an example.'),
    ch('m2-el-my', 'Which country is an example of an elective monarchy?', 'Malaysia', [
      ['Saudi Arabia', 'Saudi Arabia is an absolute monarchy. The throne is inherited.'],
      ['United Kingdom', 'The UK\'s monarch inherits the throne. It is a constitutional monarchy.'],
      ['Japan', 'Japan\'s emperor inherits the throne. It is a constitutional monarchy.'],
    ], 'In Malaysia a council of hereditary rulers chooses the king for a fixed period.'),
    tt('m2-el-how', 'In an elective monarchy, how does the monarch get the throne?', ['Chosen by a council', 'Born the oldest child'], 'Chosen by a council',
      'In an elective monarchy the monarch is chosen, not born to the role.',
      'Being born the heir is hereditary succession. An elective monarch is chosen.'),

    // For and against (exit ticket 5, reflection 1 and 4)
    tt('m2-fa-1', 'Stability: the monarch stays while governments change.', FA, 'For monarchy',
      'Stability is an argument for monarchy.', 'Stability is a reason people support monarchy, not a criticism.'),
    tt('m2-fa-2', 'Power comes from birth, not from the people\'s choice.', FA, 'Against monarchy',
      'Power by birth is an argument against monarchy.', 'Nobody chose the monarch. That is a criticism, not a reason for.'),
    tt('m2-fa-3', 'Tradition, national unity and tourism.', FA, 'For monarchy',
      'Tradition, unity and tourism are arguments for monarchy.', 'These are reasons some countries keep their monarchy.'),
    tt('m2-fa-4', 'Citizens cannot vote a bad monarch out.', FA, 'Against monarchy',
      'Not being able to remove the ruler is an argument against monarchy.', 'Not being able to remove a ruler is a problem, not a strength.'),
    ch('m2-fa-why', 'Why do some countries still have monarchies today?', 'Tradition, national identity, stability and tourism', [
      ['Because citizens elect the monarch every year', 'Most monarchs are not elected. They inherit the throne.'],
      ['Because monarchs always hold all the power', 'In most monarchies today the monarch has little real power.'],
      ['Because it is the law in every country', 'Many countries have no monarch at all.'],
    ], 'Tradition, identity, stability and tourism. In constitutional monarchies the monarch has little power, so many see no reason to remove them.'),
    ch('m2-fa-best', 'Which type of monarchy shares power most effectively?', 'A constitutional (parliamentary) monarchy', [
      ['An absolute monarchy', 'An absolute monarchy puts all the power in one person\'s hands.'],
      ['A monarchy with no parliament', 'With no parliament, nobody shares or checks the monarch\'s power.'],
      ['A monarchy where the army chooses the king', 'That would concentrate power in the army, not share it.'],
    ], 'In a constitutional monarchy elected people make laws, courts check them, and citizens can replace the government.'),
    short('m2-fa-w', 'm2-for-against', 'Is hereditary leadership fair? Give both sides.', [
      idea('For: stability, unity, tradition or heirs are trained', 'stab', 'unity', 'unite', 'tradition', 'train'),
      idea('Against: power by birth, not choice or ability', 'birth', 'born', 'not chosen', 'choice', 'ability'),
      idea('Against: citizens cannot remove the ruler', 'remove', 'vote out', 'cannot change', 'replace'),
    ], 'On one hand, heirs train for many years and a monarch can give stability and unity. On the other hand, power comes from birth, not the people\'s choice, and citizens cannot remove a bad ruler. Overall it is fairest when a constitution limits the monarch.', 2),
  ], [
    ['m2-files', /^m2-fl-/],
    ['m2-elective', /^m2-el-/],
    ['m2-for-against', /^m2-fa-/],
  ]),
};
