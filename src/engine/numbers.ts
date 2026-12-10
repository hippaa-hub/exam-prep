// Number answers that may have decimals (a mean, for example).

/** True when `got` is the answer, or the answer rounded to 1 decimal place (121.0 → 121; 30.33… → 30.3). */
export function closeEnough(got: number, answer: number, decimals: boolean): boolean {
  if (!decimals) return got === answer;
  return Math.abs(got - answer) <= 0.05 + 1e-9;
}

/** The mean of some numbers, as the test asks for it: add them up, then divide by how many there are. */
export function mean(values: readonly number[]): number {
  return values.reduce((a, b) => a + b, 0) / values.length;
}

/** A number rounded to `places` decimal places. */
export function round(n: number, places: number): number {
  const f = 10 ** places;
  return Math.round(n * f) / f;
}
