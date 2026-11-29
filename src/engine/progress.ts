// Memory for each "thing to know" (PLAN.md section 5).
// Level 0 = new or wrong, 1 = right once, 2 = right on two different days, 3 = right on three different days.
// On the last day before the exam there are no more days to wait for, so there each new round counts like a
// new day (see `occasionFor` in plan.ts): the "day" passed to the functions here is then the round's stamp.
//
// Levels are kept per concept, not per question: a concept (one key term, one country, one confusing pair)
// has several question wordings, and Adele meets a different wording each time.
import type { ConceptId, DateKey, Item, ItemId, Pack, Topic } from '../content/types';
import { allItemsOf, conceptOf, conceptsOf, itemsOf } from '../content/types';

export type Level = 0 | 1 | 2 | 3;

/** 'almost' is only used by flashcards, where Adele rates herself. */
export type Outcome = 'right' | 'almost' | 'wrong';

export interface ConceptProgress {
  level: Level;
  /** The different days on which she got it right (at most three are kept). On the last day: the different rounds. */
  correctDays: DateKey[];
  /** How many times she has answered a question about it. */
  seen: number;
  lastSeen?: DateKey;
  /** The wordings asked most recently (newest last), so the next one can be different. */
  recent: ItemId[];
  /** Present while it is on the Fix My Mistakes list: right answers since the mistake. */
  fix?: number;
  /** The exact question she missed, which Fix My Mistakes asks again. */
  fixItem?: ItemId;
}

export type ProgressMap = Record<ConceptId, ConceptProgress>;

/** A mistake leaves the Fix My Mistakes list once it has been right this many times. */
export const FIX_TARGET = 1;
/** A topic is "ready" at this readiness percentage. */
export const READY_AT = 80;
const RECENT_KEPT = 8;

export function newProgress(): ConceptProgress {
  return { level: 0, correctDays: [], seen: 0, recent: [] };
}

/**
 * `credit: false` is for a question repeated in the same session straight after a miss: she has just seen
 * the answer, so getting it right is good practice but is not evidence that she knows it. It earns no level
 * and does not count towards clearing the mistake. (A miss on a repeat still counts as a miss.)
 *
 * `gentle` is for the last day before the exam: a miss then takes one level away, not all of them,
 * because there are no days left to win three levels back. It still goes onto the Fix My Mistakes list.
 */
export function applyAnswer(
  prev: ConceptProgress | undefined, outcome: Outcome, today: DateKey, itemId?: ItemId, credit = true, gentle = false,
  /** She opened "Show me how" first: a right answer then counts as level 1 at most, and does not clear a mistake. */
  helped = false,
): ConceptProgress {
  const p = prev ?? newProgress();
  const next = applyLook(prev, today, itemId);

  if (outcome === 'right' && !credit) return next;
  if (outcome === 'right' && helped) {
    if (p.level === 0 && !next.correctDays.includes(today)) {
      next.correctDays = [today];
      next.level = 1;
    }
    return next;
  }

  if (outcome === 'right') {
    if (!next.correctDays.includes(today)) next.correctDays.push(today);
    next.correctDays = next.correctDays.slice(-3);
    next.level = next.correctDays.length as Level;
    if (next.fix !== undefined) {
      next.fix += 1;
      if (next.fix >= FIX_TARGET) {
        delete next.fix;
        delete next.fixItem;
      }
    }
  } else if (outcome === 'almost') {
    // Nearly there: one step back, and it stays off the mistakes list.
    // A step already earned today stays: "almost" straight after a right answer does not undo that answer.
    if (p.correctDays.includes(today)) return next;
    const earlier = p.correctDays.filter((d) => d !== today);
    const keep = Math.min(Math.max(0, p.level - 1), earlier.length);
    next.correctDays = earlier.slice(earlier.length - keep);
    next.level = keep as Level;
  } else {
    // Wrong: back to level 0, and onto the Fix My Mistakes list. Never a penalty beyond that.
    next.correctDays = gentle ? p.correctDays.slice(0, Math.max(0, p.level - 1)) : [];
    next.level = next.correctDays.length as Level;
    next.fix = 0;
    if (itemId !== undefined) next.fixItem = itemId;
  }
  return next;
}

/**
 * Records that a question was asked, and nothing else: the level and the Fix My Mistakes list stay as they are.
 * Used for a miss on exam morning, when there is no time left to win a level back.
 */
export function applyLook(prev: ConceptProgress | undefined, today: DateKey, itemId?: ItemId): ConceptProgress {
  const p = prev ?? newProgress();
  const next: ConceptProgress = { ...p, correctDays: [...p.correctDays], seen: p.seen + 1, lastSeen: today };
  next.recent = p.recent ?? [];
  if (itemId !== undefined) next.recent = [...next.recent.filter((id) => id !== itemId), itemId].slice(-RECENT_KEPT);
  return next;
}

export function progressOf(progress: ProgressMap, item: Item): ConceptProgress | undefined {
  return progress[conceptOf(item)];
}

/** Still to do today: not yet at the top level, and not yet right today. */
export function isDue(p: ConceptProgress | undefined, today: DateKey): boolean {
  return (p?.level ?? 0) < 3 && !(p?.correctDays.includes(today) ?? false);
}

/** Readiness = the average level of the things to know, as a percentage of the top level. */
export function readiness(items: readonly Item[], progress: ProgressMap): number {
  const concepts = conceptsOf(items);
  if (concepts.length === 0) return 0;
  const sum = concepts.reduce((s, c) => s + (progress[c]?.level ?? 0), 0);
  return Math.round((sum / (concepts.length * 3)) * 100);
}

