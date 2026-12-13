// Unit 2 summatives (Criterion A – Listening, Criterion C – Speaking). Built only from the teacher's revision
// guide "Summatives (A, C)": its word lists, its useful expressions and examples, the two listening texts
// (Marta, Carlos) with their questions, and the speaking questions and sentence starters of Part 3.
import { idea, short, withConcepts } from '../../content/build';
import type { ChoiceItem, PairItem, Topic } from '../../content/types';

function ch(id: string, prompt: string, correct: string, wrong: [string, string][], explain: string, listen?: string): ChoiceItem {
  return {
    id, type: 'choice', prompt, options: [correct, ...wrong.map(([o]) => o)], answer: 0, explain,
    whyNot: Object.fromEntries(wrong), ...(listen ? { listen } : {}),
  };
}
function pr(id: string, prompt: string, right: string, other: string, whyOther: string, explain: string, otherFirst = false, listen?: string): PairItem {
  return {
    id, type: 'pair', prompt, options: otherFirst ? [other, right] : [right, other], answer: otherFirst ? 1 : 0, explain,
    whyNot: { [other]: whyOther }, ...(listen ? { listen } : {}),
  };
}

/** The guide's Text 1 and Text 2, word for word. */
export const TEXT1 = 'Hola, me llamo Marta y tengo doce años. Tengo una familia pequeña. Vivo con mi madre y mi hermano. Mi madre se llama Ana. Tiene el pelo largo y castaño y los ojos verdes. Es muy amable y trabajadora. Mi hermano se llama Pablo. Tiene diez años. Es divertido y un poco tímido. Tiene el pelo corto y negro.';
export const TEXT2 = 'Carlos tiene trece años. Su familia es grande. Tiene dos hermanas y un hermano. Su hermana mayor se llama Laura. Tiene quince años, el pelo largo y rubio y los ojos azules. Es inteligente y simpática. Su hermano pequeño tiene ocho años. Es muy creativo y divertido. Su padre es alto y tiene el pelo corto y negro.';

const PERSONALITY = ['simpática', 'simpático', 'amable', 'divertida', 'divertido', 'inteligente', 'tímida', 'tímido',
  'trabajadora', 'trabajador', 'tranquila', 'tranquilo', 'creativa', 'creativo', 'habladora', 'hablador',
  'perezosa', 'perezoso', 'responsable', 'feliz'];

const text1: Topic = {
  id: 'TXT1', title: 'Listening: Text 1 (Marta)', short: 'Text 1',
  items: withConcepts([
    ch('x1-chica', '¿Cómo se llama la chica?', 'Marta', [
      ['Ana', 'Ana is her mother: "Mi madre se llama Ana".'],
      ['Laura', 'Laura is not in this text. The girl says "me llamo Marta".'],
    ], 'She says "me llamo Marta": her name is Marta.', TEXT1),
    ch('x1-anos', '¿Cuántos años tiene la chica?', 'doce (12)', [
      ['diez (10)', 'Diez is her brother Pablo\'s age: "Tiene diez años".'],
      ['trece (13)', 'Trece is 13. Marta says "tengo doce años": 12.'],
    ], 'Marta says "tengo doce años": she is twelve.', TEXT1),
    pr('x1-familia', '¿Su familia es grande o pequeña?', 'pequeña', 'grande', 'Marta says "tengo una familia pequeña": small, not big.',
      'Pequeña means small: she lives with her mother and her brother.', true, TEXT1),
    ch('x1-madre', '¿Cómo se llama su madre?', 'Ana', [
      ['Marta', 'Marta is the girl who is speaking.'],
      ['Pablo', 'Pablo is her brother: "Mi hermano se llama Pablo".'],
    ], '"Mi madre se llama Ana": her mother is Ana.', TEXT1),
    ch('x1-madre-fisico', '¿Cómo es físicamente su madre?', 'Tiene el pelo largo y castaño y los ojos verdes.', [
      ['Tiene el pelo corto y negro.', 'Short black hair is her brother Pablo, at the end of the text.'],
      ['Tiene el pelo largo y rubio y los ojos azules.', 'Long blond hair and blue eyes is Laura, in Text 2. Ana has brown hair and green eyes.'],
    ], 'Ana: long brown hair (largo y castaño) and green eyes (los ojos verdes).', TEXT1),
    ch('x1-quien-largo', '¿Quién tiene el pelo largo?', 'la madre (Ana)', [
      ['el hermano (Pablo)', 'Pablo has short hair: "tiene el pelo corto y negro".'],
      ['nadie: no one', 'Someone does: "Tiene el pelo largo y castaño" is said about Ana, the mother.'],
    ], 'Ana, the mother, "tiene el pelo largo y castaño".', TEXT1),
    ch('x1-hermano', '¿Cómo es la personalidad de su hermano?', 'Es divertido y un poco tímido.', [
      ['Es muy amable y trabajador.', 'Kind and hard-working describes the mother: "Es muy amable y trabajadora".'],
      ['Es creativo y simpático.', 'Creative is the little brother in Text 2. Pablo is funny and a bit shy.'],
    ], 'Pablo "es divertido y un poco tímido": funny and a bit shy.', TEXT1),
    ch('x1-hermano-pelo', '¿De qué color tiene el pelo su hermano?', 'negro', [
      ['castaño', 'Castaño (brown) is the mother\'s hair. Pablo\'s is "corto y negro".'],
      ['rubio', 'Nobody in Text 1 is blond. Pablo has black hair.'],
    ], 'Pablo "tiene el pelo corto y negro": black.', TEXT1),
  ], [['t1-marta', /^x1-(chica|anos|familia)$/], ['t1-madre', /^x1-(madre|madre-fisico|quien-largo)$/], ['t1-hermano', /^x1-hermano/]]),
};

