// Grade 4 · Electric circuits. Fill the gaps in a circuit with parts and materials; electricity only flows round
// a complete loop of conductors. More batteries -> brighter; more bulbs in series -> dimmer.
import { RotateCcw } from 'lucide-react';
import { useRef, useState } from 'react';
import { LabButton, Readout, Segmented, SimStatus, useFrame, useSvgDrag } from '../kit';
import type { SimProps } from '../types';

type Part = 'wire' | 'bulb' | 'switch' | 'coin' | 'clip' | 'spoon' | 'eraser';
const PARTS: Array<{ id: Part; name: string; conductor: boolean }> = [
  { id: 'wire', name: 'wire', conductor: true },
  { id: 'bulb', name: 'bulb', conductor: true },
  { id: 'switch', name: 'switch', conductor: true },
  { id: 'coin', name: 'metal coin', conductor: true },
  { id: 'clip', name: 'paper clip', conductor: true },
  { id: 'spoon', name: 'plastic spoon', conductor: false },
  { id: 'eraser', name: 'rubber eraser', conductor: false },
];
const info = (p: Part) => PARTS.find((x) => x.id === p)!;

// The loop (rounded rectangle) and the four gaps in it.
const L = { x0: 90, x1: 550, y0: 70, y1: 270 };
const SLOTS = [
  { x: 240, y: L.y0, vertical: false },
  { x: 420, y: L.y0, vertical: false },
  { x: L.x1, y: 170, vertical: true },
  { x: 320, y: L.y1, vertical: false },
];
const GAP = 34;
const PALETTE_Y = 360;
const palX = (i: number) => 70 + i * 84;

interface Drag { part: Part; x: number; y: number; from: number | null }

