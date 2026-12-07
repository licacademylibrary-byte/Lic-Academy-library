// Simple diagrams for "label the figure" questions. Markers 1…n are in the same order as the question's labels.
import type { FigureId } from './types';

function Marker({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g className="ws-fig-marker">
      <circle cx={x} cy={y} r={13} />
      <text x={x} y={y + 5} textAnchor="middle">{n}</text>
    </g>
  );
}

function Leader({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line className="ws-fig-leader" x1={x1} y1={y1} x2={x2} y2={y2} />;
}

function Digestive() {
  return (
    <svg viewBox="0 0 360 420" role="img" aria-label="Diagram of the human digestive system with 7 numbered parts">
      {/* body outline */}
      <path className="ws-fig-body" d="M180 18c-26 0-44 20-44 46s18 44 44 44 44-18 44-44-18-46-44-46Zm-70 108c-22 8-34 26-36 52l-8 180c0 18 10 30 26 30h176c16 0 26-12 26-30l-8-180c-2-26-14-44-36-52Z" />
      {/* mouth */}
      <path className="ws-fig-organ ws-fig-pink" d="M166 84q14 10 28 0" strokeWidth="5" fill="none" />
      {/* oesophagus */}
      <path className="ws-fig-tube" d="M180 92v80" />
      {/* liver */}
      <path className="ws-fig-organ ws-fig-brown" d="M120 168c30-14 80-12 92 4 4 14-8 28-34 32-30 4-58 0-66-12-4-8 0-18 8-24Z" />
      {/* stomach */}
      <path className="ws-fig-organ ws-fig-pink" d="M182 170c22-6 48 6 52 30 4 26-14 46-40 44-14-1-20-10-18-20 2-12 14-14 18-24 2-8-6-14-14-16Z" />
      {/* pancreas */}
      <path className="ws-fig-organ ws-fig-yellow" d="M150 236c20-6 52-6 72 0 4 6-2 12-10 12-20 0-40 2-58 0-8 0-10-8-4-12Z" />
      {/* large intestine (frame) */}
      <path className="ws-fig-gut-large" d="M122 352V262c0-8 6-12 14-12h88c8 0 14 4 14 12v90" />
      {/* small intestine (coils) */}
      <path className="ws-fig-gut-small" d="M150 270c20 0 40 0 60 0M146 284c24 0 44 0 68 0M150 298c20 0 40 0 60 0M146 312c24 0 44 0 68 0M150 326c20 0 40 0 60 0" />
      <path className="ws-fig-tube" d="M180 352v22" />
      <Leader x1={194} y1={84} x2={286} y2={70} /><Marker n={1} x={300} y={70} />
      <Leader x1={180} y1={130} x2={72} y2={128} /><Marker n={2} x={58} y={128} />
      <Leader x1={130} y1={184} x2={58} y2={190} /><Marker n={3} x={44} y={190} />
      <Leader x1={226} y1={206} x2={300} y2={190} /><Marker n={4} x={314} y={190} />
      <Leader x1={210} y1={242} x2={300} y2={250} /><Marker n={5} x={314} y={250} />
      <Leader x1={180} y1={298} x2={300} y2={310} /><Marker n={6} x={314} y={310} />
      <Leader x1={124} y1={320} x2={58} y2={320} /><Marker n={7} x={44} y={320} />
    </svg>
  );
}

function Lamp({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle className="ws-fig-part" cx={x} cy={y} r={16} />
      <path className="ws-fig-wire" d={`M${x - 11} ${y - 11}l22 22M${x + 11} ${y - 11}l-22 22`} />
    </g>
  );
}

function Cell({ x, y }: { x: number; y: number }) {
  // vertical wire broken by a cell: long line (+) on the left, short line (−) on the right (horizontal cell)
  return (
    <g>
      <line className="ws-fig-wire ws-fig-thick" x1={x - 6} y1={y - 20} x2={x - 6} y2={y + 20} />
      <line className="ws-fig-wire ws-fig-thick" x1={x + 6} y1={y - 10} x2={x + 6} y2={y + 10} />
      <text className="ws-fig-small" x={x - 20} y={y - 22}>+</text>
      <text className="ws-fig-small" x={x + 12} y={y - 14}>−</text>
    </g>
  );
}

function SwitchSym({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle className="ws-fig-dot" cx={x - 18} cy={y} r={4} />
      <circle className="ws-fig-dot" cx={x + 18} cy={y} r={4} />
      <line className="ws-fig-wire" x1={x - 18} y1={y} x2={x + 14} y2={y - 16} />
    </g>
  );
}

function CircuitSeries() {
  return (
    <svg viewBox="0 0 360 260" role="img" aria-label="Circuit diagram with a battery, a switch and a lamp, 4 numbered parts">
      {/* loop: top wire with cell, right side switch, bottom lamp */}
      <path className="ws-fig-wire" d="M60 60H174M186 60H300V112M300 148V200H196M164 200H60V60" />
      <Cell x={180} y={60} />
      <g transform="rotate(90 300 130)"><SwitchSym x={300} y={130} /></g>
      <Lamp x={180} y={200} />
      <Leader x1={180} y1={40} x2={180} y2={22} /><Marker n={1} x={180} y={14} />
      <Leader x1={312} y1={130} x2={334} y2={130} /><Marker n={2} x={344} y={130} />
      <Leader x1={180} y1={216} x2={180} y2={236} /><Marker n={3} x={180} y={246} />
      <Leader x1={60} y1={130} x2={30} y2={130} /><Marker n={4} x={20} y={130} />
    </svg>
  );
}

function CircuitParallel() {
  return (
    <svg viewBox="0 0 380 280" role="img" aria-label="Parallel circuit with a battery, a main switch and two lamps on separate branches, 4 numbered parts">
      <path className="ws-fig-wire" d="M50 50H124M136 50H190M226 50H300V250H50V50M300 150H50" />
      <Cell x={130} y={50} />
      <SwitchSym x={208} y={50} />
      {/* lamps sit on the two horizontal branches */}
      <rect className="ws-fig-gap" x={159} y={134} width={42} height={32} />
      <rect className="ws-fig-gap" x={159} y={234} width={42} height={32} />
      <Lamp x={180} y={150} />
      <Lamp x={180} y={250} />
      <Leader x1={130} y1={30} x2={130} y2={18} /><Marker n={1} x={130} y={12} />
      <Leader x1={210} y1={34} x2={240} y2={18} /><Marker n={2} x={252} y={14} />
      <Leader x1={196} y1={150} x2={340} y2={150} /><Marker n={3} x={352} y={150} />
      <Leader x1={196} y1={250} x2={340} y2={250} /><Marker n={4} x={352} y={250} />
    </svg>
  );
}

function Filtration() {
  return (
    <svg viewBox="0 0 320 340" role="img" aria-label="Filtration set-up: funnel with filter paper above a beaker, 4 numbered parts">
      {/* funnel */}
      <path className="ws-fig-part" d="M90 40h140l-56 96v60h-28v-60Z" />
      {/* filter paper cone */}
      <path className="ws-fig-paper" d="M102 48h116l-58 82Z" />
      {/* residue (mud) */}
      <path className="ws-fig-mud" d="M138 100h44l-22 30Z" />
      {/* beaker */}
      <path className="ws-fig-part" d="M100 220v100h120V220" />
      <path className="ws-fig-water" d="M102 280h116v38H102Z" />
      <path className="ws-fig-drop" d="M160 200v8M160 220v8M160 240v8" />
      <Leader x1={200} y1={66} x2={268} y2={60} /><Marker n={1} x={282} y={60} />
      <Leader x1={196} y1={150} x2={268} y2={150} /><Marker n={2} x={282} y={150} />
      <Leader x1={150} y1={112} x2={52} y2={112} /><Marker n={3} x={38} y={112} />
      <Leader x1={130} y1={298} x2={52} y2={298} /><Marker n={4} x={38} y={298} />
    </svg>
  );
}

function Arrow({ x1, y1, x2, y2, cls = 'ws-fig-arrow' }: { x1: number; y1: number; x2: number; y2: number; cls?: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 10;
  const p1 = `${x2 - h * Math.cos(a - 0.45)},${y2 - h * Math.sin(a - 0.45)}`;
  const p2 = `${x2 - h * Math.cos(a + 0.45)},${y2 - h * Math.sin(a + 0.45)}`;
  return (
    <g className={cls}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <polygon points={`${x2},${y2} ${p1} ${p2}`} />
    </g>
  );
}

function WaterCycle() {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label="The water cycle with 4 numbered stages">
      <circle className="ws-fig-sun" cx={50} cy={46} r={24} />
      <path className="ws-fig-cloud" d="M214 74c0-16 14-28 30-26 6-14 26-20 40-10 14-6 32 4 32 20 14 2 22 12 22 22 0 12-10 20-22 20H232c-14 0-24-8-24-18 0-4 2-6 6-8Z" />
      <path className="ws-fig-sea" d="M0 232q25-8 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0V300H0Z" />
      <path className="ws-fig-land" d="M220 300l70-150 40 50 30-30 40 130Z" />
      <Arrow x1={70} y1={220} x2={70} y2={150} />
      <Arrow x1={110} y1={220} x2={110} y2={150} />
      <Arrow x1={140} y1={130} x2={204} y2={90} />
      <path className="ws-fig-rain" d="M250 118l-6 16M272 118l-6 16M294 118l-6 16M316 118l-6 16M260 144l-6 16M282 144l-6 16M304 144l-6 16" />
      <Arrow x1={290} y1={200} x2={226} y2={240} />
      <Leader x1={90} y1={186} x2={30} y2={186} /><Marker n={1} x={18} y={186} />
      <Leader x1={268} y1={46} x2={268} y2={22} /><Marker n={2} x={268} y={14} />
      <Leader x1={318} y1={136} x2={372} y2={120} /><Marker n={3} x={384} y={116} />
      <Leader x1={120} y1={262} x2={120} y2={262} /><Marker n={4} x={120} y={268} />
    </svg>
  );
}

function Respiratory() {
  return (
    <svg viewBox="0 0 360 380" role="img" aria-label="The human respiratory system with 4 numbered parts">
      <path className="ws-fig-lung" d="M160 150c-10-8-30-8-50 10-30 30-44 90-40 150 2 18 16 24 34 18l56-24c6-4 8-10 8-18V168c0-8-2-14-8-18Z" />
      <path className="ws-fig-lung" d="M200 150c10-8 30-8 50 10 30 30 44 90 40 150-2 18-16 24-34 18l-56-24c-6-4-8-10-8-18V168c0-8 2-14 8-18Z" />
      <path className="ws-fig-airway" d="M180 30v130M180 160l-34 36M146 196l-14 30M146 196l-26 18M180 160l34 36M214 196l14 30M214 196l26 18" />
      <path className="ws-fig-trachea-rings" d="M172 50h16M172 66h16M172 82h16M172 98h16M172 114h16M172 130h16" />
      <path className="ws-fig-diaphragm" d="M50 352q130-70 260 0" />
      <Leader x1={188} y1={90} x2={286} y2={80} /><Marker n={1} x={300} y={80} />
      <Leader x1={160} y1={176} x2={60} y2={130} /><Marker n={2} x={46} y={124} />
      <Leader x1={268} y1={260} x2={324} y2={240} /><Marker n={3} x={338} y={236} />
      <Leader x1={100} y1={330} x2={40} y2={300} /><Marker n={4} x={28} y={294} />
    </svg>
  );
}

function Reflection() {
  return (
    <svg viewBox="0 0 380 260" role="img" aria-label="Reflection of a light ray on a plane mirror with 4 numbered parts">
      <line className="ws-fig-wire ws-fig-thick" x1={40} y1={200} x2={340} y2={200} />
      <path className="ws-fig-hatch" d="M50 200l-14 18M80 200l-14 18M110 200l-14 18M140 200l-14 18M170 200l-14 18M200 200l-14 18M230 200l-14 18M260 200l-14 18M290 200l-14 18M320 200l-14 18" />
      <line className="ws-fig-normal" x1={190} y1={40} x2={190} y2={200} />
      <Arrow x1={70} y1={60} x2={186} y2={196} cls="ws-fig-ray" />
      <Arrow x1={190} y1={200} x2={310} y2={60} cls="ws-fig-ray" />
      <Leader x1={110} y1={108} x2={44} y2={108} /><Marker n={1} x={30} y={108} />
      <Leader x1={270} y1={108} x2={336} y2={108} /><Marker n={2} x={350} y={108} />
      <Leader x1={190} y1={52} x2={230} y2={26} /><Marker n={3} x={244} y={20} />
      <Leader x1={300} y1={210} x2={330} y2={236} /><Marker n={4} x={342} y={242} />
    </svg>
  );
}

function Neuron() {
  return (
    <svg viewBox="0 0 420 220" role="img" aria-label="A nerve cell (neurone) with 4 numbered parts">
      <path className="ws-fig-dendrite" d="M74 92l-30-34M54 70l-22 4M66 124l-34 30M46 142l-4 24M92 78l-4-44M90 50l18-18M98 140l6 40" />
      <circle className="ws-fig-neuron" cx={90} cy={110} r={30} />
      <circle className="ws-fig-nucleus" cx={88} cy={108} r={10} />
      <line className="ws-fig-axon" x1={120} y1={110} x2={340} y2={110} />
      <rect className="ws-fig-myelin" x={140} y={101} width={40} height={18} rx={9} />
      <rect className="ws-fig-myelin" x={190} y={101} width={40} height={18} rx={9} />
      <rect className="ws-fig-myelin" x={240} y={101} width={40} height={18} rx={9} />
      <rect className="ws-fig-myelin" x={290} y={101} width={40} height={18} rx={9} />
      <path className="ws-fig-dendrite" d="M340 110l30-28M340 110l36 0M340 110l30 28" />
      <circle className="ws-fig-dot" cx={370} cy={82} r={4} /><circle className="ws-fig-dot" cx={376} cy={110} r={4} /><circle className="ws-fig-dot" cx={370} cy={138} r={4} />
      <Leader x1={46} y1={60} x2={24} y2={30} /><Marker n={1} x={20} y={20} />
      <Leader x1={100} y1={136} x2={130} y2={184} /><Marker n={2} x={136} y={196} />
      <Leader x1={235} y1={120} x2={235} y2={180} /><Marker n={3} x={235} y={194} />
      <Leader x1={374} y1={92} x2={392} y2={44} /><Marker n={4} x={396} y={30} />
    </svg>
  );
}

function Meter({ x, y, letter }: { x: number; y: number; letter: string }) {
  return (
    <g>
      <circle className="ws-fig-part" cx={x} cy={y} r={17} />
      <text className="ws-fig-small" x={x} y={y + 6} textAnchor="middle">{letter}</text>
    </g>
  );
}

function CircuitMeters() {
  return (
    <svg viewBox="0 0 380 300" role="img" aria-label="Circuit with a battery, an ammeter, a resistor and a voltmeter, 4 numbered parts">
      <path className="ws-fig-wire" d="M60 50H184M196 50H300V113M300 147V190H222M158 190H60V50M130 190V250H173M207 250H250V190" />
      <Cell x={190} y={50} />
      <Meter x={300} y={130} letter="A" />
      <rect className="ws-fig-part" x={158} y={178} width={64} height={24} />
      <Meter x={190} y={250} letter="V" />
      <Leader x1={200} y1={36} x2={236} y2={22} /><Marker n={1} x={250} y={18} />
      <Leader x1={317} y1={130} x2={342} y2={130} /><Marker n={2} x={354} y={130} />
      <Leader x1={190} y1={178} x2={190} y2={150} /><Marker n={3} x={190} y={140} />
      <Leader x1={207} y1={258} x2={300} y2={272} /><Marker n={4} x={314} y={274} />
    </svg>
  );
}

function Atom() {
  return (
    <svg viewBox="0 0 320 300" role="img" aria-label="Model of an atom with 3 numbered parts">
      <circle className="ws-fig-orbit" cx={160} cy={150} r={62} />
      <circle className="ws-fig-orbit" cx={160} cy={150} r={112} />
      <circle className="ws-fig-proton" cx={152} cy={144} r={9} />
      <circle className="ws-fig-neutron" cx={168} cy={144} r={9} />
      <circle className="ws-fig-neutron" cx={152} cy={158} r={9} />
      <circle className="ws-fig-proton" cx={168} cy={158} r={9} />
      <circle className="ws-fig-electron" cx={222} cy={150} r={7} />
      <circle className="ws-fig-electron" cx={98} cy={150} r={7} />
      <circle className="ws-fig-electron" cx={160} cy={38} r={7} />
      <circle className="ws-fig-electron" cx={81} cy={229} r={7} />
      <Leader x1={152} y1={144} x2={40} y2={60} /><Marker n={1} x={30} y={52} />
      <Leader x1={167} y1={38} x2={268} y2={30} /><Marker n={2} x={282} y={28} />
      <Leader x1={239} y1={229} x2={282} y2={270} /><Marker n={3} x={292} y={280} />
    </svg>
  );
}

export function Figure({ id }: { id: FigureId }) {
  switch (id) {
    case 'digestive':
      return <Digestive />;
    case 'circuit-series':
      return <CircuitSeries />;
    case 'circuit-parallel':
      return <CircuitParallel />;
    case 'filtration':
      return <Filtration />;
    case 'water-cycle':
      return <WaterCycle />;
    case 'respiratory':
      return <Respiratory />;
    case 'reflection':
      return <Reflection />;
    case 'neuron':
      return <Neuron />;
    case 'circuit-meters':
      return <CircuitMeters />;
    case 'atom':
      return <Atom />;
    default:
      return null;
  }
}
