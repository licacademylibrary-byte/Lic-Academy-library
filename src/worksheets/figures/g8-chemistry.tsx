// Grade 8 Chemistry diagrams: electron shells of a sodium atom, the first 20 elements of the periodic table, and a rusting experiment.
import type { FigureDef } from '../figures';
import { Leader, Marker } from '../figure-kit';

const CX = 180;
const CY = 150;

function polar(r: number, deg: number): [number, number] {
  const a = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
}

function ElectronShells() {
  const first = [90, 270].map((d) => polar(45, d));
  const second = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((d) => polar(80, d));
  const outer = polar(115, 0);
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Electron shells of a sodium atom (2, 8, 1), with 4 numbered parts">
      <circle className="ws-fig-orbit" cx={CX} cy={CY} r={45} />
      <circle className="ws-fig-orbit" cx={CX} cy={CY} r={80} />
      <circle className="ws-fig-orbit" cx={CX} cy={CY} r={115} />
      <circle className="ws-fig-proton" cx={CX} cy={CY} r={20} />
      <text x={CX} y={CY + 5} textAnchor="middle" fill="#ffffff" fontSize={13} fontWeight={800} fontFamily="system-ui, sans-serif">11+</text>
      {first.map(([x, y]) => <circle key={`a${x}-${y}`} className="ws-fig-electron" cx={x} cy={y} r={7} />)}
      {second.map(([x, y]) => <circle key={`b${x}-${y}`} className="ws-fig-electron" cx={x} cy={y} r={7} />)}
      <circle className="ws-fig-electron" cx={outer[0]} cy={outer[1]} r={7} />
      <Leader x1={166} y1={137} x2={60} y2={50} /><Marker n={1} x={50} y={40} />
      <Leader x1={148} y1={182} x2={56} y2={256} /><Marker n={2} x={46} y={266} />
      <Leader x1={237} y1={93} x2={300} y2={42} /><Marker n={3} x={310} y={32} />
      <Leader x1={300} y1={160} x2={322} y2={246} /><Marker n={4} x={326} y={262} />
    </svg>
  );
}

const ROWS: (string | null)[][] = [
  ['H', null, null, null, null, null, null, 'He'],
  ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'],
  ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'],
  ['K', 'Ca', null, null, null, null, null, null],
];
const METALS = new Set(['Li', 'Be', 'Na', 'Mg', 'Al', 'K', 'Ca']);
const X0 = 36;
const Y0 = 60;
const W = 36;
const H = 34;

function PeriodicGrid() {
  return (
    <svg viewBox="0 0 360 270" role="img" aria-label="The first 20 elements of the periodic table in 4 periods and 8 groups, metals shaded, with 4 numbered parts">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((g) => (
        <text key={`g${g}`} className="ws-fig-small" x={X0 + W * (g - 1) + W / 2} y={Y0 - 8} textAnchor="middle">{g}</text>
      ))}
      {[1, 2, 3, 4].map((p) => (
        <text key={`p${p}`} className="ws-fig-small" x={X0 - 12} y={Y0 + H * (p - 1) + 23} textAnchor="middle">{p}</text>
      ))}
      {ROWS.map((row, r) =>
        row.map((sym, c) => {
          if (!sym) return null;
          const x = X0 + W * c;
          const y = Y0 + H * r;
          const metal = METALS.has(sym);
          return (
            <g key={sym}>
              <rect x={x} y={y} width={W} height={H} className={metal ? 'ws-fig-yellow' : 'ws-fig-body'} stroke={metal ? '#b8902a' : undefined} strokeWidth={metal ? 2 : undefined} />
              <text x={x + W / 2} y={y + 23} textAnchor="middle" fontSize={15} fontWeight={800} fontFamily="system-ui, sans-serif" className={metal ? undefined : 'ws-fig-small'} fill={metal ? '#1f2937' : undefined} style={metal ? undefined : { fontSize: 15 }}>{sym}</text>
            </g>
          );
        }),
      )}
      {/* period 2 */}
      <rect className="ws-fig-normal" fill="none" x={X0 - 3} y={Y0 + H - 3} width={W * 8 + 6} height={H + 6} rx={4} />
      <Leader x1={180} y1={Y0 + H - 3} x2={180} y2={89} /><Marker n={1} x={180} y={76} />
      {/* alkali metals */}
      <rect className="ws-fig-normal" fill="none" x={X0 + 3} y={Y0 + H + 3} width={W - 6} height={H * 3 - 6} rx={4} />
      <Leader x1={X0 + W / 2} y1={Y0 + H * 4 - 3} x2={X0 + W / 2} y2={232} /><Marker n={2} x={X0 + W / 2} y={245} />
      {/* halogens */}
      <rect className="ws-fig-normal" fill="none" x={X0 + W * 6 + 3} y={Y0 + H + 3} width={W - 6} height={H * 2 - 6} rx={4} />
      <Leader x1={X0 + W * 6 + W / 2} y1={Y0 + H * 3 - 3} x2={X0 + W * 6 + W / 2} y2={232} /><Marker n={3} x={X0 + W * 6 + W / 2} y={245} />
      {/* noble gases */}
      <rect className="ws-fig-normal" fill="none" x={X0 + W * 7 + 3} y={Y0 + 3} width={W - 6} height={H * 3 - 6} rx={4} />
      <Leader x1={X0 + W * 7 + W / 2} y1={Y0 + H * 3 - 3} x2={X0 + W * 7 + W / 2} y2={232} /><Marker n={4} x={X0 + W * 7 + W / 2} y={245} />
    </svg>
  );
}