const text2: Topic = {
  id: 'TXT2', title: 'Listening: Text 2 (Carlos)', short: 'Text 2',
  items: withConcepts([
    ch('x2-anos', '¿Cuántos años tiene Carlos?', 'trece (13)', [
      ['quince (15)', 'Quince is Laura\'s age, his older sister.'],
      ['ocho (8)', 'Ocho is his little brother\'s age.'],
    ], '"Carlos tiene trece años": 13.', TEXT2),
    pr('x2-familia', '¿Su familia es grande o pequeña?', 'grande', 'pequeña', 'The text says "su familia es grande": big, not small.',
      'Grande means big: two sisters and a brother.', false, TEXT2),
    ch('x2-hermanas', '¿Cuántas hermanas tiene?', 'dos (2)', [
      ['una (1)', '"Un hermano" is one brother. He has "dos hermanas": two sisters.'],
      ['tres (3)', 'He has two sisters and one brother: "dos hermanas y un hermano".'],
    ], '"Tiene dos hermanas y un hermano."', TEXT2),
    ch('x2-ocho', '¿Quién tiene ocho años?', 'su hermano pequeño', [
      ['Carlos', 'Carlos is thirteen: "tiene trece años".'],
      ['Laura', 'Laura is fifteen: "tiene quince años".'],
    ], '"Su hermano pequeño tiene ocho años": his little brother.', TEXT2),
    ch('x2-laura', '¿Cómo se llama su hermana mayor?', 'Laura', [
      ['Ana', 'Ana is the mother in Text 1.'],
      ['Marta', 'Marta is the girl in Text 1.'],
    ], '"Su hermana mayor se llama Laura."', TEXT2),
    ch('x2-hermana', '¿Cómo es su hermana?', 'Es inteligente y simpática.', [
      ['Es muy creativa y divertida.', 'Creative and funny is the little brother: "Es muy creativo y divertido".'],
      ['Es tímida y tranquila.', 'Shy and calm are not in Text 2. Laura is intelligent and friendly.'],
    ], 'Laura "es inteligente y simpática".', TEXT2),
    ch('x2-azules', '¿Quién tiene los ojos azules?', 'Laura, su hermana mayor', [
      ['su padre', 'The father is tall with short black hair. His eyes are not described.'],
      ['su hermano pequeño', 'The little brother\'s eyes are not described. Laura has "los ojos azules".'],
    ], 'Laura has long blond hair and blue eyes.', TEXT2),
    ch('x2-padre', '¿Cómo es físicamente su padre?', 'Es alto y tiene el pelo corto y negro.', [
      ['Es bajo y tiene el pelo largo y rubio.', 'Long blond hair is Laura. The father is tall with short black hair.'],
      ['Es alto y tiene los ojos azules.', 'Blue eyes are Laura\'s. The father "tiene el pelo corto y negro".'],
    ], '"Su padre es alto y tiene el pelo corto y negro."', TEXT2),
    pr('x2-padre-alto', '¿Su padre es alto o bajo?', 'alto', 'bajo', '"Su padre es alto": tall. Bajo would be short.', 'Alto means tall.', false, TEXT2),
  ], [['t2-carlos', /^x2-(anos|familia|hermanas|ocho)$/], ['t2-laura', /^x2-(laura|hermana|azules)$/], ['t2-padre', /^x2-padre/]]),
};

