// The questions for the Spanish speaking test (Criterion C). Built only from the teacher's two texts:
// the test task ("You will speak in Spanish about yourself and your family…", with its vocabulary list)
// and the homework "¡Presenta a una familia!" (five questions and its language support).
import { idea, short, withConcepts } from '../../content/build';
import type { ChoiceItem, Item, PairItem, Topic } from '../../content/types';

/** A choice: the right answer first, then each wrong one with why it is wrong. */
function ch(id: string, prompt: string, correct: string, wrong: [string, string][], explain: string): ChoiceItem {
  return {
    id, type: 'choice', prompt, options: [correct, ...wrong.map(([o]) => o)], answer: 0, explain,
    whyNot: Object.fromEntries(wrong),
  };
}

/** This or That: the right one, the other one, and why the other one is wrong. */
function pr(id: string, prompt: string, right: string, other: string, whyOther: string, explain: string, otherFirst = false): PairItem {
  return {
    id, type: 'pair', prompt, options: otherFirst ? [other, right] : [right, other], answer: otherFirst ? 1 : 0, explain,
    whyNot: { [other]: whyOther },
  };
}

const PERSONALITY = ['simpática', 'simpático', 'amable', 'divertida', 'divertido', 'inteligente', 'tímida', 'tímido',
  'trabajadora', 'trabajador', 'tranquila', 'tranquilo', 'creativa', 'creativo'];
const MEMBERS = ['madre', 'padre', 'hermano', 'hermana', 'abuelo', 'abuela', 'primo', 'prima', 'tío', 'tía'];

const yo: Topic = {
  id: 'YO', title: 'Me presento: nombre y edad', short: 'Me presento',
  items: withConcepts([
    ch('y-llamo', 'How do you say "My name is Adele"?', 'Me llamo Adele.', [
      ['Yo llamo Adele.', '"Llamarse" needs "me" in front: me llamo. "Yo llamo" means "I call".'],
      ['Mi llamo Adele.', '"Mi" means "my", as in mi madre. For your name it is "me": me llamo.'],
    ], 'LLAMARSE: me llamo, te llamas, se llama. "Me llamo Adele" means my name is Adele.'),
    ch('y-como-te-llamas', 'The teacher asks: "¿Cómo te llamas?" What is she asking?', 'What is your name?', [
      ['How old are you?', '"How old are you?" is "¿Cuántos años tienes?". "Te llamas" is about your name.'],
      ['What are you like?', '"What are you like?" is "¿Cómo eres?". "Te llamas" is about your name.'],
    ], '"¿Cómo te llamas?" means what is your name? Answer: "Me llamo …".'),
    ch('y-tengo-anos', 'How do you say "I am 12 years old"?', 'Tengo 12 años.', [
      ['Soy 12 años.', 'In Spanish you HAVE years: tengo 12 años. Age never uses SER.'],
      ['Tiene 12 años.', '"Tiene" is for he or she. For yourself it is "tengo".'],
    ], 'Age goes with TENER: tengo 12 años (I have 12 years).'),
    pr('y-hermano-anos', 'Mi hermano ___ 10 años.', 'tiene', 'es', 'Age uses TENER, not SER: mi hermano tiene 10 años.',
      'Age is always TENER: tiene 10 años.'),
    ch('y-cuantos', 'The teacher asks: "¿Cuántos años tienes?" What is she asking?', 'How old are you?', [
      ['What is your name?', 'That is "¿Cómo te llamas?". "Años" means years, so this is about age.'],
      ['Do you have brothers or sisters?', 'That is "¿Tienes hermanos?". "¿Cuántos años?" means how many years.'],
    ], '"¿Cuántos años tienes?" means how old are you? Answer: "Tengo … años."'),
    short('w-yo', 'yo-nombre', '¿Cómo te llamas? ¿Cuántos años tienes?\n(Introduce yourself: your name and your age.)', [
      idea('Your name: Me llamo …', 'me llamo', 'llamo'),
      idea('Your age with TENER: Tengo … años', 'tengo'),
    ], 'Me llamo Adele. Tengo doce años.'),
  ], [['yo-nombre', /^(y-llamo|y-como-te-llamas|w-yo)$/], ['yo-edad', /^y-/]]),
};

