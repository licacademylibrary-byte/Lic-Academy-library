// Grade 7 Chemistry diagrams: particles in the three states, and a heating curve of pure water.
import type { FigureDef } from '../figures';
import { Leader, Marker } from '../figure-kit';

const P = { fill: '#5b9bd5', stroke: '#2f6aa3', strokeWidth: 1.5 };

function Dot({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={9} {...P} />;
}

const SOLID: [number, number][] = [];
for (const y of [190, 171, 152, 133]) for (const x of [27, 46, 65, 84, 103]) SOLID.push([x, y]);

const LIQUID: [number, number][] = [
  [142, 190], [161, 191], [180, 189], [199, 191], [218, 190],
  [150, 172], [170, 174], [189, 171], [209, 173],
  [143, 155], [163, 156], [198, 154], [219, 157],
];

const GAS: [number, number][] = [
  [265, 98], [322, 92], [292, 140], [330, 172], [262, 180], [305, 196],
];

function ParticleStates() {
  return (
    <svg viewBox="0 0 360 230" role="img" aria-label="Particles in three closed boxes showing the three states of matter, 3 numbered boxes">
      <rect className="ws-fig-part" x={15} y={80} width={100} height={124} rx={4} />
      <rect className="ws-fig-part" x={130} y={80} width={100} height={124} rx={4} />
      <rect className="ws-fig-part" x={245} y={80} width={100} height={124} rx={4} />
      {SOLID.map(([x, y]) => <Dot key={`s${x}-${y}`} x={x} y={y} />)}
      {LIQUID.map(([x, y]) => <Dot key={`l${x}-${y}`} x={x} y={y} />)}
      {GAS.map(([x, y]) => <Dot key={`g${x}-${y}`} x={x} y={y} />)}
      {/* motion trails for the gas particles */}
      <path className="ws-fig-normal" d="M252 110l-10 10M336 104l6 -8M280 128l-10 -8M318 184l-8 -6M272 168l-6 -8M292 196l-14 0" />
      <Leader x1={65} y1={80} x2={65} y2={53} /><Marker n={1} x={65} y={40} />
      <Leader x1={180} y1={80} x2={180} y2={53} /><Marker n={2} x={180} y={40} />
      <Leader x1={295} y1={80} x2={295} y2={53} /><Marker n={3} x={295} y={40} />
    </svg>
  );
}

function HeatingCurve() {
  return (
    <svg viewBox="0 0 360 280" role="img" aria-label="Heating curve of pure water: temperature against time, with 4 numbered parts">
      {/* axes */}
      <path className="ws-fig-wire" d="M70 20V250H340" />
      <text className="ws-fig-small" x={78} y={24}>Temperature (°C)</text>
      <text className="ws-fig-small" x={340} y={272} textAnchor="end">Time</text>
      {/* guide lines */}
      <line className="ws-fig-normal" x1={70} y1={195} x2={120} y2={195} />
      <line className="ws-fig-normal" x1={70} y1={75} x2={240} y2={75} />
      <text className="ws-fig-small" x={62} y={200} textAnchor="end">0</text>
      <text className="ws-fig-small" x={62} y={80} textAnchor="end">100</text>
      {/* curve */}
      <path className="ws-fig-wire ws-fig-thick" d="M80 232L120 195H180L240 75H320" />
      <Leader x1={102} y1={215} x2={130} y2={229} /><Marker n={1} x={140} y={235} />
      <Leader x1={150} y1={192} x2={150} y2={173} /><Marker n={2} x={150} y={160} />
      <Leader x1={212} y1={136} x2={240} y2={152} /><Marker n={3} x={250} y={160} />
      <Leader x1={280} y1={78} x2={280} y2={97} /><Marker n={4} x={280} y={110} />
    </svg>
  );
}

export const g7ChemistryFigures: Record<string, FigureDef> = {
  'g7-chem-particle-states': { markers: 3, draw: ParticleStates },
  'g7-chem-heating-curve': { markers: 4, draw: HeatingCurve },
};
