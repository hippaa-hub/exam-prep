// X5: Dictatorship lesson 05 "Who controls the power?" - the definition and its keywords, authoritarian and
// totalitarian, the four routes into power, how power is kept, the four forms, the case studies (Germany,
// Stalin's Soviet Union, Chile, North Korea), the detective countries A-D, and why accountability and rights matter.
import { idea, match, order, short, withConcepts } from '../../content/build';
import type { Topic } from '../../content/types';
import { ch, tt } from './d3';

const AT: [string, string] = ['Authoritarian', 'Totalitarian'];
const at = 'Authoritarian: power is concentrated and freedoms are restricted. Totalitarian: the state also tries to control culture, education and private life.';

export const x5: Topic = {
  id: 'X5',
  title: 'Dictatorship: forms, cases and control',
  short: 'Dictatorship cases',
  items: withConcepts([
    // Definition, keywords, authoritarian vs totalitarian
    ch('x5-df-def', 'Which is the lesson\'s definition of dictatorship?',
      'Power is concentrated in one leader or a small group, with little or no accountability or competition', [
        ['Power belongs to the people, who vote in free elections', 'That is democracy. In a dictatorship citizens cannot easily remove the leader.'],
        ['A king inherits the throne and a parliament makes the laws', 'That is a constitutional monarchy, not a dictatorship.'],
        ['Citizens vote directly on every decision', 'That is direct democracy.'],
      ], 'Dictatorship: power concentrated in one leader or a small group, with little or no accountability or competition.'),
    ch('x5-df-unacc', 'In the lesson, what does the keyword "unaccountable" mean?', 'Citizens cannot easily challenge or remove the leader', [
      ['The leader cannot count', '"Unaccountable" is about answering to the people, not about counting.'],
      ['Power is shared by many groups', 'Shared power is the opposite. That keyword is "concentrated".'],
      ['The leader is elected every year', 'An elected leader can be voted out, so they are accountable.'],
    ], 'Concentrated: power sits with one person or a small circle. Unaccountable: citizens cannot easily challenge or remove the leader.'),
    tt('x5-df-at1', 'The state tries to control political life, information, culture and even private behaviour.', AT, 'Totalitarian', at,
      'Authoritarian rule restricts freedoms but does not try to control everything, like private life.'),
    tt('x5-df-at2', 'Power is concentrated, and political freedoms and competition are restricted.', AT, 'Authoritarian', at,
      'Totalitarian goes further: it also tries to control culture, education and private life.'),
    tt('x5-df-at3', 'Nazi Germany and Stalin\'s Soviet Union.', AT, 'Totalitarian', at,
      'Historians call these totalitarian: ideology, propaganda and surveillance reached into daily life.'),
    short('x5-df-w', 'x5-definition', 'Define dictatorship in your own words.', [
      idea('One leader or a small group holds the power', 'one leader', 'one person', 'small group', 'concentrated'),
      idea('Citizens cannot easily challenge or remove them', 'cannot', 'remove', 'challenge', 'accountab', 'vote out'),
      idea('Often kept by force or control', 'force', 'fear', 'control', 'army'),
    ], 'A dictatorship is a system where one leader or a small group holds all the power, often taken and kept by force, and citizens cannot easily challenge or remove them.', 2),

    // Four routes into power
    match('x5-gn-match', 'Match each route into power to what happens.', [
      ['Military coup', 'The armed forces remove the government and take control'],
      ['Political crisis', 'A leader uses an emergency to gain extra power and keeps it'],
      ['Slow backsliding', 'An elected leader weakens institutions step by step'],
      ['Revolution or conflict', 'A movement takes control after war or revolution'],
    ], 'The four routes: military coup, political crisis, slow backsliding, revolution or conflict.'),
    ch('x5-gn-coup', 'What is a coup d\'état?', 'A sudden, often illegal takeover of government, usually by the military', [
      ['A peaceful election', 'An election is a legal way to choose leaders. A coup takes power by force.'],
      ['A new constitution', 'A constitution is a set of rules. A coup is a takeover.'],
      ['A royal wedding', 'A coup has nothing to do with monarchy. It is a takeover of power.'],
    ], 'Coup d\'état: a sudden, often illegal takeover of government power, usually by military or political forces.'),
    ch('x5-gn-back', 'An elected leader weakens the courts, limits opposition and reduces accountability, step by step over years. Which route is this?',
      'Slow backsliding', [
        ['Military coup', 'A coup is sudden, often in hours or days. This happens slowly over years.'],
        ['Revolution', 'A revolution comes after war or deep conflict. Here an elected leader acts step by step.'],
        ['Direct democracy', 'Direct democracy gives power to citizens. This takes power away from them.'],
      ], 'Slow backsliding: an elected leader weakens institutions and accountability step by step.'),
    short('x5-gn-w', 'x5-gaining', 'Explain one way dictators gain political power.', [
      idea('Names a route: coup, crisis, backsliding or revolution', 'coup', 'crisis', 'emergency', 'backsliding', 'step by step', 'revolution', 'war'),
      idea('Explains what happens', 'army', 'military', 'remove', 'weaken', 'take control', 'takes control', 'power'),
      idea('Gives an example', 'chile', 'pinochet', 'hitler', 'germany', 'myanmar', 'enabling'),
    ], 'A military coup: the army suddenly removes the government and takes control. For example, in Chile in 1973 the military overthrew the elected president and General Pinochet took power.', 2),

    // Keeping power
    ch('x5-kp-prop', 'What is propaganda?', 'Messages designed to influence opinions, often showing only one side', [
      ['Blocking information from being published', 'That is censorship, not propaganda.'],
      ['A free newspaper that criticises leaders', 'A free press can criticise. Propaganda only praises one side.'],
      ['A vote on one question', 'That is a referendum.'],
    ], 'Propaganda: messages designed to influence opinions, often showing only one side.'),
    ch('x5-kp-cens', 'What is censorship?', 'Blocking information from being published, shared or accessed', [
      ['Messages that make the leader look good', 'That is propaganda. Censorship blocks information.'],
      ['Counting votes in an election', 'Counting votes is part of elections, not censorship.'],
      ['Watching people\'s activities', 'That is surveillance. Censorship blocks information.'],
    ], 'Censorship: blocking information from being published, shared or accessed.'),
    ch('x5-kp-surv', 'What is surveillance?', 'Monitoring people\'s activities, communications or behaviour', [
      ['Blocking a newspaper story', 'That is censorship.'],
      ['A sudden takeover by the army', 'That is a coup.'],
      ['Choosing leaders in an election', 'That is how a democracy chooses leaders.'],
    ], 'Surveillance: monitoring people\'s activities, communications or behaviour.'),
    ch('x5-kp-way', 'Which is a way a dictator keeps power?', 'Weakening independent courts and restricting opposition parties', [
      ['Holding free and fair elections', 'Free elections would let citizens remove the dictator.'],
      ['Protecting a free press', 'A free press could expose the dictator, so dictatorships control the media.'],
      ['Letting people protest peacefully', 'Dictatorships often limit peaceful protest.'],
    ], 'Methods: control institutions, weaken courts, restrict opposition, security forces, control media, propaganda, limit protest, fear.'),
    short('x5-kp-w', 'x5-keeping', 'Explain one method used to maintain control.', [
      idea('Names a method', 'media', 'censor', 'propaganda', 'opposition', 'security', 'police', 'surveillance', 'court', 'fear', 'protest'),
      idea('Explains its effect on citizens', 'cannot', 'only hear', 'afraid', 'fear', 'do not know', 'hard', 'stop'),
    ], 'Controlling the media: the government censors news and uses propaganda, so citizens only hear the leader\'s side. People do not know what is really happening, so it is hard to organise against the government.'),

    // The four forms
    match('x5-fm-match', 'Match each form of dictatorship to its description.', [
      ['Personalist dictatorship', 'Power is built around one dominant leader'],
      ['Military dictatorship', 'Military leaders or a military council control the government'],
      ['One-party system', 'One party dominates and opposition is restricted'],
      ['Totalitarian regime', 'The state seeks control over political and social life'],
    ], 'Four forms: personalist, military, one-party, totalitarian. They can overlap.'),
    ch('x5-fm-chile', 'Chile under Pinochet (1973–1990) is an example of which form?', 'Military dictatorship', [
      ['One-party system', 'In Chile the military took power in a coup. The best example of one-party rule is China or North Korea.'],
      ['Constitutional monarchy', 'Chile had no monarch. Its military ruled.'],
      ['Direct democracy', 'Chile\'s dictatorship ended democracy until 1990.'],
    ], 'Chile: the military overthrew the government in 1973. Pinochet\'s military junta ruled until 1990.'),
    ch('x5-fm-one', 'China and North Korea are examples of which form?', 'One-party system', [
      ['Military dictatorship', 'In these countries one party, not the army, dominates the government.'],
      ['Elective monarchy', 'These countries have no monarch chosen by a council.'],
      ['Presidential democracy', 'There are no free, competitive elections, so they are not democracies.'],
    ], 'One-party system: one party dominates and opposition is restricted. China and North Korea are examples.'),
    tt('x5-fm-overlap', 'Can a country have a dominant leader, a military and a ruling party at the same time?', ['Yes, the forms can overlap', 'No, each country has only one form'],
      'Yes, the forms can overlap', 'The lesson says the categories overlap.', 'The lesson says a country can have all three at once.'),

    // The case studies
    order('x5-cs-germany', 'Put the steps of Germany becoming a dictatorship in order.', [
      'World War I ends and the Weimar Republic begins',
      'The Great Depression: unemployment soars',
      'Hitler is appointed Chancellor through political deals',
      'The Enabling Act lets his government make laws without parliament',
      'Other parties are banned',
    ], 'Germany 1918–1933: Weimar Republic, Depression, Hitler appointed (January 1933), the Enabling Act, parties banned.'),
    ch('x5-cs-hitler', 'How did Hitler become Chancellor in January 1933?', 'He was appointed through political deals, not by winning a majority', [
      ['He won a big majority in an election', 'The lesson says he did not win a majority. He was appointed through deals.'],
      ['He inherited the throne', 'Germany had no throne then. Hitler was appointed.'],
      ['The army took power in a coup', 'Hitler came to power by appointment and then the Enabling Act, not a coup.'],
    ], 'Hitler was appointed through political deals. Then the Enabling Act let him make laws without parliament.'),
    ch('x5-cs-chile', 'How did Chile return to democracy in 1990?', 'After a political transition and a national vote, through negotiation and civic pressure', [
      ['A foreign army invaded', 'The lesson says it ended through negotiation and civic pressure, not invasion.'],
      ['The dictator\'s son took over', 'Chile returned to democratic government in 1990.'],
      ['Nothing changed in 1990', 'In 1990 Chile went back to democratic government.'],
    ], 'Chile: coup 1973, Pinochet until 1990, then a national vote and a return to democracy.'),
    ch('x5-cs-stalin', 'How does the lesson classify Stalin\'s Soviet Union?', 'A one-party system that developed totalitarian features', [
      ['A constitutional monarchy', 'The Soviet Union had no monarch. One party ruled.'],
      ['A parliamentary democracy', 'Rivals were purged and there were no free elections.'],
      ['A military dictatorship after a coup', 'Stalin rose inside the Communist Party, not through an army coup.'],
    ], 'Under Stalin, ideology, propaganda and terror reached into culture and private life.'),
    short('x5-cs-w', 'x5-cases', 'Give one historical example of a dictatorship and say how it gained power.', [
      idea('Names an example', 'hitler', 'germany', 'nazi', 'stalin', 'soviet', 'chile', 'pinochet', 'north korea'),
      idea('Says how power was gained or kept', 'coup', 'appointed', 'enabling', 'deals', 'military', 'party', 'purge', 'banned'),
    ], 'Chile under General Pinochet, 1973–1990: the military overthrew the elected president in a coup. Another example: Nazi Germany, where Hitler was appointed and the Enabling Act let him rule without parliament.'),

    // Detective countries A-D
    ch('x5-dt-a', 'Country A: One leader controls the government. Opposition parties are banned. Newspapers cannot criticise the government.', 'Dictatorship', [
      ['Representative democracy', 'In a democracy parties compete and newspapers can criticise.'],
      ['Constitutional monarchy', 'There is no monarch here, and no free parliament.'],
      ['Direct democracy', 'Citizens decide nothing here. One leader controls everything.'],
    ], 'One leader, no opposition, censored newspapers: a dictatorship.'),
    ch('x5-dt-b', 'Country B: Military officers take control after removing the leadership. Civilian institutions are suspended.', 'Military dictatorship', [
      ['One-party system', 'Here the army, not a party, took control.'],
      ['Parliamentary democracy', 'Parliament is suspended, so this is not a democracy.'],
      ['Absolute monarchy', 'No king inherited power. Officers took it by force.'],
    ], 'Officers taking power by removing the leaders: a coup and a military dictatorship.'),
    ch('x5-dt-c', 'Country C: Citizens elect representatives in competitive elections. Parties compete, journalists criticise leaders, courts are independent.', 'Democracy', [
      ['Dictatorship', 'Free elections, a free press and independent courts are signs of democracy.'],
      ['One-party system', 'Here many parties compete.'],
      ['Absolute monarchy', 'Citizens elect their leaders here. No monarch holds the power.'],
    ], 'Competitive elections, free press, independent courts: a representative democracy.'),
    ch('x5-dt-d', 'Country D: One party dominates the government. Other parties have no meaningful chance to replace it.', 'One-party system', [
      ['Military dictatorship', 'Here a party, not the army, holds power.'],
      ['Representative democracy', 'In a democracy other parties have a real chance to win.'],
      ['Constitutional monarchy', 'There is no monarch here.'],
    ], 'One party dominating with no real competition: a one-party system.'),

    // Why accountability, rights and institutions matter (exit ticket 7, reflection)
    ch('x5-wm-danger', 'Why is it dangerous when one person controls too much power?', 'Nobody can check or stop their harmful decisions', [
      ['Decisions become too slow', 'One person can decide fast. The danger is that nobody can stop bad decisions.'],
      ['Too many people take part', 'With one person in control, few people take part.'],
      ['Elections happen too often', 'One-person rule usually means no free elections at all.'],
    ], 'Without checks, harmful or corrupt decisions cannot be corrected peacefully.'),
    ch('x5-wm-inst', 'How can independent institutions protect citizens?', 'Courts stop illegal actions, journalists expose abuse, parliament limits leaders', [
      ['They help the leader stay forever', 'Independent institutions limit leaders. They do not keep them in power.'],
      ['They stop citizens from voting', 'They protect citizens and their rights, including voting.'],
      ['They make the army stronger than the courts', 'Independent institutions check power, including the army.'],
    ], 'Courts, a free press and parliament check the government: checks and balances.'),
    ch('x5-wm-free', 'Why is freedom of expression important?', 'People can share ideas, criticise the government and learn the truth', [
      ['It lets the leader avoid questions', 'Free expression means leaders face questions.'],
      ['It makes censorship easier', 'Free expression is the opposite of censorship.'],
      ['It means only the government may speak', 'Free expression is for everyone, not only the government.'],
    ], 'Free expression helps citizens make good choices and holds leaders accountable.'),
    short('x5-wm-w', 'x5-why-matter', 'Explain why accountability and human rights are important.', [
      idea('Accountability: leaders explain decisions and can be removed', 'accountab', 'explain', 'removed', 'remove', 'voted out'),
      idea('Stops abuse of power', 'abuse', 'corrupt', 'harm', 'cannot do whatever'),
      idea('Human rights protect everyone, including people who disagree', 'human rights', 'protect', 'disagree', 'everyone'),
    ], 'Accountability means leaders must explain their decisions and can be removed, so they cannot abuse power. Human rights protect every person, including people who disagree with the government.', 2),
  ], [
    ['x5-definition', /^x5-df-/],
    ['x5-gaining', /^x5-gn-/],
    ['x5-keeping', /^x5-kp-/],
    ['x5-forms', /^x5-fm-/],
    ['x5-cases', /^x5-cs-/],
    ['x5-detective', /^x5-dt-/],
    ['x5-why-matter', /^x5-wm-/],
  ]),
};
