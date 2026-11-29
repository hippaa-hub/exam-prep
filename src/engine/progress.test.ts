import { describe, expect, it } from 'vitest';
import { choice } from '../content/build';
import type { Pack } from '../content/types';
import { conceptsOf, itemsOf } from '../content/types';
import { applyAnswer, applyLook, ceilingToday, dueCount, isDue, isTopicReady, mistakeIds, newProgress, notFullCount, packReadiness, readiness, seenCount, topicReadiness, weakest, type ProgressMap } from './progress';

const items = [1, 2, 3, 4].map((n) => choice(`q${n}`, `Question ${n}`, 'yes', ['no']));
const pack: Pack = {
  id: 'p', subject: 's', title: 't', date: '2026-11-18', criteria: [],
  topics: [{ id: 'A', title: 'A', short: 'A', items: items.slice(0, 2) }, { id: 'B', title: 'B', short: 'B', items: items.slice(2) }],
  plan: [],
};

describe('item levels', () => {
  it('starts at level 0 and reaches level 1 after one right answer', () => {
    const p = applyAnswer(undefined, 'right', '2026-11-14');
    expect(p.level).toBe(1);
    expect(p.seen).toBe(1);
  });

  it('does not go up twice on the same day', () => {
    let p = applyAnswer(undefined, 'right', '2026-11-14');
    p = applyAnswer(p, 'right', '2026-11-14');
    expect(p.level).toBe(1);
  });

  it('needs three different days to reach level 3, and stops there', () => {
    let p = applyAnswer(undefined, 'right', '2026-11-14');
    p = applyAnswer(p, 'right', '2026-11-15');
    expect(p.level).toBe(2);
    p = applyAnswer(p, 'right', '2026-11-16');
    expect(p.level).toBe(3);
    p = applyAnswer(p, 'right', '2026-11-17');
    expect(p.level).toBe(3);
  });

  it('goes back to level 0 after a wrong answer and joins the mistakes list', () => {
    let p = applyAnswer(undefined, 'right', '2026-11-14');
    p = applyAnswer(p, 'right', '2026-11-15');
    p = applyAnswer(p, 'wrong', '2026-11-16');
    expect(p.level).toBe(0);
    expect(p.correctDays).toEqual([]);
    expect(p.fix).toBe(0);
  });

  it('leaves the mistakes list as soon as it is right once', () => {
    let p = applyAnswer(undefined, 'wrong', '2026-11-14');
    expect(p.fix).toBe(0);
    p = applyAnswer(p, 'right', '2026-11-14');
    expect(p.fix).toBeUndefined();
  });

  it('gives no credit for a repeat straight after a miss', () => {
    let p = applyAnswer(undefined, 'wrong', '2026-11-14', 'q');
    p = applyAnswer(p, 'right', '2026-11-14', 'q', false);
    expect(p.level).toBe(0);
    expect(p.fix).toBe(0);
    expect(p.seen).toBe(2);
    expect(isDue(p, '2026-11-14')).toBe(true);
  });

  it('starts the count again if a mistake is missed again', () => {
    let p = applyAnswer(undefined, 'wrong', '2026-11-14');
    p = applyAnswer(p, 'right', '2026-11-14');
    p = applyAnswer(p, 'wrong', '2026-11-14');
    expect(p.fix).toBe(0);
  });

  it('"almost" does not undo a step earned earlier the same day', () => {
    let p = applyAnswer(undefined, 'right', '2026-11-14');
    p = applyAnswer(p, 'almost', '2026-11-14');
    expect(p.level).toBe(1);
    expect(p.fix).toBeUndefined();
  });

  it('"almost" on a flashcard steps back one level without counting as a mistake', () => {
    let p = applyAnswer(undefined, 'right', '2026-11-14');
    p = applyAnswer(p, 'right', '2026-11-15');
    p = applyAnswer(p, 'almost', '2026-11-16');
    expect(p.level).toBe(1);
    expect(p.fix).toBeUndefined();
    p = applyAnswer(p, 'almost', '2026-11-16');
    p = applyAnswer(p, 'almost', '2026-11-16');
    expect(p.level).toBe(0);
  });
});