/** Each personality word: Spanish to English, then English to Spanish. */
const adj = (key: string, es: [string, string], en: string, others: [string, string, string][]): Item[] => [
  ch(`a-${key}-en`, `"${es[1]}" means…`, en, others.slice(0, 2).map(([, , e], i) =>
    [e, `"${e}" is "${others[i][1]}" in Spanish. "${es[1]}" means ${en}.`] as [string, string]),
  `${es[0]} (boy), ${es[1]} (girl): ${en}.`),
  ch(`a-${key}-es`, `How do you say "${en}" for a girl?`, es[1], others.slice(0, 2).map(([, f, e]) =>
    [f, `"${f}" means ${e}. ${en[0].toUpperCase()}${en.slice(1)} is "${es[1]}".`] as [string, string]),
  `Mi madre es ${es[1]}: my mother is ${en}.`),
];
const A = {
  simpatico: ['simpático', 'simpática', 'friendly'],
  amable: ['amable', 'amable', 'kind'],
  divertido: ['divertido', 'divertida', 'funny'],
  timido: ['tímido', 'tímida', 'shy'],
  trabajador: ['trabajador', 'trabajadora', 'hard-working'],
  inteligente: ['inteligente', 'inteligente', 'intelligent'],
  tranquilo: ['tranquilo', 'tranquila', 'calm'],
  creativo: ['creativo', 'creativa', 'creative'],
} satisfies Record<string, [string, string, string]>;
const pick = (...keys: (keyof typeof A)[]) => keys.map((k) => A[k]);

const ser: Topic = {
  id: 'SER', title: 'Mi personalidad con SER', short: 'Personalidad',
  items: withConcepts([
    pr('s-soy-simpatica', 'Yo ___ simpática.', 'soy', 'tengo', 'Personality uses SER: soy simpática. TENER is for hair, eyes and age.',
      'Personality words go with SER: soy simpática.'),
    pr('s-which-verb', 'Which verb do you use for personality words (amable, divertido…)?', 'SER', 'TENER',
      'TENER is for things you have: hair, eyes, years. Personality is what you ARE: SER.', 'SER is for personality: es amable, soy divertida.'),
    short('w-como-eres', 'ser-use', '¿Cómo eres?\n(Describe your personality using SER: at least two words.)', [
      idea('Starts with "Soy …"', 'soy'),
      idea('A personality word: simpática, amable, divertida…', ...PERSONALITY),
    ], 'Soy inteligente y amable. También soy simpática y divertida.'),
    ch('s-madre-es', 'Mi madre ___ amable.', 'es', [
      ['soy', '"Soy" is for yourself (yo soy). For your mother it is "es".'],
      ['eres', '"Eres" is for "you" (tú eres). For your mother it is "es".'],
    ], 'SER: yo soy, tú eres, él or ella es. Mi madre es amable.'),
    ch('s-yo-soy', 'Yo ___ divertida.', 'soy', [
      ['es', '"Es" is for he or she. For "yo" it is "soy".'],
      ['somos', '"Somos" is for "we" (nosotros). For "yo" it is "soy".'],
    ], 'Yo soy: soy divertida.'),
    short('w-su-personalidad', 'ser-forms', '¿Cómo es su personalidad?\n(Describe one family member\'s personality: at least two words.)', [
      idea('Uses "es"', 'es'),
      idea('A personality word: simpático, amable, trabajador…', ...PERSONALITY),
    ], 'Mi madre es amable y tranquila. También es muy trabajadora.'),
    ...adj('simpatico', ['simpático', 'simpática'], 'friendly', pick('timido', 'trabajador')),
    ...adj('amable', ['amable', 'amable'], 'kind', pick('divertido', 'tranquilo')),
    ...adj('divertido', ['divertido', 'divertida'], 'funny', pick('tranquilo', 'creativo')),
    ...adj('timido', ['tímido', 'tímida'], 'shy', pick('simpatico', 'inteligente')),
    ...adj('trabajador', ['trabajador', 'trabajadora'], 'hard-working', pick('creativo', 'amable')),
    ...adj('inteligente', ['inteligente', 'inteligente'], 'intelligent', pick('trabajador', 'divertido')),
    ...adj('tranquilo', ['tranquilo', 'tranquila'], 'calm', pick('timido', 'simpatico')),
    ...adj('creativo', ['creativo', 'creativa'], 'creative', pick('inteligente', 'tranquilo')),
  ], [
    ['ser-use', /^(s-soy-simpatica|s-which-verb|w-como-eres)$/],
    ['ser-forms', /^(s-madre-es|s-yo-soy|w-su-personalidad)$/],
    // The eight words in four pairs, so one evening is enough to learn them all.
    ['adj-simpatico-amable', /^a-(simpatico|amable)-/],
    ['adj-divertido-timido', /^a-(divertido|timido)-/],
    ['adj-trabajador-inteligente', /^a-(trabajador|inteligente)-/],
    ['adj-tranquilo-creativo', /^a-(tranquilo|creativo)-/],
  ]),
};

