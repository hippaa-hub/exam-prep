// What the revision guide "Summatives (A, C)" says, shared by the two summative packs (Tue 15 and Fri 18 December).
// The guide covers both tests together and does not say which test is on which day.
import type { Pack } from '../../content/types';

export const examTips: NonNullable<Pack['examTips']> = [
  {
    title: 'Criterion A – Listening',
    points: [
      'You will listen to Spanish descriptions and conversations: family members, physical appearance, personality and personal details.',
      'Listen for names and ages, family members and who is related to whom, hair, eyes and height, personality, and forms of SER and TENER.',
      'Listen to the complete sentence, not just one word.',
      'Pay attention to names, numbers, ages and descriptions.',
      'Read the questions before listening, when possible, and decide what information you need.',
      'During the second listening, check your answers and listen again for details you missed.',
    ],
  },
  {
    title: 'Criterion C – Speaking',
    points: [
      'Introduce and describe people, talk about family relationships and answer the teacher\'s questions.',
      'You do not have to describe your real family: you may use an imaginary family or fictional characters.',
      'Include: the person\'s name and age, the type of family, the family members, and a description of two people (appearance and personality).',
      'Sentence starters: Hola, se llama… · Tiene … años. · Tiene una familia… · En su familia hay… · Su madre se llama… · Es… · Tiene el pelo… · Tiene los ojos… · También tiene… · Los dos tienen…',
      'Do not only memorise a text: practise describing different people, so you can answer questions on your own.',
    ],
  },
  {
    title: 'Final revision checklist',
    points: [
      'I can name family members in Spanish.',
      'I can understand family relationships.',
      'I can describe physical appearance and personality.',
      'I know the difference between SER and TENER, and their present-tense forms.',
      'I can use masculine and feminine adjectives correctly.',
      'I can use personal pronouns such as él and ella.',
      'I can understand short spoken descriptions of people: names, ages, family members and descriptions.',
      'I can introduce a person and describe two family members.',
      'I can answer simple questions in Spanish using complete sentences.',
    ],
  },
];

/** On exam morning: the guide's Part 3 speaking questions, with answers from the guide's own Text 1 and Text 2. */
export const review: NonNullable<Pack['review']> = {
  title: 'The guide\'s speaking questions, out loud',
  intro: 'Part 3 of the revision guide. Say your answer out loud in full sentences, then open the card. The answers use Marta and Carlos from the listening texts; you can use any family. Then mark it: I knew it, or Not yet.',
  items: [
    { q: '¿Cómo te llamas? ¿Cuántos años tienes?', a: 'Me llamo … . Tengo … años.' },
    { q: '¿Cómo eres? ¿Cómo eres físicamente?', a: 'Soy simpática y divertida. Tengo el pelo … y los ojos … .' },
    { q: '¿De qué color tienes los ojos? ¿Cómo tienes el pelo?', a: 'Tengo los ojos marrones. Tengo el pelo largo y castaño.' },
    { q: '¿Qué tipo de familia presentas: grande o pequeña? ¿Qué miembros hay en esta familia?', a: 'Marta tiene una familia pequeña. En su familia hay tres personas: su madre, su hermano y ella.' },
    { q: '¿Cuántos hermanos tiene la persona?', a: 'Carlos tiene dos hermanas y un hermano.' },
    { q: '¿Puedes presentar a un miembro de la familia? ¿Cómo se llama?', a: 'Su madre se llama Ana.' },
    { q: '¿Cómo es físicamente? ¿Cómo es su personalidad?', a: 'Ana tiene el pelo largo y castaño y los ojos verdes. Es muy amable y trabajadora.' },
    { q: '¿Puedes presentar a otro miembro de la familia?', a: 'Su hermano se llama Pablo. Tiene diez años. Tiene el pelo corto y negro. Es divertido y un poco tímido.' },
    { q: '¿Quién tiene el pelo largo? ¿Quién tiene los ojos azules?', a: 'Ana tiene el pelo largo. Laura tiene los ojos azules.' },
    { q: '¿Quién es más simpático/a?', a: 'Laura es más simpática.' },
    { q: '¿Qué características físicas tienen en común dos personas?', a: 'Pablo y el padre de Carlos tienen el pelo corto y negro. Los dos tienen el pelo corto y negro.' },
  ],
};

export const examMorning: NonNullable<Pack['examMorning']> = {
  title: 'Before you go: the last things to remember',
  points: [
    'Listening: read the questions first, listen to the whole sentence, check on the second listening.',
    'SER (soy, eres, es, somos, sois, son) for personality. TENER (tengo, tienes, tiene, tenemos, tenéis, tienen) for age, hair and eyes.',
    'Girl: -o becomes -a (alta, rubia, simpática). Amable, inteligente, feliz, responsable stay the same.',
    'Él = he, ella = she: Se llama Laura. Ella es simpática.',
    'Speaking: name and age, type of family, members, then two people: tiene el pelo…, tiene los ojos…, es… . Full sentences!',
    '¡Buena suerte! 🍀',
  ],
};