describe('readiness', () => {
  it('is 0% for a new pack', () => {
    expect(packReadiness(pack, {})).toBe(0);
  });

  it('is the average level as a percentage', () => {
    const progress = {
      q1: { level: 3 as const, correctDays: ['a', 'b', 'c'], seen: 3, recent: [] },
      q2: { level: 0 as const, correctDays: [], seen: 1, recent: [] },
    };
    expect(readiness(items.slice(0, 2), progress)).toBe(50);
    expect(packReadiness(pack, progress)).toBe(25);
    expect(topicReadiness(pack.topics[0], progress)).toBe(50);
    expect(topicReadiness(pack.topics[1], progress)).toBe(0);
  });

  it('calls a topic ready at 80%', () => {
    const at = (level: 0 | 1 | 2 | 3) => ({ level, correctDays: [], seen: 1, recent: [] });
    expect(isTopicReady(pack.topics[0], { q1: at(3), q2: at(2) })).toBe(true);   // 83%
    expect(isTopicReady(pack.topics[0], { q1: at(2), q2: at(2) })).toBe(false);  // 67%
  });

  it('lists open mistakes in pack order', () => {
    const progress = {
      q3: applyAnswer(undefined, 'wrong', '2026-11-14', 'q3'),
      q1: applyAnswer(undefined, 'wrong', '2026-11-14', 'q1'),
      q2: applyAnswer(undefined, 'right', '2026-11-14', 'q2'),
    };
    expect(mistakeIds(pack, progress)).toEqual(['q1', 'q3']);
  });

  it('picks the weakest items she has met for the warm-up', () => {
    const progress = {
      q1: applyAnswer(undefined, 'right', '2026-11-14'),
      q2: applyAnswer(undefined, 'wrong', '2026-11-14'),
      q4: applyAnswer(applyAnswer(undefined, 'wrong', '2026-11-14'), 'right', '2026-11-14'),
    };
    expect(weakest(pack, progress, 2)).toEqual(['q2', 'q3']);
    // q4 was fixed (right once after the miss), so it is no longer an open mistake.
    expect(weakest(pack, progress, 4)).toEqual(['q2', 'q3', 'q1', 'q4']);
  });
});

describe('things to know with several wordings', () => {
  // One concept ("power vs authority") asked three different ways, and one single question.
  const shared = ['a', 'b', 'c'].map((n) => ({ ...choice(`pa-${n}`, `Wording ${n}`, 'yes', ['no']), concept: 'pa' }));
  const single = choice('solo', 'On its own', 'yes', ['no']);
  const p2: Pack = { ...pack, topics: [{ id: 'T', title: 'T', short: 'T', items: [...shared, single] }] };

  it('counts readiness per thing to know, not per wording', () => {
    const progress = { pa: applyAnswer(applyAnswer(applyAnswer(undefined, 'right', 'd1', 'pa-a'), 'right', 'd2', 'pa-b'), 'right', 'd3', 'pa-c') };
    expect(progress.pa.level).toBe(3);
    expect(packReadiness(p2, progress)).toBe(50); // two things to know, one of them fully learned
    expect(seenCount(p2.topics[0].items, progress)).toBe(1);
  });

  it('remembers which wordings were asked most recently', () => {
    let p = applyAnswer(undefined, 'right', 'd1', 'pa-a');
    p = applyAnswer(p, 'right', 'd1', 'pa-b');
    p = applyAnswer(p, 'right', 'd2', 'pa-a');
    expect(p.recent).toEqual(['pa-b', 'pa-a']);
  });

  it('puts the exact question she missed on the Fix My Mistakes list', () => {
    const progress = { pa: applyAnswer(applyAnswer(undefined, 'right', 'd1', 'pa-a'), 'wrong', 'd1', 'pa-b') };
    expect(progress.pa.level).toBe(0);
    expect(mistakeIds(p2, progress)).toEqual(['pa-b']);
    const fixed = applyAnswer(applyAnswer(progress.pa, 'right', 'd1', 'pa-b'), 'right', 'd1', 'pa-b');
    expect(mistakeIds(p2, { pa: fixed })).toEqual([]);
    expect(fixed.fixItem).toBeUndefined();
  });

  it('knows what is still due today', () => {
    expect(isDue(undefined, 'd1')).toBe(true);
    const once = applyAnswer(undefined, 'right', 'd1', 'pa-a');
    expect(isDue(once, 'd1')).toBe(false); // right today already
    expect(isDue(once, 'd2')).toBe(true);
    const top = applyAnswer(applyAnswer(once, 'right', 'd2'), 'right', 'd3');
    expect(isDue(top, 'd4')).toBe(false); // fully learned
    expect(isDue(applyAnswer(once, 'wrong', 'd1', 'pa-a'), 'd1')).toBe(true);
  });
});