const tener: Topic = {
  id: 'TENER', title: 'Mi físico con TENER (y alto, bajo, guapo con SER)', short: 'Físico',
  items: withConcepts([
    pr('t-padre-pelo', 'Mi padre ___ el pelo corto.', 'tiene', 'es', 'Hair uses TENER: tiene el pelo corto. You HAVE hair.',
      'Hair and eyes go with TENER: tiene el pelo corto.'),
    pr('t-yo-ojos', 'Yo ___ los ojos verdes.', 'tengo', 'soy', 'Eyes use TENER: tengo los ojos verdes. You HAVE eyes.',
      'Tengo los ojos verdes means I have green eyes.', true),
    short('w-fisico', 'tener-use', '¿Cómo eres físicamente?\n(Describe your appearance using TENER: your hair and your eyes.)', [
      idea('Uses TENER: Tengo …', 'tengo'),
      idea('Your hair: el pelo …', 'pelo'),
      idea('Your eyes: los ojos …', 'ojos'),
    ], 'Tengo el pelo largo, liso y castaño. Tengo los ojos marrones.'),
    ch('t-hermana-tiene', 'Mi hermana ___ los ojos azules.', 'tiene', [
      ['tengo', '"Tengo" is for "yo". For your sister it is "tiene".'],
      ['tienes', '"Tienes" is for "tú" (you). For your sister it is "tiene".'],
    ], 'TENER: yo tengo, tú tienes, él or ella tiene.'),
    ch('t-tu-tienes', '¿Tú ___ hermanos?', 'tienes', [
      ['tiene', '"Tiene" is for he or she. For "tú" it is "tienes".'],
      ['tengo', '"Tengo" is for "yo". The question to "tú" is "¿Tienes hermanos?".'],
    ], '¿Tienes hermanos? means do you have brothers or sisters? Tú tienes.'),
    ch('p-corto', '"Tiene el pelo corto" means…', 'She has short hair.', [
      ['She has long hair.', 'Long is "largo". "Corto" means short.'],
      ['She is short.', '"She is short" is "es baja", with SER. "El pelo corto" is short hair.'],
    ], 'Corto means short, largo means long. Tiene el pelo corto.'),
    ch('p-largo', 'How do you say "long hair"?', 'el pelo largo', [
      ['el pelo corto', '"Corto" means short. Long is "largo".'],
      ['el pelo liso', '"Liso" means straight. Long is "largo".'],
    ], 'Largo means long (not large!): tiene el pelo largo.'),
    ch('c-rubio', '"El pelo rubio" is…', 'blond hair', [
      ['brown hair', 'Brown hair is "castaño". "Rubio" means blond.'],
      ['black hair', 'Black hair is "negro". "Rubio" means blond.'],
    ], 'Rubio means blond: tiene el pelo rubio.'),
    ch('c-castano', 'How do you say "brown hair"?', 'el pelo castaño', [
      ['el pelo rubio', '"Rubio" is blond. Brown hair is "castaño".'],
      ['el pelo negro', '"Negro" is black. Brown hair is "castaño".'],
    ], 'Castaño means brown, for hair: tiene el pelo castaño.'),
    pr('c-negro', 'Black hair:', 'el pelo negro', 'el pelo rubio', '"Rubio" means blond. Black is "negro".', 'Negro means black: tiene el pelo negro.', true),
    ch('r-rizado', '"Tiene el pelo rizado" means…', 'She has curly hair.', [
      ['She has straight hair.', 'Straight is "liso". "Rizado" means curly.'],
      ['She has long hair.', 'Long is "largo". "Rizado" means curly.'],
    ], 'Rizado means curly, liso means straight.'),
    pr('r-liso', 'Straight hair:', 'el pelo liso', 'el pelo rizado', '"Rizado" means curly. Straight is "liso".', 'Liso means straight: tiene el pelo liso.'),
    ch('o-azules', '"Tiene los ojos azules" means…', 'He has blue eyes.', [
      ['He has green eyes.', 'Green is "verdes". "Azules" means blue.'],
      ['He has brown eyes.', 'Brown eyes are "marrones". "Azules" means blue.'],
    ], 'Azules means blue: tiene los ojos azules.'),
    ch('o-marrones', 'How do you say "brown eyes"?', 'los ojos marrones', [
      ['los ojos verdes', '"Verdes" means green. Brown is "marrones".'],
      ['los ojos azules', '"Azules" means blue. Brown is "marrones".'],
    ], 'Marrones means brown, for eyes: tengo los ojos marrones.'),
    pr('o-verdes', 'Tengo los ojos ___ (green).', 'verdes', 'verde', '"Ojos" is plural, so the colour is plural too: los ojos verdes.',
      'Ojos is plural: los ojos verdes, azules, marrones.', true),
    pr('f-padre-alto', 'Mi padre ___ alto.', 'es', 'tiene', 'Tall and short use SER: es alto. TENER is for hair and eyes.',
      'Height uses SER: es alto, es baja.'),
    ch('f-baja', '"Es baja" means…', 'She is short.', [
      ['She is tall.', 'Tall is "alta". "Baja" means short.'],
      ['She has short hair.', 'Short hair is "el pelo corto". "Es baja" is about height.'],
    ], 'Baja means short (height). Alta means tall.'),
    ch('f-guapa', '"Guapa" means…', 'good-looking', [
      ['tall', 'Tall is "alta". "Guapa" means good-looking.'],
      ['kind', 'Kind is "amable". "Guapa" means good-looking.'],
    ], 'Guapo or guapa means good-looking: mi madre es guapa.'),
  ], [
    ['tener-use', /^(t-padre-pelo|t-yo-ojos|w-fisico)$/],
    ['tener-forms', /^t-(hermana|tu)-/],
    ['pelo-forma', /^(p|r)-/],
    ['pelo-color', /^c-/],
    ['ojos', /^o-/],
    ['ser-fisico', /^f-/],
  ]),
};