/** Short sentences from the guide's useful expressions and examples, heard, not read. */
const oir: Topic = {
  id: 'OIR', title: 'Listening: short sentences', short: 'Listening',
  items: withConcepts([
    ch('o-familia', 'What did you hear?', 'I have a brother and a sister.', [
      ['I have two brothers.', 'You heard "un hermano y una hermana": one of each.'],
      ['I have two sisters.', 'You heard "un hermano y una hermana": a brother and a sister.'],
    ], '"Tengo un hermano y una hermana."', 'Tengo un hermano y una hermana.'),
    ch('o-hermanos', 'Who is funny?', 'my siblings (brothers and sisters)', [
      ['my brother only', '"Mis hermanos son" is plural: more than one. One brother would be "mi hermano es".'],
      ['my parents', 'Parents are "mis padres". You heard "mis hermanos".'],
    ], '"Mis hermanos son divertidos": son is for they.', 'Mis hermanos son divertidos.'),
    ch('o-abuelos', 'What did you hear?', 'My grandparents have grey hair.', [
      ['My parents have grey hair.', 'Parents are "padres". You heard "abuelos": grandparents.'],
      ['My grandparents have black hair.', 'Black is "negro". You heard "gris": grey.'],
    ], '"Mis abuelos tienen el pelo gris."', 'Mis abuelos tienen el pelo gris.'),
    ch('o-madre-pelo', 'What did you hear about the mother?', 'She has short hair.', [
      ['She has long hair.', 'Long is "largo". You heard "corto": short.'],
      ['She has curly hair.', 'Curly is "rizado". You heard "corto": short.'],
    ], '"Mi madre tiene el pelo corto."', 'Mi madre tiene el pelo corto.'),
    ch('o-hermano-ojos', 'Who has green eyes?', 'my brother', [
      ['my sister', 'Sister would be "mi hermana". You heard "mi hermano", with -o.'],
      ['my mother', 'Mother would be "mi madre". You heard "mi hermano".'],
    ], '"Mi hermano tiene los ojos verdes."', 'Mi hermano tiene los ojos verdes.'),
    ch('o-padre-ojos', 'What colour are the father\'s eyes?', 'blue', [
      ['green', 'Green is "verdes". You heard "azules": blue.'],
      ['brown', 'Brown is "marrones". You heard "azules": blue.'],
    ], '"Mi padre tiene los ojos azules."', 'Mi padre tiene los ojos azules.'),
    ch('o-timido', 'What is the brother like?', 'a bit shy', [
      ['very funny', 'Funny is "divertido". You heard "un poco tímido": a bit shy.'],
      ['lazy', 'Lazy is "perezoso". You heard "tímido": shy.'],
    ], '"Mi hermano es un poco tímido."', 'Mi hermano es un poco tímido.'),
    ch('o-abuelo', 'What is the grandfather like?', 'calm and hard-working', [
      ['talkative and lazy', 'That would be "hablador y perezoso". You heard "tranquilo y trabajador".'],
      ['kind and creative', 'That would be "amable y creativo". You heard "tranquilo y trabajador".'],
    ], '"Mi abuelo es tranquilo y trabajador."', 'Mi abuelo es tranquilo y trabajador.'),
    pr('o-alto', 'Is the grandfather tall or short?', 'tall', 'short', 'Short would be "bajo". You heard "alto": tall.', '"Mi abuelo es alto."', false, 'Mi abuelo es alto.'),
    ch('o-carlos', 'How old is Carlos?', '12', [
      ['13', 'Thirteen is "trece". You heard "doce": 12.'],
      ['2', 'Two is "dos". You heard "doce": 12.'],
    ], '"Se llama Carlos. Él tiene doce años."', 'Se llama Carlos. Él tiene doce años.'),
  ], [
    ['oir-familia', /^o-(familia|hermanos)$/],
    ['oir-pelo', /^o-(abuelos|madre-pelo)$/],
    ['oir-ojos', /^o-(hermano|padre)-ojos$/],
    ['oir-personalidad', /^o-(timido|abuelo)$/],
    ['oir-edad-altura', /^o-(alto|carlos)$/],
  ]),
};

