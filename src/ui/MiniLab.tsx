// The pretend mini-lab on Home (Phase 3): run trials, see the raw table fill, work out each mean,
// then the graph is drawn from her means and she writes the pattern. Fresh data every time; nothing is marked.
import { useEffect, useRef, useState } from 'react';
import { BOX, runTrial, TEMPS, TRIALS, type Run } from '../engine/minilab';
import { closeEnough, mean, round } from '../engine/numbers';
import { MiniGraph } from './MiniGraph';
import { play } from './sound';

const emptyCounts = () => TEMPS.map(() => [] as number[]);

export function MiniLab({ title, intro }: { title: string; intro: string }) {
  const [counts, setCounts] = useState<number[][]>(emptyCounts);
  const [run, setRun] = useState<Run | null>(null);
  const [frame, setFrame] = useState(0);
  const [means, setMeans] = useState<string[]>(TEMPS.map(() => ''));
  const [checked, setChecked] = useState<(boolean | null)[]>(TEMPS.map(() => null));
  const [pattern, setPattern] = useState('');
  const [compare, setCompare] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const done = counts.reduce((n, c) => n + c.length, 0);
  const next = done < TEMPS.length * TRIALS ? { t: Math.floor(done / TRIALS), k: done % TRIALS } : null;
  const running = run !== null && frame < run.frames.length - 1;

  useEffect(() => () => window.clearInterval(timer.current), []);

  const start = () => {
    if (!next || running) return;
    const r = runTrial(TEMPS[next.t]);
    setRun(r);
    setFrame(0);
    const at = next.t;
    let f = 0;
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      f += 1;
      setFrame(f);
      if (f >= r.frames.length - 1) {
        window.clearInterval(timer.current);
        setCounts((c) => c.map((row, i) => (i === at ? [...row, r.count] : row)));
        play('almost');
      }
    }, 50);
  };

  const restart = () => {
    window.clearInterval(timer.current);
    setCounts(emptyCounts()); setRun(null); setFrame(0);
    setMeans(TEMPS.map(() => '')); setChecked(TEMPS.map(() => null)); setPattern(''); setCompare(false);
  };

  const trueMeans = counts.map((c) => (c.length === TRIALS ? mean(c) : NaN));
  const checkMean = (i: number) => {
    const got = Number(means[i]);
    const ok = means[i].trim() !== '' && Number.isFinite(got) && closeEnough(got, trueMeans[i], true);
    setChecked((c) => c.map((v, j) => (j === i ? ok : v)));
    play(ok ? 'right' : 'almost');
  };
  const allMeans = checked.every((v) => v === true);
  const shown = trueMeans.map((m) => round(m, 1));
  const lo = 0, hi = TEMPS.length - 1;

  return (
    <details className="review-list mini-lab">
      <summary><strong>🧪 {title}</strong></summary>
      <p className="muted small">{intro}</p>

      <svg className="lab-box" viewBox={`0 0 ${BOX.w} ${BOX.h}`} role="img"
        aria-label={run ? `Particles. ${run.frames[frame].filter(([x]) => x > BOX.line).length} on the right of the line.` : 'Particles, waiting to start.'}>
        <rect x="0" y="0" width={BOX.w} height={BOX.h} className="lab-water" />
        <line x1={BOX.line} y1="0" x2={BOX.line} y2={BOX.h} className="lab-line" />
        {(run ? run.frames[frame] : []).map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={BOX.r} className={x > BOX.line ? 'lab-dot crossed' : 'lab-dot'} />
        ))}
      </svg>
      {next ? (
        <button type="button" className="btn primary" disabled={running} onClick={start}>
          {running ? 'Running… (10 s)' : `Run trial ${next.k + 1} at ${TEMPS[next.t]} °C`}
        </button>
      ) : <p className="small"><strong>All 12 trials done.</strong> Now work out each mean.</p>}

      <table className="lab-table">
        <caption>Number of particles that crossed the line in 10 s, at different water temperatures</caption>
        <thead>
          <tr><th rowSpan={2}>Water temperature (°C)</th><th colSpan={TRIALS}>Particles that crossed</th><th rowSpan={2}>Mean</th></tr>
          <tr>{Array.from({ length: TRIALS }, (_, k) => <th key={k}>Trial {k + 1}</th>)}</tr>
        </thead>
        <tbody>
          {TEMPS.map((t, i) => (
            <tr key={t}>
              <th scope="row">{t}</th>
              {Array.from({ length: TRIALS }, (_, k) => <td key={k}>{counts[i][k] ?? ''}</td>)}
              <td>
                {counts[i].length === TRIALS && (checked[i] ? <strong>{shown[i].toFixed(1)}</strong> : (
                  <span className="lab-mean">
                    <input inputMode="decimal" aria-label={`Mean at ${t} °C`} value={means[i]} placeholder="?"
                      onChange={(e) => { const v = e.target.value; setMeans((m) => m.map((x, j) => (j === i ? v : x))); setChecked((c) => c.map((x, j) => (j === i ? null : x))); }} />
                    <button type="button" className="btn small" onClick={() => checkMean(i)}>Check</button>
                  </span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {checked.map((v, i) => v === false && (
        <p key={i} className="small lab-hint">{TEMPS[i]} °C: not quite. Add the 3 trials ({counts[i].join(' + ')} = {counts[i].reduce((a, b) => a + b, 0)}), then ÷ 3. Round to 1 decimal place.</p>
      ))}

      {allMeans && (
        <>
          <MiniGraph spec={{
            title: 'The effect of water temperature on the number of particles that crossed the line in 10 s',
            x: 'Water temperature (°C)', y: 'Mean particles that crossed', kind: 'scatter', xs: TEMPS.map(String), ys: shown,
          }} />
          <div className="why">
            <label htmlFor="lab-pattern">Write the pattern, with your numbers.</label>
            <textarea id="lab-pattern" rows={3} value={pattern} onChange={(e) => setPattern(e.target.value)}
              placeholder="The data shows that as ___ increased, ___ increased/decreased from ___ to ___." />
          </div>
          {!compare ? (
            <button type="button" className="btn primary" disabled={pattern.trim().length < 10} onClick={() => setCompare(true)}>Compare</button>
          ) : (
            <div className="ladder-level top">
              <div className="band">Compare with yours</div>
              <p>
                As the water temperature increased from {TEMPS[lo]} °C to {TEMPS[hi]} °C, the mean number of particles that crossed the line
                {shown[hi] > shown[lo] ? ' increased' : shown[hi] < shown[lo] ? ' decreased' : ' stayed about the same'} from {shown[lo].toFixed(1)} to {shown[hi].toFixed(1)}.
                {' '}Higher temperature gives faster diffusion, because the particles have more kinetic energy and spread from high to low concentration faster.
              </p>
              {!shown.every((m, i) => i === 0 || m > shown[i - 1]) && (
                <p className="small">One mean breaks the pattern. In a report, say which one, and that more trials would make the results more reliable.</p>
              )}
            </div>
          )}
        </>
      )}
      {done > 0 && <button type="button" className="text-link" onClick={restart}>Start again with new results</button>}
    </details>
  );
}
