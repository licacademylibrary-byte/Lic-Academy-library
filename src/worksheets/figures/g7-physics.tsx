// Grade 7 physics diagrams (measurement, forces, heat). Markers 1…n are in the same order as the question's labels.
import type { FigureDef } from '../figures';
import { Arrow, Leader, Marker } from '../figure-kit';

const LIQUID = '#e5484d';
const STONE = '#8a8f98';
const STONE_EDGE = '#5a5f68';

function Thermometer() {
  // scale: 0 °C at y = 220, 100 °C at y = 40 (1.8 px per degree); liquid at 25 °C
  const ticks = Array.from({ length: 11 }, (_, k) => 220 - 18 * k);
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Liquid-in-glass thermometer with a Celsius scale, 3 numbered parts">
      <rect className="ws-fig-part" x={138} y={24} width={24} height={216} rx={12} />
      <circle className="ws-fig-part" cx={150} cy={256} r={20} />
      <rect className="ws-fig-gap" x={141} y={226} width={18} height={20} />
      <circle cx={150} cy={256} r={14} fill={LIQUID} />
      <rect x={147} y={175} width={6} height={72} fill={LIQUID} />
      <line className="ws-fig-normal" x1={150} y1={40} x2={150} y2={172} />
      {ticks.map((y, k) => (
        <line key={y} className="ws-fig-wire" x1={166} y1={y} x2={k % 5 === 0 ? 182 : 174} y2={y} />
      ))}
      <text className="ws-fig-small" x={188} y={225}>0</text>
      <text className="ws-fig-small" x={188} y={135}>50</text>
      <text className="ws-fig-small" x={188} y={45}>100 °C</text>
      <Leader x1={130} y1={256} x2={62} y2={256} /><Marker n={1} x={48} y={256} />
      <Leader x1={148} y1={80} x2={62} y2={80} /><Marker n={2} x={48} y={80} />
      <Leader x1={216} y1={130} x2={300} y2={150} /><Marker n={3} x={314} y={152} />
    </svg>
  );
}

function Displacement() {
  const ticks = Array.from({ length: 9 }, (_, k) => 250 - 25 * k);
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Graduated cylinder with water and a stone measured by displacement, 4 numbered parts">
      {/* water: concave meniscus, edges higher than the middle */}
      <path className="ws-fig-water" d="M122 136Q160 152 198 136V258H122Z" />
      <path className="ws-fig-wire" d="M122 136Q160 152 198 136" />
      {/* stone */}
      <path d="M138 256l6-20 18-8 16 6 8 14-4 8Z" fill={STONE} stroke={STONE_EDGE} strokeWidth={2} />
      {/* cylinder walls and base */}
      <path className="ws-fig-wire" d="M120 30V260H200V30" />
      <path className="ws-fig-wire ws-fig-thick" d="M100 262H220" />
      {ticks.map((y, k) => (
        <line key={y} className="ws-fig-wire" x1={122} y1={y} x2={k % 2 === 0 ? 136 : 130} y2={y} />
      ))}
      <text className="ws-fig-small" x={70} y={55}>mL</text>
      <Leader x1={200} y1={70} x2={286} y2={60} /><Marker n={1} x={300} y={60} />
      <Leader x1={185} y1={190} x2={286} y2={190} /><Marker n={2} x={300} y={190} />
      <Leader x1={172} y1={244} x2={286} y2={250} /><Marker n={3} x={300} y={250} />
      <Leader x1={160} y1={144} x2={286} y2={124} /><Marker n={4} x={300} y={122} />
    </svg>
  );
}

function ForceArrow() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="A box pulled by a force drawn as an arrow, with a scale, 4 numbered parts">
      <line className="ws-fig-wire" x1={30} y1={230} x2={210} y2={230} />
      <rect className="ws-fig-part" x={60} y={150} width={100} height={80} />
      <Arrow x1={160} y1={170} x2={300} y2={170} />
      <line className="ws-fig-normal" x1={306} y1={170} x2={350} y2={170} />
      <circle className="ws-fig-dot" cx={160} cy={170} r={5} />
      <text className="ws-fig-small" x={222} y={162}>F</text>
      {/* length of the arrow */}
      <path className="ws-fig-wire" d="M160 128V140M300 128V140M160 134H300" />
      <text className="ws-fig-small" x={20} y={290}>Scale: 1 cm ↔ 10 N</text>
      <Leader x1={163} y1={175} x2={196} y2={258} /><Marker n={1} x={202} y={270} />
      <Leader x1={296} y1={176} x2={300} y2={222} /><Marker n={2} x={300} y={236} />
      <Leader x1={334} y1={166} x2={334} y2={112} /><Marker n={3} x={334} y={98} />
      <Leader x1={230} y1={128} x2={230} y2={104} /><Marker n={4} x={230} y={90} />
    </svg>
  );
}

export const g7PhysicsFigures: Record<string, FigureDef> = {
  'g7-phys-thermometer': { markers: 3, draw: Thermometer },
  'g7-phys-displacement': { markers: 4, draw: Displacement },
  'g7-phys-force-arrow': { markers: 4, draw: ForceArrow },
};
