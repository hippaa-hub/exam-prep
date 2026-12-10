// The pretend mini-lab: the counts must come from the particles, warmer water must clearly give more,
// and the means she types are checked against the real means of her trials.
import { describe, expect, it } from 'vitest';
import { BOX, PARTICLES, runTrial, seeded, TEMPS } from './minilab';
import { closeEnough, mean } from './numbers';

describe('mini-lab', () => {
  it('starts every particle on the left, keeps them in the box, and counts the ones on the right', () => {
    const r = runTrial(30, seeded(7));
    expect(r.frames[0].every(([x]) => x < BOX.line)).toBe(true);
    for (const f of r.frames) {
      expect(f).toHaveLength(PARTICLES);
      for (const [x, y] of f) { expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThanOrEqual(BOX.w); expect(y).toBeGreaterThanOrEqual(0); expect(y).toBeLessThanOrEqual(BOX.h); }
    }
    expect(r.count).toBe(r.frames[r.frames.length - 1].filter(([x]) => x > BOX.line).length);
  });

  it('gives the same run for the same seed, and fresh data otherwise', () => {
    expect(runTrial(20, seeded(3)).count).toBe(runTrial(20, seeded(3)).count);
    const counts = new Set(Array.from({ length: 20 }, (_, k) => runTrial(20, seeded(100 + k)).count));
    expect(counts.size).toBeGreaterThan(3);
  });

  it('shows the pattern: warmer water, more particles cross, in most runs of 3 trials', () => {
    const R = 200;
    let rising = 0;
    const sums = TEMPS.map(() => 0);
    for (let k = 0; k < R; k++) {
      const rand = seeded(k + 1);
      const means = TEMPS.map((t, i) => { const m = mean([0, 1, 2].map(() => runTrial(t, rand).count)); sums[i] += m; return m; });
      if (means.every((m, i) => i === 0 || m > means[i - 1])) rising++;
    }
    const avg = sums.map((s) => s / R);
    avg.forEach((a, i) => { if (i > 0) expect(a).toBeGreaterThan(avg[i - 1] + 3); });
    expect(rising / R).toBeGreaterThan(0.8);
  });

  it('accepts a mean rounded to 1 decimal place', () => {
    const m = mean([7, 8, 8]);
    expect(closeEnough(7.7, m, true)).toBe(true);
    expect(closeEnough(7.6, m, true)).toBe(false);
  });
});