export function packReadiness(pack: Pack, progress: ProgressMap): number {
  return readiness(itemsOf(pack), progress);
}

/** How many things to know can still gain a level today: not yet at the top, not yet right today. */
export function dueCount(items: readonly Item[], progress: ProgressMap, today: DateKey): number {
  return conceptsOf(items).filter((c) => isDue(progress[c], today)).length;
}

/**
 * The highest readiness reachable today: what she has now, plus one level for every thing to know
 * that is still due. A level is "right on a different day", so today cannot add more than this.
 */
export function ceilingToday(items: readonly Item[], progress: ProgressMap, today: DateKey): number {
  const concepts = conceptsOf(items);
  if (concepts.length === 0) return 0;
  const sum = concepts.reduce((s, c) => s + Math.min(3, (progress[c]?.level ?? 0) + (isDue(progress[c], today) ? 1 : 0)), 0);
  return Math.round((sum / (concepts.length * 3)) * 100);
}

/** How many things to know are not yet at the top level. */
export function notFullCount(items: readonly Item[], progress: ProgressMap): number {
  return conceptsOf(items).filter((c) => (progress[c]?.level ?? 0) < 3).length;
}

export function packCeilingToday(pack: Pack, progress: ProgressMap, today: DateKey): number {
  return ceilingToday(itemsOf(pack), progress, today);
}

export function topicReadiness(topic: Topic, progress: ProgressMap): number {
  return readiness(topic.items, progress);
}

export function isTopicReady(topic: Topic, progress: ProgressMap): boolean {
  return topicReadiness(topic, progress) >= READY_AT;
}

/** How many of the things to know she has tried at least once. */
export function seenCount(items: readonly Item[], progress: ProgressMap): number {
  return conceptsOf(items).filter((c) => (progress[c]?.seen ?? 0) > 0).length;
}

/** The questions on the Fix My Mistakes list (the exact ones she missed), in pack order. */
export function mistakeIds(pack: Pack, progress: ProgressMap): ItemId[] {
  // Glossary words count too: a missed word comes back here like any other question.
  const all = allItemsOf(pack);
  const out: ItemId[] = [];
  for (const c of conceptsOf(all)) {
    const p = progress[c];
    if (p?.fix === undefined) continue;
    const missed = all.find((it) => it.id === p.fixItem && conceptOf(it) === c) ?? all.find((it) => conceptOf(it) === c);
    if (!missed) continue;
    // A maths pack asks the same idea again with different numbers, not the very question she missed.
    out.push(pack.freshNumbers ? freshVariant(all, missed, p.recent ?? []).id : missed.id);
  }
  return out;
}

/** Her weakest things to know, for the exam-morning warm-up: open mistakes first, then the lowest levels she has met. */
export function weakest(pack: Pack, progress: ProgressMap, n: number): ItemId[] {
  const all = itemsOf(pack);
  const rank = (c: ConceptId) => {
    const p = progress[c];
    return (p?.level ?? 0) * 4 + (p?.fix !== undefined ? 0 : 1) + ((p?.seen ?? 0) > 0 ? 0 : 2);
  };
  return conceptsOf(all)
    .map((c, i) => ({ c, i, r: rank(c) }))
    .sort((a, b) => a.r - b.r || a.i - b.i)
    .slice(0, n)
    .map(({ c }) => {
      const p = progress[c];
      const variants = all.filter((it) => conceptOf(it) === c);
      // The warm-up is quick taps only: no tables and no written answers.
      const quick = variants.filter((it) => it.type !== 'table' && it.type !== 'short');
      const pick = quick.find((it) => it.id === p?.fixItem)
        ?? quick.find((it) => !(p?.recent ?? []).includes(it.id))
        ?? quick[0]
        ?? variants[0];
      return pick.id;
    });
}

/**
 * Another question on the same idea as `missed`, with different numbers: one of the same kind that she has not
 * met recently if there is one, otherwise the one met longest ago. Falls back to `missed` when it is the only one.
 */
export function freshVariant(all: readonly Item[], missed: Item, recent: readonly ItemId[], avoid: ReadonlySet<ItemId> = new Set()): Item {
  const others = all.filter((it) => conceptOf(it) === conceptOf(missed) && it.id !== missed.id && !avoid.has(it.id));
  if (others.length === 0) return missed;
  const sameKind = others.filter((it) => it.type === missed.type);
  const pool = sameKind.length > 0 ? sameKind : others;
  const unseen = pool.filter((it) => !recent.includes(it.id));
  if (unseen.length > 0) return unseen[0];
  return [...pool].sort((a, b) => recent.indexOf(a.id) - recent.indexOf(b.id))[0];
}

/** Moves progress saved under old concept names (merged since) to the new names, keeping the better record. */
export function migrateProgress(progress: ProgressMap, aliases: Record<ConceptId, ConceptId> | undefined): ProgressMap {
  if (!aliases || !Object.keys(aliases).some((old) => progress[old])) return progress;
  const out: ProgressMap = { ...progress };
  for (const [old, now] of Object.entries(aliases)) {
    const p = out[old];
    if (!p) continue;
    delete out[old];
    const cur = out[now];
    if (!cur) { out[now] = p; continue; }
    const best = p.level > cur.level ? p : cur;
    out[now] = {
      ...best,
      seen: cur.seen + p.seen,
      recent: [...new Set([...(cur.recent ?? []), ...(p.recent ?? [])])].slice(-8),
      ...(cur.fix !== undefined || p.fix !== undefined ? { fix: 0, fixItem: cur.fixItem ?? p.fixItem } : {}),
    };
    if (out[now].fix === undefined) { delete out[now].fix; delete out[now].fixItem; }
  }
  return out;
}
