// Every number in the diffusion pack, worked out again: the means in the data sets, the answers to the
// "work out the mean" questions, the bars and points of the graphs, and every sum or division written
// anywhere in the pack's text (Learn cards, explanations, examples).
import { describe, expect, it } from 'vitest';
import { itemsOf } from '../../content/types';
import { closeEnough, mean, round } from '../../engine/numbers';
import { colouring, potato, practice, showTrial } from './data';
import { pack } from './index';

const sets = [colouring, potato, ...practice];
const num = (s: string) => Number(s.replace(/[−–]/g, '-'));

/** Every string anywhere in the pack. */
function strings(x: unknown): string[] {
  if (typeof x === 'string') return [x];
  if (Array.isArray(x)) return x.flatMap(strings);
  if (x && typeof x === 'object') return Object.values(x).flatMap(strings);
  return [];
}

describe('diffusion pack numbers', () => {
  it('has every mean in the data sets right, to its decimal places', () => {
    for (const s of sets) {
      for (const r of s.rows) {
        expect(r.trials.length, `${s.id} ${r.x}`).toBeGreaterThanOrEqual(3);
        expect(round(mean(r.trials), s.places), `${s.id} ${r.x}`).toBeCloseTo(r.mean, 9);
      }
    }
  });

  it('checks the plan file\'s worked example: (120 + 126 + 117) ÷ 3 = 121.0', () => {
    expect(120 + 126 + 117).toBe(363);
    expect(363 / 3).toBe(121);
  });

  it('marks every "work out the mean" question with the recalculated mean', () => {
    const numeric = itemsOf(pack).filter((i) => i.type === 'numeric');
    expect(numeric.length).toBeGreaterThanOrEqual(8);
    for (const it of numeric) {
      if (it.type !== 'numeric') continue;
      for (const f of it.fields) {
        // The calculation, done again: "(a + b + c) / n".
        const m = f.calc?.match(/^\((.*)\) \/ (\d+)$/);
        expect(m, it.id).toBeTruthy();
        const values = m![1].split(' + ').map(Number);
        expect(values.length, it.id).toBe(Number(m![2]));
        const exact = mean(values);
        // The answer is the mean to 1 or 2 decimal places, and a typed answer rounded to 1 decimal place counts.
        expect(Math.abs(exact - f.answer), it.id).toBeLessThan(0.05);
        expect(closeEnough(round(exact, 1), f.answer, true), it.id).toBe(true);
        // The numbers in the question are the same trials as in the calculation.
        const set = sets.find((s) => s.rows.some((r) => r.trials.join() === values.join()))!;
        expect(set, it.id).toBeTruthy();
        for (const v of values) expect(it.prompt.includes(showTrial(set, v)), `${it.id}: ${v}`).toBe(true);
      }
    }
  });

  it('accepts a mean typed to 1 decimal place, and not the total', () => {
    expect(closeEnough(121, 121, true)).toBe(true);
    expect(closeEnough(13.7, 41 / 3, true)).toBe(true);
    expect(closeEnough(13.6, 41 / 3, true)).toBe(false);
    expect(closeEnough(-0.1, -0.12, true)).toBe(true);
    expect(closeEnough(-0.2, -0.12, true)).toBe(false);
    expect(closeEnough(363, 121, true)).toBe(false);
    expect(closeEnough(121.4, 121, false)).toBe(false);
  });

  it('draws the right graphs from the recalculated means', () => {
    const graphs = itemsOf(pack).filter((i) => i.type === 'graph');
    expect(graphs.length).toBeGreaterThanOrEqual(3);
    for (const g of graphs) {
      if (g.type !== 'graph') continue;
      const right = g.graphs[g.answer].spec;
      const set = sets.find((s) => s.rows.map((r) => r.x).join() === right.xs.join());
      expect(set, g.id).toBeTruthy();
      right.ys.forEach((y, i) => expect(y, `${g.id} point ${i}`).toBeCloseTo(round(mean(set!.rows[i].trials), set!.places), 9));
      // The right graph is complete: a title, units on both axes, IDPV across.
      expect(right.title, g.id).toBeTruthy();
      expect(right.x, g.id).toMatch(/\(.+\)$/);
      expect(right.y, g.id).toMatch(/\(.+\)$/);
      expect(right.x, g.id).toBe(set!.idpv);
    }
  });

  it('has every sum and division written in the pack text right', () => {
    const text = strings(pack);
    const n = String.raw`[−-]?\d+(?:\.\d+)?`;
    let checked = 0;
    for (const t of text) {
      // "a + b + c = s"
      for (const m of t.matchAll(new RegExp(String.raw`((?:${n}\s*\+\s*)+${n})\s*=\s*(${n})`, 'g'))) {
        const sum = m[1].split('+').map((x) => num(x.trim())).reduce((a, b) => a + b, 0);
        expect(sum, m[0]).toBeCloseTo(num(m[2]), 9);
        checked++;
      }
      // "s ÷ n = m"
      for (const m of t.matchAll(new RegExp(String.raw`(${n})\s*÷\s*(\d+)\s*=\s*(${n})`, 'g'))) {
        expect(num(m[1]) / Number(m[2]), m[0]).toBeCloseTo(num(m[3]), 9);
        checked++;
      }
      // "(a + b + c) ÷ n = m", or "(a + b + c) ÷ n = total ÷ n = m"
      for (const m of t.matchAll(new RegExp(String.raw`\(((?:${n}\s*\+\s*)+${n})\)\s*÷\s*(\d+)\s*=\s*(${n})(\s*÷)?`, 'g'))) {
        const sum = m[1].split('+').map((x) => num(x.trim())).reduce((a, b) => a + b, 0);
        if (m[4]) expect(sum, m[0]).toBeCloseTo(num(m[3]), 9);
        else expect(sum / Number(m[2]), m[0]).toBeCloseTo(num(m[3]), 9);
        checked++;
      }
    }
    expect(checked).toBeGreaterThanOrEqual(5);
  });

  it('never asks about the pore-size experiment itself', () => {
    // Pores may be named as science (membranes have tiny holes) or in the checklist, never in a question or model answer.
    for (const it of itemsOf(pack)) expect(JSON.stringify(it).toLowerCase(), it.id).not.toMatch(/pore/);
    for (const l of pack.lessons ?? []) expect(JSON.stringify(l).toLowerCase(), l.topic).not.toMatch(/pore/);
  });
});

import { ladder as ladderData } from './ladder';
describe('band ladder', () => {
  it('has an answer and a rubric line for every band, and never the pore-size test', () => {
    for (const st of ladderData.strands) {
      expect(st.levels).toHaveLength(ladderData.bands.length);
      expect(st.rubric).toHaveLength(ladderData.bands.length);
    }
    expect(JSON.stringify(ladderData)).not.toMatch(/pore/i);
  });
});