const familia: Topic = {
  id: 'FAM', title: 'Mi familia', short: 'Familia',
  items: withConcepts([
    ch('m-madre', '"Mi madre" is…', 'my mother', [
      ['my father', 'My father is "mi padre". "Madre" is mother.'],
      ['my grandmother', 'Grandmother is "mi abuela". "Madre" is mother.'],
    ], 'Madre means mother, padre means father.'),
    ch('m-padre', 'How do you say "my father"?', 'mi padre', [
      ['mi madre', '"Madre" is mother. Father is "padre".'],
      ['mi abuelo', '"Abuelo" is grandfather. Father is "padre".'],
    ], 'Mi padre means my father.'),
    ch('h-hermana', '"Mi hermana" is…', 'my sister', [
      ['my brother', 'Brother is "hermano", with -o. Hermana, with -a, is sister.'],
      ['my cousin', 'Cousin is "primo" or "prima". "Hermana" is sister.'],
    ], 'Hermano means brother, hermana means sister.'),
    pr('h-hermano', 'My brother:', 'mi hermano', 'mi hermana', '"Hermana" ends in -a: sister. Brother is "hermano".', 'Hermano, with -o, is brother.'),
    ch('a-abuelo', '"Mi abuelo" is…', 'my grandfather', [
      ['my grandmother', 'Grandmother ends in -a: abuela. Abuelo is grandfather.'],
      ['my uncle', 'Uncle is "tío". "Abuelo" is grandfather.'],
    ], 'Abuelo means grandfather, abuela means grandmother.'),
    ch('a-madre-de-madre', 'La madre de mi madre es mi…', 'abuela', [
      ['tía', '"Tía" is aunt: the sister of your mother or father.'],
      ['prima', '"Prima" is a girl cousin: the daughter of your aunt or uncle.'],
    ], 'Your mother\'s mother is your grandmother: mi abuela.'),
    ch('pr-prima', '"Mi prima" is…', 'my cousin (a girl)', [
      ['my cousin (a boy)', 'A boy cousin is "primo", with -o. Prima, with -a, is a girl.'],
      ['my sister', 'Sister is "hermana". "Prima" is a cousin.'],
    ], 'Primo is a boy cousin, prima is a girl cousin.'),
    ch('pr-hijo-tio', 'El hijo de mi tío es mi…', 'primo', [
      ['hermano', '"Hermano" is a son of your own parents. Your uncle\'s son is your cousin.'],
      ['abuelo', '"Abuelo" is grandfather. Your uncle\'s son is your cousin: primo.'],
    ], 'Your uncle\'s son is your cousin: mi primo.'),
    pr('e-esta', 'Introducing your mother: "___ es mi madre."', 'Esta', 'Este', '"Este" is for a boy or man. Your mother is a woman, so "esta".',
      'Esta es for a girl or woman, este es for a boy or man.'),
    pr('e-este', 'Introducing your grandfather: "___ es mi abuelo."', 'Este', 'Esta', '"Esta" is for a girl or woman. Abuelo is a man, so "este".',
      'Este es mi abuelo: this is my grandfather.', true),
    ch('e-se-llama', '"Se llama Laura" means…', 'Her name is Laura.', [
      ['My name is Laura.', '"My name is" is "me llamo". "Se llama" is his or her name.'],
      ['She is Laura\'s mother.', 'That would be "es la madre de Laura". "Se llama" gives a name.'],
    ], 'Se llama means his or her name is.'),
    short('w-presentar', 'fam-presentar', '¿Puedes presentar a un miembro de tu familia? ¿Cómo se llama y quién es?\n(Introduce one family member: their name and who they are.)', [
      idea('Este es / Esta es …', 'este', 'esta'),
      idea('Their name: Se llama …', 'se llama', 'llama'),
      idea('Who they are: mi madre, mi abuelo…', ...MEMBERS),
    ], 'Esta es mi madre. Se llama Laura. Es la madre de mi hermano y mía.', 2),
    ch('hy-hay', 'How do you say "In my family there are four people"?', 'En mi familia hay cuatro personas.', [
      ['En mi familia son cuatro personas.', '"There are" is "hay". Use "hay" to say how many people.'],
      ['En mi familia tiene cuatro personas.', '"Tiene" means has. "There are" is "hay": hay cuatro personas.'],
    ], 'Hay means there are: en mi familia hay cuatro personas.'),
    pr('hy-means', '"Hay" means…', 'there is / there are', 'he has', '"He has" is "tiene". "Hay" means there is or there are.',
      'Hay means there is or there are.'),
    short('w-familia', 'fam-hay', '¿Qué tipo de familia presentas? ¿Qué miembros hay en esta familia?\n(Describe the family and name the family members.)', [
      idea('Hay: En mi familia hay … personas', 'hay'),
      idea('Names the members: mi madre, mi padre, mi hermano…', ...MEMBERS),
    ], 'Mi familia es pequeña. En mi familia hay cuatro personas: mi madre, mi padre, mi hermano y yo.'),
  ], [
    ['fam-padres-hermanos', /^(m|h)-/],
    ['fam-abuelos-primos', /^(a|pr)-/],
    ['fam-presentar', /^(e-|w-presentar)/],
    ['fam-hay', /^(hy-|w-familia)/],
  ]),
};

