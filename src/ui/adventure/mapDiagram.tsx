// The map for the History of Georgia games: a blank map of ancient Georgia drawn from real geography
// (Natural Earth, public domain; the Rioni traced through towns on its banks; made for the Georgia Time Machine app).
// Like the test's map, it has no names on it: she finds the places herself.
// On a phone the places sit close together (Dmanisi and Shulaveri are a few millimetres apart), so a tap
// picks the NEAREST thing on the map among the ones the question is about, not only the dot under the finger.
import type { MouseEvent } from 'react';
import { geo } from './mapdata';

type Pt = [number, number];
const P = geo.proj;
const at = (lon: number, lat: number): Pt => [(lon - P[0]) * P[2], (P[1] - lat) * P[3]];
const pl = (name: keyof typeof geo.places): Pt => [geo.places[name][0], geo.places[name][1]];

/** The whole map: from the Black Sea coast to the Caspian shore. */
const FULL = { x: 140, y: 118, w: 820, h: 430 };
/** Georgia only (bigger on a phone): used whenever the question does not need the Caspian Sea. */
const GEORGIA = { x: 135, y: 194, w: 547, h: 290 };
export const MAP_VIEWBOX = `${FULL.x} ${FULL.y} ${FULL.w} ${FULL.h}`;

/** Every thing on the map that a question can ask about, with the points that stand for it. */
export const MAP_PARTS: Record<string, Pt[]> = {
  phasis: [pl('Phasis')],
  dioscurias: [pl('Dioscurias')],
  vani: [pl('Vani')],
  mtskheta: [pl('Mtskheta')],
  dmanisi: [pl('Dmanisi')],
  shulaveri: [pl('Shulaveri')],
  darial: [pl('Darial Pass')],
  'black-sea': [at(40.6, 42.2), at(40.9, 42.8), at(40.4, 43.3), at(41.2, 41.8)],
  'caspian-sea': [at(50.1, 41.0), at(50.2, 40.5), at(49.9, 41.6), at(50.3, 40.0)],
  caucasus: [at(41.0, 43.4), at(42.0, 43.2), at(43.0, 43.0), at(44.0, 42.85), at(45.0, 42.6), at(46.0, 42.15), at(47.0, 41.8)],
  colchis: [at(42.0, 42.5), at(42.5, 42.2), at(41.9, 42.0), at(42.8, 42.6)],
  kartli: [at(44.2, 41.75), at(45.0, 41.95), at(45.6, 41.7), at(44.5, 42.1)],
  rioni: [at(43.44, 42.58), at(43.15, 42.52), at(42.95, 42.45), at(42.75, 42.35), at(42.45, 42.2), at(42.0, 42.17)],
  mtkvari: [at(43.6, 41.95), at(44.2, 41.97), at(45.0, 41.68), at(45.7, 41.45), at(46.6, 41.15), at(47.6, 40.6)],
};

/** The places drawn as dots (the seven places to know). */
export const PLACES = ['phasis', 'dioscurias', 'vani', 'mtskheta', 'dmanisi', 'shulaveri', 'darial'];

/** Where a number marker sits for a part (beside a dot, or in the middle of an area). */
function spot(k: string, z = 1): Pt {
  const pts = MAP_PARTS[k];
  if (PLACES.includes(k)) {
    const [x, y] = pts[0];
    // Dmanisi and Shulaveri are close: one marker goes left, the other right.
    if (k === 'dmanisi') return [x - 30 * z, y + 8 * z];
    if (k === 'shulaveri') return [x + 30 * z, y + 8 * z];
    if (k === 'mtskheta') return [x + 28 * z, y - 18 * z];
    return [x, y - 30 * z];
  }
  const i = Math.floor(pts.length / 2);
  return pts[k === 'black-sea' || k === 'caspian-sea' ? 0 : i];
}

/** Where each thing's number marker goes (for labelling), and the point a tap or label is checked against. */
export const MAP_SPOTS: Record<string, { x: number; y: number }> = Object.fromEntries(Object.keys(MAP_PARTS).map((k) => { const [x, y] = spot(k); return [k, { x, y }]; }));

/** The thing nearest to a point on the map, among `among`. */
export function nearest(x: number, y: number, among: readonly string[]): string {
  let best = among[0], d = Infinity;
  for (const k of among) for (const [px, py] of MAP_PARTS[k] ?? []) {
    const dd = (px - x) ** 2 + (py - y) ** 2;
    if (dd < d) { d = dd; best = k; }
  }
  return best;
}

interface Props {
  onTap?: (part: string) => void;
  /** The things a tap can mean. Left out: the seven places. */
  among?: readonly string[];
  markers?: Record<string, number>;
  mark?: Record<string, 'right' | 'wrong'>;
  label: string;
}

