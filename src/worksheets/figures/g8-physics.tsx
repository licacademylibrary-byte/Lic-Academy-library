// Grade 8 physics diagrams (weight, magnetism). Markers 1…n are in the same order as the question's labels.
import type { FigureDef } from '../figures';
import { Arrow, Leader, Marker } from '../figure-kit';

const NORTH = '#e5484d';
const SOUTH = '#3e7bfa';
const LOAD = '#8a8f98';
const LOAD_EDGE = '#5a5f68';

function Dynamometer() {
  // scale: 0 N at y = 100, 1 N every 20 px; pointer at 3 N (y = 160)
  const ticks = Array.from({ length: 6 }, (_, k) => 100 + 20 * k);
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="A dynamometer (spring balance) holding a load, 4 numbered parts">
      {/* ring */}
      <circle className="ws-fig-wire" cx={175} cy={30} r={12} />
      <line className="ws-fig-wire" x1={175} y1={42} x2={175} y2={50} />
      {/* tube */}
      <rect className="ws-fig-part" x={150} y={50} width={50} height={180} rx={6} />
      {/* spring */}
      <path className="ws-fig-wire" d="M175 52V60L160 66L190 74L160 82L190 90L160 98L190 106L160 114L190 122L160 130L190 138L160 146L175 152V160" />
      {/* pointer and rod */}
      <line className="ws-fig-wire ws-fig-thick" x1={160} y1={160} x2={204} y2={160} />
      <line className="ws-fig-wire" x1={175} y1={160} x2={175} y2={244} />
      {/* scale */}
      {ticks.map((y) => (
        <line key={y} className="ws-fig-wire" x1={204} y1={y} x2={216} y2={y} />
      ))}
      <text className="ws-fig-small" x={222} y={105}>0</text>
      <text className="ws-fig-small" x={222} y={205}>5 N</text>
      {/* hook */}
      <path className="ws-fig-wire" d="M175 244V254A8 8 0 1 1 167 262" />
      {/* load */}
      <rect x={157} y={266} width={36} height={28} rx={3} fill={LOAD} stroke={LOAD_EDGE} strokeWidth={2} />
      <Leader x1={163} y1={30} x2={62} y2={30} /><Marker n={1} x={48} y={30} />
      <Leader x1={162} y1={100} x2={62} y2={100} /><Marker n={2} x={48} y={100} />
      <Leader x1={219} y1={150} x2={300} y2={150} /><Marker n={3} x={314} y={150} />
      <Leader x1={184} y1={256} x2={300} y2={248} /><Marker n={4} x={314} y={246} />
    </svg>
  );
}

function BarMagnet() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="A bar magnet with its magnetic field lines and a compass, 4 numbered parts">
      {/* field lines (outside the magnet they go from the north pole to the south pole) */}
      <path className="ws-fig-wire" d="M120 140C20 -10 340 -10 240 140" />
      <path className="ws-fig-wire" d="M120 145C70 70 290 70 240 145" />
      <path className="ws-fig-wire" d="M120 155C70 230 290 230 240 155" />
      <Arrow x1={170} y1={28} x2={192} y2={28} />
      <Arrow x1={170} y1={89} x2={192} y2={89} />
      <Arrow x1={170} y1={211} x2={192} y2={211} />
      {/* magnet: red half and blue half */}
      <rect x={120} y={135} width={60} height={30} fill={NORTH} />
      <rect x={180} y={135} width={60} height={30} fill={SOUTH} />
      <rect className="ws-fig-wire" x={120} y={135} width={120} height={30} />
      {/* compass below the magnet: its north end (red) points along the field, to the right */}
      <circle className="ws-fig-part" cx={180} cy={258} r={17} />
      <polygon points="180,253 196,258 180,263" fill={NORTH} />
      <polygon points="180,253 164,258 180,263" fill={SOUTH} />
      <Leader x1={124} y1={150} x2={53} y2={150} /><Marker n={1} x={40} y={150} />
      <Leader x1={236} y1={150} x2={307} y2={150} /><Marker n={2} x={320} y={150} />
      <Leader x1={259} y1={66} x2={310} y2={54} /><Marker n={3} x={322} y={50} />
      <Leader x1={198} y1={262} x2={257} y2={268} /><Marker n={4} x={270} y={270} />
    </svg>
  );
}

export const g8PhysicsFigures: Record<string, FigureDef> = {
  'g8-phys-dynamometer': { markers: 4, draw: Dynamometer },
  'g8-phys-bar-magnet': { markers: 4, draw: BarMagnet },
};
