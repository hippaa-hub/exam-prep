// Exam pack: Spanish (Phase 1), formative speaking test, Criterion C. Monday 14 December 2026 at 1:40 PM
// (the task says Friday 11 December; Jenia, 11 Dec: it moved to Monday).
// Jenia (13 Dec): "read again teacher notes and build exact app for this test prep", "like other exam prep apps".
// A one-evening pack, asked for the day before the test, like the monarchy and democracy pack.
// Sources, and nothing else: the test task text (what to practise, and its vocabulary and grammar list) and the
// homework "¡Presenta a una familia!" (its five questions and its language support).
// The teacher lists only SER and TENER, so there is no LLEVAR here.
// It is shown only in the Spanish app (exam-prepSPA, --mode spanish), never in the main Exam Prep app.
import type { Pack } from '../../content/types';
import { topics } from './items';
import { examples, simple } from './why';

export const pack: Pack = {
  id: '2026-12-14-habla',
  subject: 'Spanish',
  title: '¡Habla de tu familia! The speaking test',
  date: '2026-12-14',
  time: '13:40',
  language: 'es-ES',
  criteria: ['C: speaking'],
  // One evening: longer rounds, so a steady learner can fill the ring before the test (like the algebra pack).
  sizes: { round: 20, lastDay: 25 },
  topics,
  simple,
  examples,
  plan: [
    {
      day: -1, label: 'Everything for the speaking test: you, SER, TENER, your family, -o / -a, and "me parezco a"',
      topics: ['YO', 'SER', 'TENER', 'FAM', 'DESC', 'PAR'],
    },
  ],
  // Exam morning, after the warm-up: the teacher's questions to answer out loud, with an answer to compare.
  review: {
    title: 'The teacher\'s questions, out loud',
    intro: 'The questions from the test task and the homework. Say your answer out loud in full sentences, then open the card and compare. Use your own family\'s names. Then mark it: I knew it, or Not yet.',
    items: [
      { q: '¿Cómo te llamas? ¿Cuántos años tienes?', a: 'Me llamo Adele. Tengo doce años.' },
      { q: '¿Cómo eres? (SER)', a: 'Soy inteligente y amable. También soy simpática y divertida.' },
      { q: '¿Cómo eres físicamente? (TENER)', a: 'Tengo el pelo … y … . Tengo los ojos … .\nExample: Tengo el pelo largo y castaño. Tengo los ojos marrones.' },
      { q: '¿Qué tipo de familia presentas? ¿Qué miembros hay en esta familia?', a: 'Mi familia es pequeña / grande. En mi familia hay … personas: mi madre, mi padre, … y yo.' },
      { q: '¿Puedes presentar a un miembro de tu familia? ¿Cómo se llama y quién es?', a: 'Esta es mi madre. Se llama … .\nEste es mi padre. Se llama … .' },
      { q: '¿Cómo es físicamente esta persona?', a: 'Tiene el pelo … (largo / corto, rubio / castaño / negro, rizado / liso). Tiene los ojos … (marrones / verdes / azules). Es alto / alta.' },
      { q: '¿Cómo es su personalidad?', a: 'Es … y … .\nExample: Es amable y tranquila. Es muy trabajadora.' },
      { q: '¿Puedes presentar a otro miembro de tu familia? ¿Cómo es?', a: 'Este es mi … . Se llama … . Tiene el pelo … y los ojos … . Es … y … .' },
      { q: '¿A quién te pareces en tu familia?', a: 'Me parezco a mi … . Mi … y yo tenemos el pelo … / los ojos … . Las dos (los dos) somos … .' },
    ],
  },
  examTips: [
    {
      title: 'The speaking test (Criterion C)',
      points: [
        'You will speak in Spanish about yourself and your family and answer questions asked by the teacher.',
        'Introduce yourself (name and age).',
        'Describe your personality using SER.',
        'Describe your physical appearance using TENER.',
        'Talk about your family and name family members.',
        'Describe at least two family members (personality and physical appearance).',
        'Talk about similarities between yourself and a family member.',
      ],
    },
    {
      title: 'Remember',
      points: [
        'Practise speaking in complete sentences: "Mi madre es amable", not just "amable".',
        'Pay attention to masculine and feminine: simpático / simpática, alto / alta.',
        'SER for personality and height (es amable, es alta). TENER for age, hair and eyes (tiene el pelo largo).',
        'Try to answer in Spanish rather than using single words.',
        'Do not simply memorise a text: understand it, so you can answer the teacher\'s questions.',
      ],
    },
  ],
  examMorning: {
    title: 'Before you go: the last things to remember',
    points: [
      'Me llamo… Tengo … años.',
      'SER: soy / es + personality (amable, simpática, divertida). Also es alta, es bajo, es guapa.',
      'TENER: tengo / tiene el pelo … y los ojos … .',
      'Esta es mi madre. Este es mi padre. Se llama … .',
      'Girl or woman: -o becomes -a (alta, simpática). -e stays (amable, inteligente).',
      'Me parezco a mi … . Tenemos … / Somos … .',
      'Full sentences, in Spanish. ¡Buena suerte! 🍀',
    ],
  },
};