const palabras: Topic = {
  id: 'PAL', title: 'New words from the guide', short: 'New words',
  items: withConcepts([
    ch('f-padres', '"Los padres" means…', 'parents', [
      ['grandparents', 'Grandparents are "los abuelos".'],
      ['siblings', 'Siblings (brothers and sisters) are "los hermanos".'],
    ], 'Los padres means parents: the mother and the father.'),
    ch('f-abuelos', 'How do you say "grandparents"?', 'los abuelos', [
      ['los padres', '"Los padres" are parents.'],
      ['los primos', '"Los primos" are cousins.'],
    ], 'Los abuelos means grandparents.'),
    ch('f-hermanos', '"Los hermanos" means…', 'siblings (brothers and sisters)', [
      ['parents', 'Parents are "los padres".'],
      ['cousins', 'Cousins are "los primos".'],
    ], 'Los hermanos means siblings: brothers and sisters together.'),
    ch('f-hija', '"La hija" means…', 'daughter', [
      ['son', 'Son is "el hijo", with -o.'],
      ['aunt', 'Aunt is "la tía".'],
    ], 'La hija means daughter, el hijo means son.'),
    ch('f-hijo', 'How do you say "son"?', 'el hijo', [
      ['la hija', '"La hija", with -a, is daughter.'],
      ['el tío', '"El tío" is uncle.'],
    ], 'El hijo means son.'),
    ch('f-tia', '"La tía" means…', 'aunt', [
      ['uncle', 'Uncle is "el tío", with -o.'],
      ['female cousin', 'A female cousin is "la prima".'],
    ], 'La tía means aunt, el tío means uncle.'),
    ch('v-moreno', '"Moreno" means…', 'dark-haired', [
      ['blonde', 'Blonde is "rubio".'],
      ['grey', 'Grey is "gris".'],
    ], 'Moreno means dark-haired.'),
    ch('v-gris', '"El pelo gris" is…', 'grey hair', [
      ['black hair', 'Black hair is "el pelo negro".'],
      ['brown hair', 'Brown hair is "el pelo castaño".'],
    ], 'Gris means grey: mis abuelos tienen el pelo gris.'),
    ch('v-ojos-negros', 'How do you say "black eyes"?', 'los ojos negros', [
      ['los ojos marrones', '"Marrones" is brown.'],
      ['los ojos azules', '"Azules" is blue.'],
    ], 'Negros means black: los ojos negros.'),
    pr('v-ojos-negros-2', '"Tiene los ojos negros" means…', 'He has black eyes.', 'He has brown eyes.', 'Brown eyes are "los ojos marrones". Negros means black.',
      'Los ojos negros are black eyes.', true),
    ch('p-hablador', '"Hablador" means…', 'talkative', [
      ['lazy', 'Lazy is "perezoso".'],
      ['hard-working', 'Hard-working is "trabajador".'],
    ], 'Hablador or habladora means talkative: someone who talks a lot.'),
    ch('p-perezosa', '"Perezosa" means…', 'lazy', [
      ['talkative', 'Talkative is "habladora".'],
      ['shy', 'Shy is "tímida".'],
    ], 'Perezoso or perezosa means lazy.'),
    ch('p-habladora', 'How do you say "talkative" for a girl?', 'habladora', [
      ['perezosa', '"Perezosa" means lazy.'],
      ['tranquila', '"Tranquila" means calm.'],
    ], 'Hablador becomes habladora for a girl.'),
    ch('p-responsable', '"Responsable" means…', 'responsible', [
      ['lazy', 'Lazy is "perezoso".'],
      ['calm', 'Calm is "tranquilo".'],
    ], 'Responsable means responsible, the same for a boy and a girl.'),
    ch('p-negativo', 'Which personality word is NEGATIVE?', 'perezoso', [
      ['responsable', 'Responsible is a good quality: positive.'],
      ['trabajador', 'Hard-working is a good quality: positive.'],
    ], 'Perezoso (lazy) is a negative characteristic.'),
    pr('p-positivo', 'Which personality word is POSITIVE?', 'amable', 'perezoso', 'Perezoso means lazy: that is negative.', 'Amable (kind) is a positive characteristic.'),
  ], [
    ['fam-plural', /^f-(padres|abuelos|hermanos)$/],
    ['fam-hijo-tia', /^f-(hija|hijo|tia)$/],
    ['pelo-moreno-gris', /^v-(moreno|gris)$/],
    ['ojos-negros', /^v-ojos-negros/],
    ['adj-hablador-perezoso', /^p-(hablador|perezosa|habladora)$/],
    ['adj-positivo-negativo', /^p-(responsable|negativo|positivo)$/],
  ]),
};

