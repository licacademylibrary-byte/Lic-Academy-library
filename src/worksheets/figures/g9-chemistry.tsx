// Grade 9 Chemistry diagrams: the dot-and-cross diagram of a water molecule, the electrolysis of copper(II) chloride, and a fractionating column.
import type { FigureDef } from '../figures';
import { Arrow, Cell, Leader, Marker } from '../figure-kit';

function Cross({ x, y }: { x: number; y: number }) {
  return <path className="ws-fig-wire" strokeWidth={2.5} d={`M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10`} />;
}

function Dot({ x, y }: { x: number; y: number }) {
  return <circle className="ws-fig-dot" cx={x} cy={y} r={4.5} />;
}

function WaterDotCross() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Dot-and-cross diagram of a water molecule, H2O, with 4 numbered parts">
      <text className="ws-fig-small" x={180} y={24} textAnchor="middle">● from O   × from H</text>
      <circle className="ws-fig-orbit" cx={180} cy={130} r={60} />
      <circle className="ws-fig-orbit" cx={118} cy={180} r={38} />
      <circle className="ws-fig-orbit" cx={242} cy={180} r={38} />
      <text className="ws-fig-small" x={180} y={146} textAnchor="middle" style={{ fontSize: 30 }}>O</text>
      <text className="ws-fig-small" x={108} y={196} textAnchor="middle" style={{ fontSize: 24 }}>H</text>
      <text className="ws-fig-small" x={252} y={196} textAnchor="middle" style={{ fontSize: 24 }}>H</text>
      {/* lone pairs on O */}
      <Dot x={148} y={93} /><Dot x={160} y={84} />
      <Dot x={200} y={84} /><Dot x={212} y={93} />
      {/* shared pairs */}
      <Dot x={144} y={167} /><Cross x={137} y={157} />
      <Dot x={216} y={167} /><Cross x={223} y={157} />
      <Leader x1={156} y1={80} x2={72} y2={40} /><Marker n={1} x={60} y={34} />
      <Leader x1={232} y1={100} x2={298} y2={52} /><Marker n={2} x={310} y={42} />
      <Leader x1={104} y1={214} x2={62} y2={256} /><Marker n={3} x={52} y={266} />
      <Leader x1={225} y1={170} x2={292} y2={254} /><Marker n={4} x={302} y={266} />
    </svg>
  );
}

function CopperChlorideCell() {
  const bubbles: [number, number][] = [[124, 150], [120, 125], [125, 100], [121, 178], [126, 200]];
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Electrolysis of copper(II) chloride solution with two graphite electrodes and a battery, 4 numbered parts">
      <path d="M82 130V250H278V130Z" fill="#4fa3c7" opacity={0.55} />
      <path className="ws-fig-wire" d="M80 105V252H280V105" />
      <rect x={130} y={80} width={14} height={150} fill="#6b7280" stroke="#374151" strokeWidth={1.5} />
      <rect x={216} y={80} width={14} height={150} fill="#6b7280" stroke="#374151" strokeWidth={1.5} />
      <rect className="ws-fig-brown" x={213} y={135} width={20} height={95} rx={3} />
      {bubbles.map(([x, y]) => <circle key={`b${y}`} className="ws-fig-part" strokeWidth={1.5} cx={x} cy={y} r={4} />)}
      <path className="ws-fig-wire" d="M137 80V55H174M186 55H223V80" />
      <Cell x={180} y={55} />
      <Leader x1={130} y1={110} x2={52} y2={92} /><Marker n={1} x={40} y={90} />
      <Leader x1={230} y1={110} x2={308} y2={92} /><Marker n={2} x={320} y={90} />
      <Leader x1={262} y1={215} x2={308} y2={262} /><Marker n={3} x={318} y={272} />
      <Leader x1={188} y1={44} x2={206} y2={28} /><Marker n={4} x={215} y={18} />
    </svg>
  );
}

const LEVELS = [62, 106, 150, 194, 238];

function FractionatingColumn() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="A fractionating column separating crude oil into fractions, 5 numbered outlets">
      <rect className="ws-fig-body" x={140} y={40} width={90} height={225} rx={10} />
      {[84, 128, 172, 216].map((y) => <line key={`t${y}`} className="ws-fig-wire" strokeWidth={2} x1={140} y1={y} x2={230} y2={y} />)}
      {LEVELS.map((y) => <Arrow key={`o${y}`} x1={230} y1={y} x2={290} y2={y} />)}
      {LEVELS.map((y, i) => <Marker key={`m${y}`} n={i + 1} x={312} y={y} />)}
      <Arrow x1={30} y1={250} x2={138} y2={250} />
      <text className="ws-fig-small" x={20} y={218}>heated</text>
      <text className="ws-fig-small" x={20} y={238}>crude oil</text>
      <text className="ws-fig-small" x={120} y={60} textAnchor="end">cool</text>
      <text className="ws-fig-small" x={120} y={190} textAnchor="end">hot</text>
    </svg>
  );
}

export const g9ChemistryFigures: Record<string, FigureDef> = {
  'g9-chem-water-dot-cross': { markers: 4, draw: WaterDotCross },
  'g9-chem-copper-chloride-cell': { markers: 4, draw: CopperChlorideCell },
  'g9-chem-fractionating-column': { markers: 5, draw: FractionatingColumn },
};
