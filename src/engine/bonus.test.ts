// The bonus round and the real ceiling of a daily-journey day (science pack, first day: Build-a-Cell).
import { describe, expect, it } from 'vitest';
import { conceptOf, itemsOf } from '../content/types';
import { pack } from '../packs/2026-12-07-science';
import { checkIdeas } from './check';
import { bonusConcepts, buildBonusSession, journeyCeiling } from './journey';
import { applyAnswer, type ProgressMap } from './progress';

const day1 = '2026-11-29';

describe('the daily journey: what today can reach', () => {
  it('counts only the things in today\'s world on the first day', () => {
    // Build-a-Cell has 5 of the 29 things: 5 steps of 87 = 6%, not 33%.
    expect(journeyCeiling(pack, [], day1, day1, {})).toEqual({ percent: 6, left: 5 });
  });

  it('offers a bonus question only for things she has met and not got right today', () => {
    const progress: ProgressMap = {
      'c4-wall': applyAnswer(undefined, 'right', day1),
      'c4-vacuole': applyAnswer(undefined, 'wrong', day1),
    };
    expect(bonusConcepts(pack, progress, day1)).toEqual(['c4-vacuole']);
    const ids = buildBonusSession(pack, progress, day1);
    const byId = new Map(itemsOf(pack).map((it) => [it.id, it]));
    expect(ids.map((id) => conceptOf(byId.get(id)!))).toEqual(['c4-vacuole']);
    expect(byId.get(ids[0])!.type).not.toBe('short');
  });
});

describe('the magnification question', () => {
  const item = itemsOf(pack).find((it) => it.id === 'w-magnification') as { ideas: Parameters<typeof checkIdeas>[1] };
  it('does not tick "multiply" for an answer that does not say it', () => {
    expect(checkIdeas('i do not know this', item.ideas).found).toEqual([false, false, false, false]);
  });
  it('ticks "multiply" for 10 x 40', () => {
    expect(checkIdeas('eyepiece 10 x 40 objective = 400', item.ideas).found).toEqual([true, true, true, true]);
  });
});
