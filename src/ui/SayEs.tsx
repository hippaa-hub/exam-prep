// Hear every Spanish word: in a Spanish pack, each Spanish word on screen can be tapped to hear it, and a 🔊
// button reads a whole Spanish sentence (questions, answers, examples, explanations). English packs show plain text.
import type { MouseEvent, KeyboardEvent } from 'react';
import type { Pack } from '../content/types';
import { answersInEnglish, speak, speechAvailable } from './speech';

let vocab = new Set<string>();
const ACCENT = /[áéíóúñü¿¡]/i;
const WORD = /[\p{L}]+/gu;
const norm = (w: string) => w.toLowerCase();
/** Words that are English too, never treated as Spanish on their own. */
const BOTH = new Set(['a', 'no', 'me', 'he', 'i', 'is', 'in', 'the', 'and', 'or', 'of', 'to']);

/** Leaves out "(parents)" and an English label like "positive:" before the Spanish. */
function clean(text: string): string {
  return text.replace(/\([^)]*\)/g, ' ').replace(/^[A-Za-z ]+:\s*/, '').replace(/_{2,}/g, ' … ');
}

export function isSpanishWord(word: string): boolean {
  const n = norm(word);
  return !!n && !BOTH.has(n) && (vocab.has(n) || ACCENT.test(word));
}

/** True when most of the words are Spanish. */
export function looksSpanish(text: string): boolean {
  const words = clean(text).match(WORD) ?? [];
  if (words.length === 0) return false;
  const es = words.filter((w) => isSpanishWord(w) || (BOTH.has(norm(w)) && vocab.has(norm(w)))).length;
  return es / words.length >= 0.6;
}

/** The Spanish to read for a line: the whole line if it is Spanish, else its quoted Spanish parts. */
export function spanishPart(text: string): string {
  if (looksSpanish(text)) return clean(text).replace(/\s+/g, ' ').trim();
  const quoted = [...text.matchAll(/"([^"]+)"/g)].map((m) => m[1]).filter(looksSpanish);
  return quoted.map(clean).join('. ').replace(/\s+/g, ' ').trim();
}

/** Learns the pack's Spanish words from its Spanish-only texts (examples, listening texts, model answers, cards). */
export function learnSpanishWords(pack: Pack | undefined): void {
  vocab = new Set();
  if (!pack || /^en/i.test(pack.language ?? 'en')) return;
  const add = (s: string) => { for (const w of clean(s).match(WORD) ?? []) vocab.add(norm(w)); };
  for (const list of Object.values(pack.examples ?? {})) list.forEach(add);
  for (const r of pack.review?.items ?? []) { add(r.q); add(r.a); }
  const others: string[] = [];
  for (const t of pack.topics) {
    for (const it of t.items) {
      const x = it as { listen?: string; model?: string; options?: string[]; prompt?: string };
      if (x.listen) add(x.listen);
      if (x.model) add(x.model);
      others.push(...(x.options ?? []), ...(x.prompt ? [x.prompt] : []));
    }
  }
  // Options and questions are a mix of Spanish and English: take the ones that are clearly Spanish.
  for (let pass = 0; pass < 2; pass++) others.filter(looksSpanish).forEach(add);
  for (const s of others) for (const q of s.matchAll(/"([^"]+)"/g)) if (looksSpanish(q[1])) add(q[1]);
}

function on(): boolean {
  return !answersInEnglish() && speechAvailable();
}

/** A small 🔊 button that reads the Spanish. Nothing when there is no Spanish or no voice. */
export function SayIt({ text, label }: { text: string; label?: string }) {
  if (!on()) return null;
  const es = spanishPart(text);
  if (!es) return null;
  const go = (e: MouseEvent) => { e.stopPropagation(); speak(es); };
  return (
    <button type="button" className="say-btn" onClick={go} aria-label={`Hear it: ${es}`} title="Hear it">
      <span aria-hidden="true">🔊</span>{label && <span className="say-label">{label}</span>}
    </button>
  );
}

/** Text where every Spanish word can be tapped to hear it. With `say`, a 🔊 for the whole line follows. */
export function Es({ text, say = false }: { text: string; say?: boolean }) {
  if (!on()) return <>{text}</>;
  const parts = text.split(/([\p{L}]+)/u);
  const hear = (w: string) => (e: MouseEvent | KeyboardEvent) => {
    if ('key' in e && e.key !== 'Enter' && e.key !== ' ') return;
    e.stopPropagation();
    e.preventDefault();
    speak(w, 0.75);
  };
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 && isSpanishWord(p)
        ? <span key={i} className="say-word" role="button" tabIndex={0} onClick={hear(p)} onKeyDown={hear(p)} aria-label={`Hear "${p}"`}>{p}</span>
        : p))}
      {say && <> <SayIt text={text} /></>}
    </>
  );
}
