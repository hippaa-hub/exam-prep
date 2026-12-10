// The data sets used for tables, means and graphs. None of them is the pore-size experiment of the test:
// she must collect and process her own data for that (DIFFUSION_STUDIED.md, rule 6).
// Example 1 and Example 2 are the plan's worked examples (food colouring and potato). The others are
// small made-up practice results for the plan's Example 3 experiments, only for practising a mean.
// numbers.test.ts recalculates every mean here and every mean written anywhere in the pack.

export interface DataSet {
  id: string;
  /** The independent variable with its unit, as a table header. */
  idpv: string;
  /** The dependent variable with its unit. */
  dpv: string;
  /** The table title. */
  title: string;
  rows: { x: string; trials: number[]; mean: number }[];
  /** Decimal places the mean is written with. */
  places: number;
  /** Decimal places the trials are written with (0.30 keeps its 0). Left out: whole numbers. */
  trialPlaces?: number;
}

export const colouring: DataSet = {
  id: 'colouring',
  idpv: 'Temperature (°C)',
  dpv: 'Time to spread evenly (s)',
  title: 'The effect of water temperature on the time for food colouring to spread evenly',
  places: 1,
  rows: [
    { x: '10', trials: [180, 172, 176], mean: 176.0 },
    { x: '20', trials: [120, 126, 117], mean: 121.0 },
    { x: '40', trials: [66, 70, 68], mean: 68.0 },
    { x: '60', trials: [35, 41, 38], mean: 38.0 },
  ],
};

export const potato: DataSet = {
  id: 'potato',
  idpv: 'Sugar concentration (%)',
  dpv: 'Change in mass (g)',
  title: 'The effect of sugar concentration on the change in mass of potato pieces after 30 minutes',
  places: 2,
  trialPlaces: 2,
  rows: [
    { x: '0', trials: [0.30, 0.24, 0.27], mean: 0.27 },
    { x: '10', trials: [-0.10, -0.14, -0.12], mean: -0.12 },
    { x: '20', trials: [-0.38, -0.42, -0.40], mean: -0.40 },
    { x: '30', trials: [-0.61, -0.55, -0.58], mean: -0.58 },
  ],
};

/** Made-up practice results (not science facts), one row each, for working out a mean. */
export const practice: DataSet[] = [
  { id: 'pondweed', idpv: 'Distance of lamp (cm)', dpv: 'Bubbles per minute', title: 'Pondweed bubbles', places: 1,
    rows: [{ x: '10', trials: [24, 26, 25], mean: 25.0 }] },
  { id: 'pendulum', idpv: 'Length (cm)', dpv: 'Time for 10 swings (s)', title: 'Pendulum swings', places: 1, trialPlaces: 1,
    rows: [{ x: '50', trials: [13.2, 13.6, 13.4], mean: 13.4 }] },
  { id: 'cube', idpv: 'Cube size', dpv: 'Time to dissolve (s)', title: 'Sugar cube', places: 1,
    rows: [{ x: 'Large', trials: [45, 52, 50], mean: 49.0 }] },
  { id: 'plant', idpv: 'Fertiliser (g)', dpv: 'Height after 2 weeks (cm)', title: 'Plant height', places: 1,
    rows: [{ x: '5', trials: [12, 15, 14], mean: 13.7 }] },
];

/** A trial as it is shown: its decimal places, and a real minus sign. */
export function showTrial(set: DataSet, v: number): string {
  const t = v.toFixed(set.trialPlaces ?? 0);
  return t.startsWith('-') ? `−${t.slice(1)}` : t;
}