const desc: Topic = {
  id: 'DESC', title: 'Describir a dos personas: masculino y femenino', short: 'Masc. y fem.',
  items: withConcepts([
    pr('g-madre-alta', 'Mi madre es ___.', 'alta', 'alto', 'Madre is a woman, so the word ends in -a: alta.',
      'For a girl or woman, -o changes to -a: alto becomes alta.'),
    pr('g-padre-simpatico', 'Mi padre es ___.', 'simpático', 'simpática', 'Padre is a man, so the word ends in -o: simpático.',
      'For a boy or man the word ends in -o: simpático.', true),
    ch('g-abuela-divertida', 'Mi abuela es ___ (funny).', 'divertida', [
      ['divertido', '"Divertido" is for a boy or man. Abuela is a woman: divertida.'],
      ['divertidos', '"Divertidos" is for many people. One grandmother: divertida.'],
    ], 'Abuela is a woman, so divertida.'),
    short('w-otro', 'mf-o-a', '¿Puedes presentar a otro miembro de tu familia? ¿Cómo es?\n(Introduce a second family member: appearance and personality.)', [
      idea('Hair or eyes with TENER: tiene el pelo …, los ojos …', 'pelo', 'ojos'),
      idea('Personality with SER: es + a word', ...PERSONALITY),
    ], 'Este es mi padre. Se llama Carlos. Tiene el pelo corto y castaño y los ojos verdes. Es inteligente y divertido.'),
    pr('sm-amable', 'Mi hermana es ___.', 'amable', 'amabla', '"Amable" ends in -e, and -e words stay the same: amable for a boy and a girl.',
      'Words ending in -e do not change: amable, inteligente.'),
    ch('sm-same', 'Which word is the SAME for a boy and a girl?', 'inteligente', [
      ['tímido', '"Tímido" changes: tímido for a boy, tímida for a girl.'],
      ['alto', '"Alto" changes: alto for a boy, alta for a girl.'],
    ], 'Inteligente ends in -e, so it stays the same for everyone.'),
    pr('or-madre', 'Mi madre es ___.', 'trabajadora', 'trabajador', '"Trabajador" is for a man. For a woman add -a: trabajadora.',
      'For a woman, add -a: trabajador becomes trabajadora.', true),
    ch('or-padre', 'Mi padre es ___ (hard-working).', 'trabajador', [
      ['trabajadora', '"Trabajadora", with -a, is for a woman. Padre is a man: trabajador.'],
      ['trabajadoro', 'There is no "trabajadoro". For a man it is just "trabajador".'],
    ], 'For a man it stays trabajador.'),
  ], [['mf-o-a', /^(g-|w-otro)/], ['mf-same', /^sm-/], ['mf-or', /^or-/]]),
};

