// Grade 9 physics diagrams (distance–time graph, three-pin plug, lever). Markers 1…n are in the same order as the question's labels.
import type { FigureDef } from '../figures';
import { Arrow, Leader, Marker } from '../figure-kit';

const LIVE = '#a0522d';
const NEUTRAL = '#3e7bfa';
const EARTH_GREEN = '#3fa34d';
const EARTH_YELLOW = '#f5d06f';
const LOAD = '#8a8f98';
const LOAD_EDGE = '#5a5f68';
const LINE = '#e0565f';

function DistanceTimeGraph() {
  // origin (50, 260); 28 px per second (0–10 s), 3.5 px per metre (0–60 m)
  // O(0 s, 0 m) → A(4 s, 40 m) → B(6 s, 40 m) → C(10 s, 60 m)
  const xs = [0, 2, 4, 6, 8, 10];
  const ys = [0, 20, 40, 60];
  const X = (t: number) => 50 + 28 * t;
  const Y = (d: number) => 260 - 3.5 * d;
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Distance–time graph: from O to A the distance rises to 40 m in 4 s, from A to B it stays at 40 m until 6 s, from B to C it rises to 60 m at 10 s">
      {xs.slice(1).map((t) => (
        <line key={`gx${t}`} className="ws-fig-normal" x1={X(t)} y1={Y(0)} x2={X(t)} y2={Y(60)} />
      ))}
      {ys.slice(1).map((d) => (
        <line key={`gy${d}`} className="ws-fig-normal" x1={X(0)} y1={Y(d)} x2={X(10)} y2={Y(d)} />
      ))}
      <Arrow x1={X(0)} y1={Y(0)} x2={345} y2={Y(0)} />
      <Arrow x1={X(0)} y1={Y(0)} x2={X(0)} y2={22} />
      {xs.map((t) => (
        <text key={`tx${t}`} className="ws-fig-small" x={X(t)} y={282} textAnchor="middle">{t}</text>
      ))}
      {ys.map((d) => (
        <text key={`ty${d}`} className="ws-fig-small" x={40} y={Y(d) + 6} textAnchor="end">{d}</text>
      ))}
      <text className="ws-fig-small" x={300} y={250}>t (s)</text>
      <text className="ws-fig-small" x={58} y={30}>d (m)</text>
      <polyline points={`${X(0)},${Y(0)} ${X(4)},${Y(40)} ${X(6)},${Y(40)} ${X(10)},${Y(60)}`} fill="none" stroke={LINE} strokeWidth={4} strokeLinejoin="round" />
      <text className="ws-fig-small" x={X(0) + 8} y={Y(0) - 8}>O</text>
      <text className="ws-fig-small" x={X(4) - 8} y={Y(40) - 10}>A</text>
      <text className="ws-fig-small" x={X(6) + 2} y={Y(40) - 10}>B</text>
      <text className="ws-fig-small" x={X(10) - 22} y={Y(60) - 2}>C</text>
    </svg>
  );
}