describe('what today can still add', () => {
  const all = itemsOf(pack);
  const concepts = conceptsOf(all);

  it('counts only the things still due today', () => {
    expect(dueCount(all, {}, '2026-11-16')).toBe(concepts.length);
    const oneDone: ProgressMap = { [concepts[0]]: applyAnswer(undefined, 'right', '2026-11-16') };
    expect(dueCount(all, oneDone, '2026-11-16')).toBe(concepts.length - 1);
    // Right on an earlier day is due again today.
    const yesterday: ProgressMap = { [concepts[0]]: applyAnswer(undefined, 'right', '2026-11-15') };
    expect(dueCount(all, yesterday, '2026-11-16')).toBe(concepts.length);
  });

  it('caps the ceiling at one level per thing per day', () => {
    // From nothing, a perfect day can only take every thing to level 1: a third of the way.
    expect(ceilingToday(all, {}, '2026-11-16')).toBe(33);
    const everythingOnce: ProgressMap = Object.fromEntries(
      concepts.map((c) => [c, applyAnswer(undefined, 'right', '2026-11-15')]),
    );
    expect(readiness(all, everythingOnce)).toBe(33);
    expect(ceilingToday(all, everythingOnce, '2026-11-16')).toBe(67);
  });

  it('never puts the ceiling below where she already is', () => {
    const maxed: ProgressMap = Object.fromEntries(concepts.map((c) => [c, { ...newProgress(), level: 3 as const }]));
    expect(ceilingToday(all, maxed, '2026-11-16')).toBe(100);
    expect(dueCount(all, maxed, '2026-11-16')).toBe(0);
  });

});

describe('the last day and exam morning', () => {
  const wed = '2026-11-18';

  it('counts every round on the last day: each round has its own stamp', () => {
    // Right on one earlier day, then right in three different rounds of the last day.
    let p = applyAnswer(undefined, 'right', '2026-11-16');
    p = applyAnswer(p, 'right', wed);
    expect(p.level).toBe(2);
    p = applyAnswer(p, 'right', wed); // the same round again adds nothing
    expect(p.level).toBe(2);
    expect(isDue(p, wed)).toBe(false);
    expect(isDue(p, `${wed}#2`)).toBe(true); // a new round: it can gain a level again
    p = applyAnswer(p, 'right', `${wed}#2`);
    expect(p.level).toBe(3);
    expect(isDue(p, `${wed}#3`)).toBe(false); // full
  });

  it('takes one level away for a miss on the last day, not all of them', () => {
    let p = applyAnswer(undefined, 'right', '2026-11-15');
    p = applyAnswer(p, 'right', '2026-11-16');
    p = applyAnswer(p, 'right', '2026-11-17');
    const gentle = applyAnswer(p, 'wrong', wed, 'q1', true, true);
    expect(gentle.level).toBe(2);
    expect(gentle.fix).toBe(0); // it still goes to Fix My Mistakes
    expect(gentle.fixItem).toBe('q1');
    expect(applyAnswer(gentle, 'right', `${wed}#2`).level).toBe(3); // one right round wins it back
    expect(applyAnswer(p, 'wrong', wed, 'q1').level).toBe(0); // on any other day a miss starts again
    expect(applyAnswer(undefined, 'wrong', wed, 'q1', true, true).level).toBe(0);
  });

  it('a look changes nothing but what was seen', () => {
    let p = applyAnswer(undefined, 'right', '2026-11-16');
    p = applyAnswer(p, 'right', '2026-11-17');
    const looked = applyLook(p, '2026-11-19', 'q1');
    expect(looked.level).toBe(2);
    expect(looked.fix).toBeUndefined();
    expect(looked.seen).toBe(p.seen + 1);
    expect(looked.recent).toContain('q1');
    expect(applyLook(undefined, '2026-11-19').level).toBe(0);
  });

  it('counts the things that are not full yet', () => {
    const all = itemsOf(pack);
    const [first, second] = conceptsOf(all);
    expect(notFullCount(all, {})).toBe(4);
    const progress: ProgressMap = {
      [first]: { ...newProgress(), level: 3 }, [second]: { ...newProgress(), level: 2 },
    };
    expect(notFullCount(all, progress)).toBe(3);
  });
});