const gramatica: Topic = {
  id: 'GRAM', title: 'SER and TENER (all forms), -o / -a, él and ella', short: 'Grammar',
  items: withConcepts([
    ch('g-son', 'Mis hermanos ___ divertidos.', 'son', [
      ['es', '"Es" is for one person. Mis hermanos is "they": son.'],
      ['somos', '"Somos" is "we are". Mis hermanos is "they": son.'],
    ], 'SER: ellos or ellas son. Mis hermanos son divertidos.'),
    ch('g-sois', 'Vosotros ___ simpáticos.', 'sois', [
      ['son', '"Son" is for ellos or ellas. Vosotros is "sois".'],
      ['somos', '"Somos" is for nosotros. Vosotros is "sois".'],
    ], 'SER: vosotros sois.'),
    ch('g-tienen', 'Mis abuelos ___ el pelo gris.', 'tienen', [
      ['tiene', '"Tiene" is for one person. Mis abuelos is "they": tienen.'],
      ['tenemos', '"Tenemos" is "we have". Mis abuelos is "they": tienen.'],
    ], 'TENER: ellos or ellas tienen. Mis abuelos tienen el pelo gris.'),
    ch('g-teneis', 'Vosotros ___ los ojos azules.', 'tenéis', [
      ['tienen', '"Tienen" is for ellos or ellas. Vosotros is "tenéis".'],
      ['tenemos', '"Tenemos" is for nosotros. Vosotros is "tenéis".'],
    ], 'TENER: vosotros tenéis.'),
    pr('g-ella', 'Se llama Laura. ___ es simpática.', 'Ella', 'Él', '"Él" means he. Laura is a girl: ella.', 'Ella means she: Laura is a girl.'),
    pr('g-el', 'Mi hermano es divertido. ___ tiene el pelo corto.', 'Él', 'Ella', '"Ella" means she. Your brother is a boy: él.', 'Él means he: your brother is a boy.', true),
    ch('g-nosotros', '"Nosotros" means…', 'we', [
      ['they', 'They is "ellos" or "ellas".'],
      ['you', 'You is "tú" (one person) or "vosotros" (more than one).'],
    ], 'Nosotros or nosotras means we.'),
    pr('g-rubia', 'Mi hermana es ___ (blonde).', 'rubia', 'rubio', '"Rubio" is for a boy. For your sister: rubia.', 'For a girl, rubio becomes rubia.'),
    pr('g-feliz', 'Mi madre es ___ (happy).', 'feliz', 'feliza', 'There is no "feliza". Feliz stays the same for everyone.', 'Feliz does not change: feliz for a boy and a girl.', true),
    ch('g-responsable', 'Mi padre es ___.', 'responsable', [
      ['responsablo', 'There is no "responsablo". Responsable stays the same.'],
      ['responsabla', 'There is no "responsabla". Responsable stays the same.'],
    ], 'Responsable does not change.'),
  ], [
    ['ser-todas', /^g-(son|sois)$/],
    ['tener-todas', /^g-(tienen|teneis)$/],
    ['pronombres', /^g-(ella|el|nosotros)$/],
    ['mf-mas', /^g-(rubia|feliz|responsable)$/],
  ]),
};

