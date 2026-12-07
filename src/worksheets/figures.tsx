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
    default:
      return null;
  }
}
