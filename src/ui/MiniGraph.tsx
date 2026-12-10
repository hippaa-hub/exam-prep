// A small drawn graph for "Which graph?": title, axes with their labels, and bars or points.
// Everything comes from the spec, so a graph with a mistake (no title, axes swapped, no units) is drawn as it is.
import type { GraphSpec } from '../content/types';

const W = 300;
const H = 240;
const L = 46; // room for the y-axis label and numbers
const B = 46; // room for the x-axis numbers and label

/** A long title on two lines, split at the space nearest the middle. */
function titleLines(title: string): string[] {
  if (title.length <= 40) return [title];
  const mid = title.length / 2;
  let cut = -1;
  for (let i = 0; i < title.length; i++) if (title[i] === ' ' && (cut < 0 || Math.abs(i - mid) < Math.abs(cut - mid))) cut = i;
  return cut < 0 ? [title] : [title.slice(0, cut), title.slice(cut + 1)];
}

export function MiniGraph({ spec }: { spec: GraphSpec }) {
  const lines = spec.title ? titleLines(spec.title) : [];
  const T = 14 + lines.length * 14; // room for the title
  const lo = Math.min(0, ...spec.ys);
  const hi = Math.max(...spec.ys);
  const span = hi - lo || 1;
  const plotW = W - L - 10;
  const plotH = H - T - B;
  const step = plotW / spec.xs.length;
  const yOf = (v: number) => T + plotH - ((v - lo) / span) * plotH;
  const zero = yOf(0);
  const ticks = [lo, lo + span / 2, hi].map((v) => Math.round(v * 100) / 100);
  return (
    <svg className="mini-graph" viewBox={`0 0 ${W} ${H}`} role="img"
      aria-label={`${spec.title ?? 'A graph with no title'}. Across: ${spec.x}. Up: ${spec.y}.`}>
      {lines.map((l, i) => <text key={l} x={W / 2} y={14 + i * 14} textAnchor="middle" className="g-title">{l}</text>)}
      {ticks.map((v) => (
        <g key={v}>
          <line x1={L} x2={W - 10} y1={yOf(v)} y2={yOf(v)} className="g-grid" />
          <text x={L - 4} y={yOf(v) + 4} textAnchor="end" className="g-num">{v}</text>
        </g>
      ))}
      {spec.ys.map((v, i) => {
        const cx = L + step * i + step / 2;
        return spec.kind === 'bar'
          ? <rect key={i} x={cx - step * 0.3} width={step * 0.6} y={Math.min(yOf(v), zero)} height={Math.abs(zero - yOf(v))} className="g-bar" />
          : <circle key={i} cx={cx} cy={yOf(v)} r={5} className="g-dot" />;
      })}
      <line x1={L} x2={L} y1={T} y2={T + plotH} className="g-axis" />
      <line x1={L} x2={W - 10} y1={zero} y2={zero} className="g-axis" />
      {spec.xs.map((x, i) => (
        <text key={x} x={L + step * i + step / 2} y={T + plotH + 16} textAnchor="middle" className="g-num">{x}</text>
      ))}
      <text x={L + plotW / 2} y={H - 6} textAnchor="middle" className="g-label">{spec.x}</text>
      <text x={12} y={T + plotH / 2} textAnchor="middle" className="g-label" transform={`rotate(-90 12 ${T + plotH / 2})`}>{spec.y}</text>
    </svg>
  );
}