export function MapDiagram({ onTap, among = PLACES, markers, mark, label }: Props) {
  const needsCaspian = [...among, ...Object.keys(markers ?? {})].includes('caspian-sea');
  const box = onTap && !needsCaspian || markers && !needsCaspian ? GEORGIA : FULL;
  const { x: X0, y: Y0, w: W, h: H } = box;
  const zk = W / FULL.w; // smaller numbers for a zoomed-in map, so markers keep their size on screen
  const click = (e: MouseEvent<SVGSVGElement>) => {
    if (!onTap) return;
    const svg = e.currentTarget;
    const pt = svg.createSVGPoint?.();
    const ctm = svg.getScreenCTM?.();
    if (!pt || !ctm) return;
    pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(ctm.inverse());
    onTap(nearest(p.x, p.y, among));
  };
  return (
    <svg viewBox={`${X0} ${Y0} ${W} ${H}`} className={`diagram georgia-map${onTap ? ' tappable' : ''}`} role="img" aria-label={label} onClick={click}
      style={{ overflow: 'hidden', width: '100%', height: 'auto', display: 'block', cursor: onTap ? 'pointer' : undefined }}>
      <defs>
        <pattern id="mtn" width="26" height="18" patternUnits="userSpaceOnUse">
          <path d="M2 16 L9 5 L16 16" fill="none" stroke="#8a6a44" strokeWidth="1.6" />
          <path d="M14 14 L19 7 L24 14" fill="none" stroke="#8a6a44" strokeWidth="1.3" />
        </pattern>
        <clipPath id="landclip"><path d={geo.land} /></clipPath>
      </defs>
      <rect x={X0} y={Y0} width={W} height={H} fill="#9cc3d6" />
      <path d={geo.land} fill="#efdcb0" stroke="#5a3d22" strokeWidth="1.6" strokeLinejoin="round" />
      <path d={geo.lakes} fill="#9cc3d6" stroke="#5a3d22" strokeWidth="1" />
      <g opacity="0.45" clipPath="url(#landclip)">
        <path d={geo.colchis} fill="#7fb069" />
        <path d={geo.iberia} fill="#e6b84f" />
      </g>
      <g clipPath="url(#landclip)">
        <path d={geo.caucasus} fill="#d2b783" stroke="#b89a66" strokeWidth="6" strokeLinejoin="round" opacity="0.85" />
        <path d={geo.caucasus} fill="url(#mtn)" />
        <path d={geo.lesser} fill="#dcc495" stroke="#c4a877" strokeWidth="6" strokeLinejoin="round" opacity="0.7" />
        <path d={geo.lesser} fill="url(#mtn)" opacity="0.5" />
      </g>
      <g fill="none" stroke="#2f7fb0" strokeLinecap="round" strokeLinejoin="round">
        <path d={geo.kura} strokeWidth="3.4" />
        <path d={geo.aras} strokeWidth="2.4" opacity="0.7" />
        <path d={geo.rioni} strokeWidth="3.4" />
        <path d={geo.aragvi} strokeWidth="2.4" />
      </g>
      {PLACES.map((k) => {
        const [x, y] = MAP_PARTS[k][0];
        return <circle key={k} cx={x} cy={y} r={9 * zk} fill="#b3261e" stroke="#fff8e6" strokeWidth={3 * zk} />;
      })}
      {mark && Object.entries(mark).map(([k, m]) => {
        const pts = MAP_PARTS[k] ?? [];
        if (PLACES.includes(k)) return <circle key={`r-${k}`} className={`ring ring-${m}`} cx={pts[0][0]} cy={pts[0][1]} r={22 * zk} />;
        return pts.map(([x, y], i) => <circle key={`r-${k}-${i}`} className={`ring ring-${m}`} cx={x} cy={y} r={18 * zk} />);
      })}
      {markers && Object.entries(markers).map(([k, n]) => {
        const [x, y] = spot(k, box === GEORGIA ? 0.75 : 1);
        return (
          <g key={`m-${k}`} data-drop={k} className="marker">
            <circle cx={x} cy={y} r={30 * zk} />
            <text x={x} y={y + 12 * zk} textAnchor="middle" style={{ fontSize: 34 * zk }}>{n}</text>
          </g>
        );
      })}
      <g transform={`translate(${X0 + W - 40 * zk} ${Y0 + 42 * zk}) scale(${zk})`} pointerEvents="none">
        <circle r="24" fill="#f7ecd0" stroke="#5a3d22" strokeWidth="2" />
        <path d="M0 -20 L6 0 L0 20 L-6 0Z" fill="#5a3d22" />
        <path d="M0 -20 L6 0 L-6 0Z" fill="#b3261e" />
        <text y="-28" textAnchor="middle" fontSize="16" fontWeight="800" fill="#5a3d22">N</text>
      </g>
    </svg>
  );
}
