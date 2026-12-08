// Grade 8 Mathematics diagrams.
import type { FigureDef } from '../figures';
import { Leader, Marker } from '../figure-kit';

/** Small tick marks (count = 1 or 2) across the middle of segment P1P2, to show equal lengths. */
function Ticks({ x1, y1, x2, y2, count }: { x1: number; y1: number; x2: number; y2: number; count: number }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const px = -uy;
  const py = ux;
  const offs = count === 1 ? [0] : [-3.5, 3.5];
  return (
    <g>
      {offs.map((o) => (
        <line
          key={o}
          className="ws-fig-wire"
          x1={mx + o * ux - 7 * px}
          y1={my + o * uy - 7 * py}
          x2={mx + o * ux + 7 * px}
          y2={my + o * uy + 7 * py}
        />
      ))}
    </g>
  );
}

/** Right triangle ABC, right-angled at A. Markers: 1 hypotenuse [BC], 2 right angle at A, 3 leg [AC]. */
function RightTriangle() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Right triangle ABC with the right angle at A; the hypotenuse BC is opposite the right angle">
      <polygon className="ws-fig-part" points="80,240 80,60 300,240" />
      <path className="ws-fig-wire" d="M80 222 H98 V240" fill="none" />
      <text className="ws-fig-small" x={62} y={258}>A</text>
      <text className="ws-fig-small" x={66} y={56}>B</text>
      <text className="ws-fig-small" x={306} y={258}>C</text>
      <Leader x1={210} y1={130} x2={192} y2={152} />
      <Marker n={1} x={220} y={120} />
      <Leader x1={118} y1={196} x2={92} y2={230} />
      <Marker n={2} x={126} y={186} />
      <Leader x1={190} y1={264} x2={190} y2={242} />
      <Marker n={3} x={190} y={278} />
    </svg>
  );
}

/** Triangle ABC with I the midpoint of [AB] and J the midpoint of [AC]; segment [IJ] drawn. No markers. */
function Midpoints() {
  const A = { x: 180, y: 40 };
  const B = { x: 40, y: 260 };
  const C = { x: 320, y: 260 };
  const I = { x: 110, y: 150 };
  const J = { x: 250, y: 150 };
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Triangle ABC with I the midpoint of AB and J the midpoint of AC, joined by the segment IJ">
      <polygon className="ws-fig-part" points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} />
      <line className="ws-fig-wire" x1={I.x} y1={I.y} x2={J.x} y2={J.y} />
      <Ticks x1={A.x} y1={A.y} x2={I.x} y2={I.y} count={1} />
      <Ticks x1={I.x} y1={I.y} x2={B.x} y2={B.y} count={1} />
      <Ticks x1={A.x} y1={A.y} x2={J.x} y2={J.y} count={2} />
      <Ticks x1={J.x} y1={J.y} x2={C.x} y2={C.y} count={2} />
      <circle className="ws-fig-dot" cx={I.x} cy={I.y} r={3.5} />
      <circle className="ws-fig-dot" cx={J.x} cy={J.y} r={3.5} />
      <text className="ws-fig-small" x={174} y={30}>A</text>
      <text className="ws-fig-small" x={22} y={276}>B</text>
      <text className="ws-fig-small" x={326} y={276}>C</text>
      <text className="ws-fig-small" x={90} y={150}>I</text>
      <text className="ws-fig-small" x={260} y={150}>J</text>
    </svg>
  );
}

/** Triangle ABC with three special lines. Markers: 1 altitude from A, 2 median from B, 3 angle bisector from C. */
function TriangleLines() {
  const A = { x: 170, y: 40 };
  const B = { x: 40, y: 250 };
  const C = { x: 320, y: 250 };
  const H = { x: 170, y: 250 }; // foot of the altitude from A
  const M = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 }; // midpoint of [AC]
  // angle bisector from C meets [AB] at D
  const ca = Math.hypot(A.x - C.x, A.y - C.y);
  const cb = Math.hypot(B.x - C.x, B.y - C.y);
  const k = cb / (ca + cb); // bisector theorem: BD/BA = CB/(CA + CB)
  const D = { x: B.x + k * (A.x - B.x), y: B.y + k * (A.y - B.y) };
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Triangle ABC with the altitude from A, the median from B and the angle bisector from C">
      <polygon className="ws-fig-part" points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} />
      <line className="ws-fig-wire" x1={A.x} y1={A.y} x2={H.x} y2={H.y} />
      <path className="ws-fig-wire" d={`M${H.x} ${H.y - 12} H${H.x + 12} V${H.y}`} fill="none" />
      <line className="ws-fig-wire" x1={B.x} y1={B.y} x2={M.x} y2={M.y} />
      <Ticks x1={A.x} y1={A.y} x2={M.x} y2={M.y} count={1} />
      <Ticks x1={M.x} y1={M.y} x2={C.x} y2={C.y} count={1} />
      <line className="ws-fig-wire" x1={C.x} y1={C.y} x2={D.x} y2={D.y} />
      <text className="ws-fig-small" x={164} y={30}>A</text>
      <text className="ws-fig-small" x={22} y={268}>B</text>
      <text className="ws-fig-small" x={326} y={268}>C</text>
      <Leader x1={192} y1={215} x2={171} y2={215} />
      <Marker n={1} x={205} y={215} />
      <Leader x1={278} y1={130} x2={236} y2={150} />
      <Marker n={2} x={290} y={124} />
      <Leader x1={66} y1={118} x2={124} y2={149} />
      <Marker n={3} x={54} y={112} />
    </svg>
  );
}

export const g8MathFigures: Record<string, FigureDef> = {
  'g8-math-right-triangle': { markers: 3, draw: RightTriangle },
  'g8-math-midpoints': { markers: 0, draw: Midpoints },
  'g8-math-triangle-lines': { markers: 3, draw: TriangleLines },
};
