// Every exam pack the app knows about. To add an exam, add a folder here and list it below.
import type { Pack } from '../content/types';
import { pack as societies } from './2026-11-18-societies';
import { pack as monarchyDemocracy } from './2026-12-02-monarchy-democracy';
import { pack as algebra } from './2026-11-27-algebra';
import { pack as science } from './2026-12-07-science';
import { pack as history } from './2026-12-15-history';
import { pack as diffusion } from './2026-12-17-diffusion';
import { pack as governed } from './2026-12-16-governed';
import { pack as habla } from './2026-12-14-habla';
import { pack as summative15 } from './2026-12-15-summative';
import { pack as summative18 } from './2026-12-18-summative';

const all: Pack[] = [societies, algebra, monarchyDemocracy, science, history, governed, diffusion, habla, summative15, summative18];

/** The Spanish pack lives only in its own app (exam-prepSPA, --mode spanish), so it never pushes another test off the main Home. */
const notSpanish = all.filter((p) => p.subject !== 'Spanish');

/** The maths app (Prep Exam Maths, --mode maths) shows only maths tests; exam-prepSPA (--mode spanish) only Spanish.
 * The checks (mode 'test') see every pack. */
/** The maths app (Prep Exam Maths, --mode maths) shows only maths tests; exam-prepSCI (--mode science) only science. */
export const packs: Pack[] = import.meta.env.MODE === 'maths' ? all.filter((p) => p.subject === 'Mathematics')
  : import.meta.env.MODE === 'science' ? all.filter((p) => p.subject === 'Science')
  : import.meta.env.MODE === 'history' ? all.filter((p) => p.subject === 'History')
  : import.meta.env.MODE === 'spanish' ? all.filter((p) => p.subject === 'Spanish')
  // exam-prepIS (--mode societies): only the I&S governed test of 16 Dec (Jenia, 13 Dec).
  : import.meta.env.MODE === 'societies' ? all.filter((p) => p.id === '2026-12-16-governed')
  : import.meta.env.MODE === 'test' ? all : notSpanish;
