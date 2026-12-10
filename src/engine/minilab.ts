// The pretend mini-lab (Phase 3): particles start on the left of a line and wander about at random.
// The warmer the water, the bigger each particle's steps (more kinetic energy), so more cross the line.
// IDPV: temperature (°C). DPV: particles on the right of the line after a fixed time.
// Deliberately NOT the pore-size test: there is no membrane and no holes, only an open line.

export const BOX = { w: 300, h: 120, line: 150, r: 3 };
export const PARTICLES = 80;
export const STEPS = 80;
export const TEMPS = [10, 20, 30, 40];
export const TRIALS = 3;

/** A small seeded random number generator (mulberry32), so tests can repeat a run exactly. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** How far a particle moves in one step at this temperature. */
export const stepLength = (tempC: number) => 1 + 0.4 * tempC;

/** Keep a value inside the box, bouncing off the wall. */
function bounce(v: number, lo: number, hi: number) {
  if (v < lo) return lo + (lo - v);
  if (v > hi) return hi - (v - hi);
  return v;
}

export interface Run {
  /** Positions every few steps, for the animation: frames[f][p] = [x, y]. */
  frames: [number, number][][];
  /** Particles on the right of the line at the end. */
  count: number;
}

/** One trial at one temperature. */
export function runTrial(tempC: number, rand: () => number = Math.random, every = 2): Run {
  const { w, h, line, r } = BOX;
  const pts: [number, number][] = Array.from({ length: PARTICLES }, () => [r + rand() * (line - 2 * r), r + rand() * (h - 2 * r)]);
  const frames: [number, number][][] = [pts.map(([x, y]) => [x, y])];
  const L = stepLength(tempC);
  for (let s = 1; s <= STEPS; s++) {
    for (const p of pts) {
      const a = rand() * 2 * Math.PI;
      p[0] = bounce(p[0] + L * Math.cos(a), r, w - r);
      p[1] = bounce(p[1] + L * Math.sin(a), r, h - r);
    }
    if (s % every === 0) frames.push(pts.map(([x, y]) => [x, y]));
  }
  return { frames, count: pts.filter(([x]) => x > line).length };
}