export function Circuit({ onGoal, onLog }: SimProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [slots, setSlots] = useState<Array<Part | null>>([null, 'wire', null, 'wire']);
  const [switchOn, setSwitchOn] = useState(true);
  const [cells, setCells] = useState<'1' | '2'>('1');
  const [drag, setDrag] = useState<Drag | null>(null);
  const [selected, setSelected] = useState<Part | null>(null);
  const phase = useRef(0);
  const [, setTick] = useState(0);

  const filled = slots.every((s) => s !== null);
  const blocker = slots.find((s) => s && !info(s).conductor) ?? null;
  const hasSwitch = slots.includes('switch');
  const closed = filled && !blocker && (!hasSwitch || switchOn);
  const bulbs = slots.filter((s) => s === 'bulb').length;
  const volts = Number(cells) * 1.5;
  const short = closed && bulbs === 0;
  const current = closed ? (short ? 3 : volts / (bulbs * 5)) : 0; // amperes, 5 Ω per bulb
  const brightness = closed && bulbs ? Number(cells) / bulbs : 0;

  useFrame((dt) => {
    if (!closed) return;
    phase.current = (phase.current + dt * (40 + current * 160)) % 1000;
    setTick((t) => (t + 1) % 1e6);
  }, closed);

  function evaluate(next: Array<Part | null>, on = switchOn, c = cells) {
    const isFilled = next.every((s) => s !== null);
    const block = next.find((s) => s && !info(s).conductor) ?? null;
    const sw = next.includes('switch');
    const isClosed = isFilled && !block && (!sw || on);
    const nb = next.filter((s) => s === 'bulb').length;
    if (isClosed && nb > 0) {
      onGoal('light');
      if (Number(c) / nb > 1) onGoal('bright');
    }
    if (isFilled && block && next.every((s) => s === block || (s && info(s).conductor))) {
      onGoal('insulator');
      onLog(`The ${info(block).name} stopped the electricity: it is an insulator.`);
    } else if (isClosed && nb > 0) {
      onLog(`The loop is complete: ${nb} bulb${nb > 1 ? 's' : ''} light${nb > 1 ? '' : 's'} up with ${c} batter${c === '1' ? 'y' : 'ies'}.`);
    } else if (isClosed && nb === 0) {
      onLog('Short circuit! With no bulb, the battery gets hot. Never do this with real batteries.');
    } else if (isFilled && sw && !on) {
      onLog('The switch is open: there is a gap, so no electricity flows.');
    }
  }

  const slotsRef = useRef(slots);
  slotsRef.current = slots;
  function place(i: number, part: Part | null) {
    const n = [...slotsRef.current];
    n[i] = part;
    slotsRef.current = n;
    setSlots(n);
    evaluate(n);
    if (part && part !== 'wire') onLog(`You put a ${info(part).name} in gap ${i + 1}.`);
  }

  function nearestSlot(x: number, y: number) {
    let best = -1;
    let d = 70;
    SLOTS.forEach((s, i) => {
      const dd = Math.hypot(s.x - x, s.y - y);
      if (dd < d) { d = dd; best = i; }
    });
    return best;
  }

  const startDrag = useSvgDrag<{ part: Part; from: number | null }>(svgRef, {
    move: (it, p) => setDrag({ ...it, x: p.x, y: p.y }),
    end: (it, p, tap) => {
      setDrag(null);
      if (tap) {
        if (it.from !== null) {
          if (it.part === 'switch') {
            const on = !switchOn;
            setSwitchOn(on);
            evaluate(slots, on);
            if (closedWith(slots, on) && slots.includes('bulb')) onGoal('switch');
          } else place(it.from, null);
        } else setSelected((s) => (s === it.part ? null : it.part));
        return;
      }
      const target = nearestSlot(p.x, p.y);
      if (it.from !== null && target !== it.from) place(it.from, null);
      if (target >= 0) place(target, it.part);
    },
  });

  function closedWith(s: Array<Part | null>, on: boolean) {
    return s.every((x) => x && info(x).conductor) && (!s.includes('switch') || on);
  }

  function tapSlot(i: number) {
    if (selected) {
      place(i, selected);
      setSelected(null);
    }
  }

  function reset() {
    setSlots([null, 'wire', null, 'wire']);
    setSwitchOn(true);
    setSelected(null);
  }

  // Points along the loop for the moving electrons.
  const per = 2 * (L.x1 - L.x0) + 2 * (L.y1 - L.y0);
  const along = (d: number) => {
    d = ((d % per) + per) % per;
    const w = L.x1 - L.x0;
    const h = L.y1 - L.y0;
    if (d < w) return { x: L.x0 + d, y: L.y0 };
    if (d < w + h) return { x: L.x1, y: L.y0 + (d - w) };
    if (d < 2 * w + h) return { x: L.x1 - (d - w - h), y: L.y1 };
    return { x: L.x0, y: L.y1 - (d - 2 * w - h) };
  };

  return (
    <div className="lab-sim">
      <div className="lab-stage">
        <svg ref={svgRef} viewBox="0 0 640 410" className="lab-svg" role="img" aria-label={closed ? 'The circuit is complete' : 'The circuit has a gap'}>
          <defs>
            <radialGradient id="ci-glow">
              <stop offset="0" stopColor="#fde047" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fde047" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* wires between gaps */}
          <WireLoop />
          {/* battery */}
          <g transform={`translate(${L.x0} 170)`}>
            <rect x="-20" y="-44" width="40" height="88" rx="6" fill="#1e293b" stroke={short ? '#ef4444' : 'white'} strokeWidth="2" className={short ? 'lab-hot' : ''} />
            <rect x="-20" y="-44" width="40" height="22" rx="6" fill="#ea580c" />
            <rect x="-7" y="-52" width="14" height="8" rx="2" fill="#cbd5e1" />
            <text y="-27" textAnchor="middle" fontSize="13" fontWeight="700" fill="white">+</text>
            <text y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="white">{volts} V</text>
            {cells === '2' && <text y="36" textAnchor="middle" fontSize="10" fill="#cbd5e1">2 cells</text>}
          </g>
          {/* electrons */}
          {closed &&
            Array.from({ length: 18 }, (_, k) => {
              const pt = along(phase.current + (k * per) / 18);
              return <circle key={k} cx={pt.x} cy={pt.y} r="4" fill="#38bdf8" stroke="white" strokeWidth="1" />;
            })}
          {/* gaps / parts */}
          {SLOTS.map((s, i) => {
            const part = slots[i];
            return (
              <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.vertical ? 90 : 0})`}>
                {part ? (
                  <g onPointerDown={(e) => startDrag({ part, from: i }, e)} className="lab-draggable" role="button" tabIndex={0}
                    aria-label={`${info(part).name} in gap ${i + 1}${part === 'switch' ? (switchOn ? ', switch closed' : ', switch open') : ''}. ${part === 'switch' ? 'Tap to flip the switch.' : 'Tap to remove.'}`}
                    onKeyDown={(e) => {
                      if (e.key !== 'Enter' && e.key !== ' ') return;
                      e.preventDefault();
                      if (part === 'switch') { const on = !switchOn; setSwitchOn(on); evaluate(slots, on); if (closedWith(slots, on) && slots.includes('bulb')) onGoal('switch'); }
                      else place(i, null);
                    }}>
                    <rect x={-GAP - 6} y="-30" width={GAP * 2 + 12} height="60" fill="transparent" />
                    <PartShape part={part} on={switchOn} glow={part === 'bulb' ? brightness : 0} vertical={s.vertical} />
                  </g>
                ) : (
                  <g onClick={() => tapSlot(i)} role="button" tabIndex={0} aria-label={`Empty gap ${i + 1}${selected ? `: place the ${info(selected).name} here` : ''}`}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tapSlot(i); } }} className={`lab-slot ${selected ? 'is-armed' : ''}`}>
                    <rect x={-GAP} y="-22" width={GAP * 2} height="44" rx="10" fill="white" fillOpacity="0.06" stroke="white" strokeOpacity="0.6" strokeDasharray="6 5" strokeWidth="2" />
                    <text y="5" textAnchor="middle" fontSize="12" fill="white" opacity="0.8" transform={s.vertical ? 'rotate(-90)' : undefined}>gap</text>
                  </g>
                )}
              </g>
            );
          })}
          {/* palette */}
          <rect x="16" y={PALETTE_Y - 42} width="608" height="84" rx="14" className="lab-tray" />
          {PARTS.map((p, i) => (
            <g key={p.id} transform={`translate(${palX(i)} ${PALETTE_Y})`} onPointerDown={(e) => startDrag({ part: p.id, from: null }, e)}
              className={`lab-draggable ${selected === p.id ? 'is-selected' : ''}`} role="button" tabIndex={0} aria-pressed={selected === p.id} aria-label={`${p.name}: drag into a gap, or tap then tap a gap`}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected((s) => (s === p.id ? null : p.id)); } }}>
              <rect x="-38" y="-36" width="76" height="72" rx="12" fill={selected === p.id ? 'rgba(56,189,248,0.25)' : 'transparent'} stroke={selected === p.id ? '#38bdf8' : 'none'} strokeWidth="2" />
              <g transform="translate(0 -6) scale(0.72)"><PartShape part={p.id} on glow={0} /></g>
              <text y="28" textAnchor="middle" className="lab-svg-small">{p.name}</text>
            </g>
          ))}
          {drag && (
            <g transform={`translate(${drag.x} ${drag.y})`} pointerEvents="none" opacity="0.9">
              <PartShape part={drag.part} on={switchOn} glow={0} />
            </g>
          )}
        </svg>
      </div>
      <div className="lab-readouts">
        <Readout label="Circuit" value={closed ? 'Complete loop' : 'Open (gap)'} tone={closed ? 'good' : 'warn'} />
        <Readout label="Current" value={current.toFixed(2)} unit="A" tone={short ? 'bad' : undefined} />
        <Readout label="Bulb brightness" value={bulbs ? (brightness > 1 ? 'Very bright' : brightness === 1 ? 'Bright' : brightness > 0 ? 'Dim' : 'Off') : '—'} />
      </div>
      <div className="lab-controls">
        <Segmented label="Batteries" value={cells} onChange={(c) => { setCells(c); evaluate(slots, switchOn, c); }} options={[{ id: '1', label: '🔋 1 cell (1.5 V)' }, { id: '2', label: '🔋🔋 2 cells (3 V)' }]} />
        <LabButton tone="ghost" onClick={reset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
        </LabButton>
      </div>
      <SimStatus>
        {short ? 'Short circuit: add a bulb!' : closed ? `Electricity is flowing. Current ${current.toFixed(2)} A.` : blocker ? `No flow: the ${info(blocker).name} does not conduct electricity.` : filled ? 'No flow: the switch is open.' : selected ? `Now tap a gap to place the ${info(selected).name}.` : 'Fill every gap to complete the circuit.'}
      </SimStatus>
    </div>
  );
}

function WireLoop() {
  // Straight wire segments, leaving a gap where each slot is.
  const segs: Array<[number, number, number, number]> = [];
  const top = [L.x0, ...SLOTS.filter((s) => s.y === L.y0 && !s.vertical).flatMap((s) => [s.x - GAP, s.x + GAP]), L.x1];
  for (let i = 0; i < top.length; i += 2) segs.push([top[i], L.y0, top[i + 1], L.y0]);
  const right = [L.y0, ...SLOTS.filter((s) => s.vertical).flatMap((s) => [s.y - GAP, s.y + GAP]), L.y1];
  for (let i = 0; i < right.length; i += 2) segs.push([L.x1, right[i], L.x1, right[i + 1]]);
  const bottom = [L.x0, ...SLOTS.filter((s) => s.y === L.y1).flatMap((s) => [s.x - GAP, s.x + GAP]), L.x1];
  for (let i = 0; i < bottom.length; i += 2) segs.push([bottom[i], L.y1, bottom[i + 1], L.y1]);
  segs.push([L.x0, L.y0, L.x0, 126], [L.x0, 214, L.x0, L.y1]);
  return (
    <g stroke="#f59e0b" strokeWidth="5" strokeLinecap="round">
      {segs.map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} />)}
    </g>
  );
}

function PartShape({ part, on, glow, vertical = false }: { part: Part; on: boolean; glow: number; vertical?: boolean }) {
  const s = { stroke: 'white', strokeWidth: 1.6 };
  const upright = vertical ? 'rotate(-90)' : undefined;
  switch (part) {
    case 'wire':
      return <line x1={-GAP - 2} x2={GAP + 2} stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />;
    case 'bulb':
      return (
        <g>
          <line x1={-GAP - 2} x2="-12" stroke="#f59e0b" strokeWidth="5" />
          <line x1="12" x2={GAP + 2} stroke="#f59e0b" strokeWidth="5" />
          <g transform={upright}>
            {glow > 0 && <circle cy="-12" r={26 + glow * 16} fill="url(#ci-glow)" opacity={Math.min(1, 0.35 + glow * 0.4)} />}
            <circle cy="-12" r="15" fill={glow > 0 ? `rgba(253,224,71,${Math.min(1, 0.45 + glow * 0.35)})` : 'rgba(255,255,255,0.18)'} {...s} />
            <path d="M-5 -10 l3 -6 l4 6 l3 -6" stroke={glow > 0 ? '#b45309' : '#cbd5e1'} strokeWidth="1.6" fill="none" />
            <rect x="-9" y="2" width="18" height="11" rx="2" fill="#94a3b8" {...s} />
          </g>
        </g>
      );
    case 'switch':
      return (
        <g>
          <line x1={-GAP - 2} x2="-16" stroke="#f59e0b" strokeWidth="5" />
          <line x1="16" x2={GAP + 2} stroke="#f59e0b" strokeWidth="5" />
          <circle cx="-16" r="4.5" fill="#e2e8f0" />
          <circle cx="16" r="4.5" fill="#e2e8f0" />
          <line x1="-16" y1="0" x2={on ? 16 : 10} y2={on ? 0 : -18} stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" className="lab-switch-arm" />
        </g>
      );
    case 'coin':
      return (<g><line x1={-GAP - 2} x2={GAP + 2} stroke="#f59e0b" strokeWidth="5" opacity="0.35" /><circle r="14" fill="#eab308" {...s} /><text y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#713f12" transform={upright}>Cu</text></g>);
    case 'clip':
      return (<g><line x1={-GAP - 2} x2={GAP + 2} stroke="#f59e0b" strokeWidth="5" opacity="0.35" /><path d="M-18 -6 H14 a6 6 0 0 1 0 12 H-12 a4 4 0 0 1 0 -8 H10" fill="none" stroke="#cbd5e1" strokeWidth="3" /></g>);
    case 'spoon':
      return (<g><line x1={-GAP - 2} x2={GAP + 2} stroke="#f59e0b" strokeWidth="5" opacity="0.35" /><ellipse cx="12" rx="12" ry="9" fill="#f472b6" {...s} /><rect x="-26" y="-3" width="28" height="6" rx="3" fill="#f472b6" {...s} /></g>);
    case 'eraser':
      return (<g><line x1={-GAP - 2} x2={GAP + 2} stroke="#f59e0b" strokeWidth="5" opacity="0.35" /><rect x="-18" y="-10" width="36" height="20" rx="4" fill="#fb7185" {...s} /><rect x="2" y="-10" width="16" height="20" rx="3" fill="#60a5fa" /></g>);
  }
}