function ThreePinPlug() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="The inside of a three-pin plug with its cover removed, 4 numbered parts">
      {/* plug body */}
      <rect className="ws-fig-part" x={90} y={30} width={180} height={235} rx={22} />
      {/* cable entering at the bottom, with its grip */}
      <rect className="ws-fig-body" x={164} y={248} width={32} height={48} rx={6} />
      <rect className="ws-fig-wire" x={156} y={236} width={48} height={12} rx={3} />
      {/* earth: green-yellow wire to the top pin */}
      <line x1={180} y1={240} x2={180} y2={80} stroke={EARTH_GREEN} strokeWidth={7} strokeLinecap="round" />
      <line x1={180} y1={240} x2={180} y2={80} stroke={EARTH_YELLOW} strokeWidth={7} strokeDasharray="10 10" />
      <circle className="ws-fig-part" cx={180} cy={72} r={10} />
      {/* neutral: blue wire to the bottom-left pin */}
      <path d="M172 238C150 230 122 222 120 200" fill="none" stroke={NEUTRAL} strokeWidth={7} strokeLinecap="round" />
      <circle className="ws-fig-part" cx={120} cy={190} r={10} />
      {/* live: brown wire to the bottom-right pin, through the fuse */}
      <path d="M188 238C210 230 238 222 240 204" fill="none" stroke={LIVE} strokeWidth={7} strokeLinecap="round" />
      <circle className="ws-fig-part" cx={240} cy={194} r={10} />
      <line className="ws-fig-wire" x1={240} y1={184} x2={240} y2={168} />
      <rect className="ws-fig-yellow" x={229} y={104} width={22} height={64} rx={6} stroke={LOAD_EDGE} strokeWidth={2} />
      <rect className="ws-fig-part" x={229} y={98} width={22} height={10} rx={2} />
      <rect className="ws-fig-part" x={229} y={164} width={22} height={10} rx={2} />
      <Leader x1={176} y1={130} x2={60} y2={84} /><Marker n={1} x={46} y={78} />
      <Leader x1={128} y1={214} x2={60} y2={232} /><Marker n={2} x={46} y={236} />
      <Leader x1={226} y1={226} x2={300} y2={248} /><Marker n={3} x={314} y={252} />
      <Leader x1={253} y1={136} x2={300} y2={120} /><Marker n={4} x={314} y={116} />
    </svg>
  );
}

function Lever() {
  // pivot at x = 110; 120 px per metre: load at 0.5 m (x = 50), effort at 1.5 m (x = 290)
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="A lever on a pivot: a 300 N load 0.5 m from the pivot on one side and an effort F pushing down 1.5 m from the pivot on the other side, 3 numbered parts">
      {/* load */}
      <rect x={20} y={108} width={60} height={38} rx={3} fill={LOAD} stroke={LOAD_EDGE} strokeWidth={2} />
      <text className="ws-fig-small" x={50} y={133} textAnchor="middle">300 N</text>
      {/* bar */}
      <line className="ws-fig-wire ws-fig-thick" x1={14} y1={150} x2={330} y2={150} />
      {/* pivot and ground */}
      <polygon className="ws-fig-part" points="110,154 92,190 128,190" />
      <line className="ws-fig-wire" x1={60} y1={190} x2={160} y2={190} />
      {/* effort */}
      <Arrow x1={290} y1={62} x2={290} y2={146} />
      <text className="ws-fig-small" x={268} y={84}>F</text>
      {/* distances */}
      <line className="ws-fig-wire" x1={50} y1={218} x2={110} y2={218} />
      <line className="ws-fig-wire" x1={50} y1={210} x2={50} y2={226} />
      <line className="ws-fig-wire" x1={110} y1={210} x2={110} y2={226} />
      <text className="ws-fig-small" x={80} y={246} textAnchor="middle">0.5 m</text>
      <line className="ws-fig-wire" x1={110} y1={218} x2={290} y2={218} />
      <line className="ws-fig-wire" x1={290} y1={210} x2={290} y2={226} />
      <text className="ws-fig-small" x={200} y={246} textAnchor="middle">1.5 m</text>
      <Leader x1={121} y1={172} x2={158} y2={172} /><Marker n={1} x={172} y={172} />
      <Leader x1={50} y1={106} x2={50} y2={62} /><Marker n={2} x={50} y={48} />
      <Leader x1={294} y1={100} x2={318} y2={66} /><Marker n={3} x={326} y={54} />
    </svg>
  );
}

export const g9PhysicsFigures: Record<string, FigureDef> = {
  'g9-phys-distance-time': { markers: 0, draw: DistanceTimeGraph },
  'g9-phys-plug': { markers: 4, draw: ThreePinPlug },
  'g9-phys-lever': { markers: 3, draw: Lever },
};