const NAIL = { stroke: '#8a8f98', strokeWidth: 5, strokeLinecap: 'round' as const };

function Tube({ x }: { x: number }) {
  return <path className="ws-fig-wire" d={`M${x - 25} 50V215a25 25 0 0 0 50 0V50`} />;
}

function RustingTubes() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Three test tubes with iron nails in different conditions, 3 numbered tubes">
      {/* 1: air and water */}
      <path className="ws-fig-water" d="M45 160H95V215a25 25 0 0 1 -50 0Z" />
      <line x1={70} y1={70} x2={70} y2={225} {...NAIL} />
      {[[66, 120], [74, 150], [67, 185], [74, 205]].map(([x, y]) => <circle key={`r${y}`} className="ws-fig-brown" cx={x} cy={y} r={4} />)}
      <Tube x={70} />
      {/* 2: boiled water under oil, stoppered */}
      <path className="ws-fig-water" d="M155 100H205V215a25 25 0 0 1 -50 0Z" />
      <rect className="ws-fig-yellow" x={155} y={86} width={50} height={14} />
      <line x1={180} y1={70} x2={180} y2={225} {...NAIL} />
      <Tube x={180} />
      <rect className="ws-fig-brown" x={150} y={36} width={60} height={20} rx={3} />
      {/* 3: dry air with drying agent, stoppered */}
      {[[275, 228], [285, 230], [295, 228], [305, 222], [270, 218], [282, 218], [294, 216], [303, 210], [278, 206], [290, 206]].map(([x, y]) => (
        <circle key={`d${x}-${y}`} className="ws-fig-dot" cx={x} cy={y} r={4} />
      ))}
      <rect className="ws-fig-body" x={266} y={180} width={48} height={14} rx={6} />
      <line x1={290} y1={70} x2={290} y2={176} {...NAIL} />
      <Tube x={290} />
      <rect className="ws-fig-brown" x={260} y={36} width={60} height={20} rx={3} />
      <Leader x1={70} y1={240} x2={70} y2={262} /><Marker n={1} x={70} y={276} />
      <Leader x1={180} y1={240} x2={180} y2={262} /><Marker n={2} x={180} y={276} />
      <Leader x1={290} y1={240} x2={290} y2={262} /><Marker n={3} x={290} y={276} />
    </svg>
  );
}

export const g8ChemistryFigures: Record<string, FigureDef> = {
  'g8-chem-electron-shells': { markers: 4, draw: ElectronShells },
  'g8-chem-periodic-grid': { markers: 4, draw: PeriodicGrid },
  'g8-chem-rusting-tubes': { markers: 3, draw: RustingTubes },
};