const hablar: Topic = {
  id: 'HAB', title: 'Speaking: present a person and their family', short: 'Speaking',
  items: withConcepts([
    ch('h-se-llama', 'Which sentence starter introduces SOMEONE ELSE?', 'Se llama…', [
      ['Me llamo…', '"Me llamo" is about yourself: my name is.'],
      ['Te llamas…', '"Te llamas" is "your name is", talking to someone.'],
    ], '"Se llama…" means his or her name is.'),
    ch('h-su-madre', '"Su madre se llama Ana" means…', 'His or her mother is called Ana.', [
      ['My mother is called Ana.', '"My mother" is "mi madre". "Su madre" is his or her mother.'],
      ['I am Ana\'s mother.', 'That would be "soy la madre de Ana". "Su madre" is his or her mother.'],
    ], 'Su means his or her: su madre, su padre.'),
    short('w-presentacion', 'hablar-presentar', 'Prepare a short presentation about a person and their family.\n(Name and age, type of family, the family members. Use Marta, Carlos or any family you like.)', [
      idea('Se llama …', 'llama'),
      idea('Tiene … años', 'años'),
      idea('Tiene una familia grande / pequeña', 'familia'),
      idea('En su familia hay …', 'hay'),
    ], 'Hola, se llama Marta. Tiene doce años. Tiene una familia pequeña. En su familia hay tres personas: su madre, su hermano y ella.', 3),
    ch('h-tambien', '"También tiene…" means…', 'He or she also has…', [
      ['He or she never has…', '"Never" is not here. "También" means also.'],
      ['He or she is very…', '"Is very" would be "es muy". "También tiene" means also has.'],
    ], 'También means also: también tiene los ojos azules.'),
    ch('h-los-dos', '"Los dos tienen el pelo negro" means…', 'Both of them have black hair.', [
      ['We both have black hair.', '"We both" would be "tenemos". "Tienen" is they.'],
      ['Both of them have black eyes.', '"Ojos" is eyes. Here it is "el pelo", hair.'],
    ], 'Los dos tienen means both of them have.'),
    short('w-dos-personas', 'hablar-describir', 'Describe two people in the family: their physical appearance and their personality.', [
      idea('Hair or eyes: tiene el pelo …, los ojos …', 'pelo', 'ojos'),
      idea('Personality: es + a word', ...PERSONALITY),
    ], 'Su hermana mayor se llama Laura. Tiene el pelo largo y rubio y los ojos azules. Es inteligente y simpática. Su padre es alto y tiene el pelo corto y negro.'),
    ch('h-ojos-q', 'The teacher asks: "¿De qué color tienes los ojos?" What is she asking?', 'What colour are your eyes?', [
      ['What is your hair like?', 'That is "¿Cómo tienes el pelo?". "Ojos" means eyes.'],
      ['Do you have brothers or sisters?', 'That is "¿Tienes hermanos?". "Ojos" means eyes.'],
    ], 'Answer: "Tengo los ojos …".'),
    ch('h-pelo-q', 'The teacher asks: "¿Cómo tienes el pelo?" What is she asking?', 'What is your hair like?', [
      ['What colour are your eyes?', 'That is "¿De qué color tienes los ojos?". "Pelo" means hair.'],
      ['How old are you?', 'That is "¿Cuántos años tienes?". "Pelo" means hair.'],
    ], 'Answer: "Tengo el pelo …".'),
    short('w-ojos-pelo', 'hablar-yo', '¿De qué color tienes los ojos? ¿Cómo tienes el pelo?', [
      idea('Uses tengo', 'tengo'),
      idea('Your eyes: los ojos …', 'ojos'),
      idea('Your hair: el pelo …', 'pelo'),
    ], 'Tengo los ojos marrones. Tengo el pelo largo y castaño.'),
    ch('h-las-dos', 'How do you say "Both of them have blue eyes" about two girls?', 'Las dos tienen los ojos azules.', [
      ['Las dos tenemos los ojos azules.', '"Tenemos" means we have. For "both of them" it is "tienen".'],
      ['Los dos tiene los ojos azules.', 'Two people need "tienen", and two girls are "las dos".'],
    ], 'Two girls: las dos tienen. A boy and a girl, or two boys: los dos tienen.'),
    short('w-en-comun', 'hablar-comparar', '¿Qué características físicas tienen en común dos personas?\n(What do two people have in common?)', [
      idea('Los dos / Las dos …', 'dos'),
      idea('tienen …', 'tienen'),
    ], 'Mi madre y mi hermana tienen el pelo largo. Las dos tienen los ojos verdes.'),
    ch('h-quien', 'The teacher asks: "¿Quién tiene los ojos azules?" What is she asking?', 'Who has blue eyes?', [
      ['Who is the friendliest?', 'That is "¿Quién es más simpático?". "Ojos azules" means blue eyes.'],
      ['Do you have blue eyes?', 'That would be "¿Tienes los ojos azules?". "¿Quién?" means who.'],
    ], '¿Quién? means who? Answer with a person: "Laura tiene los ojos azules."'),
  ], [
    ['hablar-presentar', /^(h-se-llama|h-su-madre|w-presentacion)$/],
    ['hablar-describir', /^(h-tambien|h-los-dos|w-dos-personas)$/],
    ['hablar-yo', /^(h-ojos-q|h-pelo-q|w-ojos-pelo)$/],
    ['hablar-comparar', /^(h-las-dos|w-en-comun|h-quien)$/],
  ]),
};

export const topics: Topic[] = [text1, text2, oir, palabras, gramatica, hablar];