const parecer: Topic = {
  id: 'PAR', title: 'Me parezco a… (lo que tenemos en común)', short: 'Semejanzas',
  items: withConcepts([
    ch('pa-means', '"Me parezco a mi madre" means…', 'I am like my mother.', [
      ['My mother is called…', 'That is "mi madre se llama…". "Me parezco a" means I am like.'],
      ['I live with my mother.', 'That would be "vivo con mi madre". "Me parezco a" means I am like.'],
    ], 'Me parezco a mi madre means I am like my mother (I look like her or I am similar).'),
    ch('pa-say', 'How do you say "I am like my father"?', 'Me parezco a mi padre.', [
      ['Soy mi padre.', '"Soy mi padre" means "I am my father"! Use "me parezco a".'],
      ['Tengo mi padre.', '"Tengo" means I have. To say you are alike, use "me parezco a".'],
    ], 'Me parezco a mi padre: I am like my father.'),
    short('w-parecer', 'parecer', '¿A quién te pareces en tu familia?\n(Talk about similarities between you and a family member.)', [
      idea('Me parezco a …', 'parezco'),
      idea('What you share: tenemos … / somos …', 'tenemos', 'somos'),
    ], 'Me parezco a mi madre. Mi madre y yo tenemos el pelo castaño. Las dos somos amables.'),
    ch('n-tenemos', 'Mi madre y yo ___ el pelo largo.', 'tenemos', [
      ['tienen', '"Tienen" is for "they". With "y yo" you are in it, so it is "we": tenemos.'],
      ['tengo', '"Tengo" is only "I". "Mi madre y yo" is "we": tenemos.'],
    ], 'Mi madre y yo means we: tenemos.'),
    ch('n-somos', 'Mi padre y yo ___ divertidos.', 'somos', [
      ['son', '"Son" means "they are". You are in it, so it is "we are": somos.'],
      ['soy', '"Soy" is only "I am". Two people together: somos.'],
    ], 'Mi padre y yo means we: somos divertidos.'),
    pr('n-las-dos', 'Mi madre y yo: "___ dos somos amables."', 'Las', 'Los', '"Los dos" is for two boys, or a boy and a girl. Two girls: las dos.',
      'Two girls or women: las dos. With a boy or man: los dos.'),
  ], [['parecer', /^pa-|^w-parecer$/], ['nosotros', /^n-/]]),
};

export const topics: Topic[] = [yo, ser, tener, familia, desc, parecer];
