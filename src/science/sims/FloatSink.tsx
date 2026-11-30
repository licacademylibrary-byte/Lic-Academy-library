// Grade 1 · Floating and sinking. Real buoyancy: each object's density vs the water's decides whether it floats,
// and how deep a floating object sits (submerged part = object density / water density).
import { RotateCcw } from 'lucide-react';
import { useRef, useState } from 'react';
import { LabButton, Segmented, SimStatus, useFrame, useSvgDrag } from '../kit';
import type { SimProps } from '../types';

type Kind = 'apple' | 'coin' | 'wood' | 'stone' | 'duck' | 'key' | 'egg' | 'ball';
interface Obj { kind: Kind; name: string; density: number; r: number }
const OBJECTS: Obj[] = [
  { kind: 'apple', name: 'apple', density: 0.8, r: 19 },
  { kind: 'coin', name: 'coin', density: 8.9, r: 14 },
  { kind: 'wood', name: 'wooden block', density: 0.6, r: 20 },
  { kind: 'stone', name: 'stone', density: 2.6, r: 18 },
  { kind: 'duck', name: 'rubber duck', density: 0.3, r: 20 },
  { kind: 'key', name: 'key', density: 7.9, r: 15 },
  { kind: 'egg', name: 'egg', density: 1.03, r: 16 },
  { kind: 'ball', name: 'plastic ball', density: 0.15, r: 18 },
];
const W = 640;
const TANK = { x0: 130, x1: 510, top: 200, bottom: 392 };
const TRAY_Y = 62;
const trayX = (i: number) => 52 + i * 76;

interface Body { kind: Kind; x: number; y: number; vy: number; placed: boolean; dragging: boolean; still: number; verdict: 'float' | 'sink' | null }

export function FloatSink({ onGoal, onLog }: SimProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [salty, setSalty] = useState<'fresh' | 'salty'>('fresh');
  const water = salty === 'salty' ? 1.1 : 1.0;
  const bodies = useRef<Body[]>(OBJECTS.map((o, i) => ({ kind: o.kind, x: trayX(i), y: TRAY_Y, vy: 0, placed: false, dragging: false, still: 0, verdict: null })));
  const tested = useRef(new Set<Kind>());
  const [, setTick] = useState(0);
  const [results, setResults] = useState<Record<string, 'float' | 'sink'>>({});

  const obj = (k: Kind) => OBJECTS.find((o) => o.kind === k)!;

  useFrame((dt) => {
    let moving = false;
    for (const b of bodies.current) {
      if (!b.placed || b.dragging) continue;
      const o = obj(b.kind);
      const sub = Math.min(1, Math.max(0, (b.y + o.r - TANK.top) / (2 * o.r)));
      // Net acceleration: gravity minus buoyancy (proportional to the part under water), with water drag.
      const g = 900;
      let a = g * (1 - (water * sub) / o.density);
      a -= b.vy * (sub > 0 ? 4.5 : 0.2);
      b.vy += a * dt;
      b.y += b.vy * dt;
      if (b.y > TANK.bottom - o.r) {
        b.y = TANK.bottom - o.r;
        b.vy = Math.min(0, b.vy) * -0.15;
      }
      const isStill = Math.abs(b.vy) < 6;
      b.still = isStill ? b.still + dt : 0;
      if (!isStill) moving = true;
      if (b.still > 0.5) {
        const verdict = b.y >= TANK.bottom - o.r - 1 && o.density > water ? 'sink' : 'float';
        if (verdict !== b.verdict) {
          b.verdict = verdict;
          tested.current.add(b.kind);
          setResults((r) => ({ ...r, [b.kind]: verdict }));
          onLog(`The ${o.name} ${verdict === 'float' ? 'floats' : 'sinks'} in ${salty === 'salty' ? 'salty' : 'fresh'} water.`);
          if (tested.current.size >= 3) onGoal('three');
          if (b.kind === 'egg' && verdict === 'float') onGoal('egg');
        }
      }
    }
    const floaters = bodies.current.filter((b) => b.placed && b.verdict === 'float').length;
    if (floaters >= 3) onGoal('floaters');
    if (moving || bodies.current.some((b) => b.dragging)) setTick((t) => t + 1);
  });

  const drop = (b: Body, x: number, y: number) => {
    const o = obj(b.kind);
    if (x > TANK.x0 + o.r && x < TANK.x1 - o.r && y > 110) {
      b.placed = true;
      b.x = x;
      b.y = Math.min(y, TANK.bottom - o.r);
      b.vy = 0;
      b.still = 0;
      b.verdict = null;
    } else {
      const i = OBJECTS.findIndex((q) => q.kind === b.kind);
      Object.assign(b, { placed: false, x: trayX(i), y: TRAY_Y, vy: 0, verdict: null });
    }
  };

  const startDrag = useSvgDrag<Body>(svgRef, {
    move: (b, p) => {
      b.dragging = true;
      b.x = Math.max(20, Math.min(W - 20, p.x));
      b.y = Math.max(20, Math.min(TANK.bottom - 10, p.y));
    },
    end: (b, p, tap) => {
      b.dragging = false;
      if (tap) {
        if (b.placed) {
          const i = OBJECTS.findIndex((q) => q.kind === b.kind);
          Object.assign(b, { placed: false, x: trayX(i), y: TRAY_Y, vy: 0, verdict: null });
        } else {
          // Tap a tray object: drop it into a free spot above the water.
          const used = bodies.current.filter((q) => q.placed).map((q) => q.x);
          let x = TANK.x0 + 50;
          while (used.some((u) => Math.abs(u - x) < 44) && x < TANK.x1 - 50) x += 46;
          drop(b, x, 130);
        }
      } else drop(b, p.x, p.y);
      setTick((t) => t + 1);
    },
  });

  function changeWater(v: 'fresh' | 'salty') {
    setSalty(v);
    onLog(v === 'salty' ? 'You stirred lots of salt into the water.' : 'You changed back to fresh water.');
    for (const b of bodies.current) b.still = 0;
  }

  function reset() {
    bodies.current = OBJECTS.map((o, i) => ({ kind: o.kind, x: trayX(i), y: TRAY_Y, vy: 0, placed: false, dragging: false, still: 0, verdict: null }));
    setResults({});
    setSalty('fresh');
    setTick((t) => t + 1);
  }

  const inTank = bodies.current.filter((b) => b.placed);
  return (
    <div className="lab-sim">
      <div className="lab-stage">
        <svg ref={svgRef} viewBox={`0 0 ${W} 420`} className="lab-svg" role="img" aria-label="Water tank with objects to test">
          <defs>
            <linearGradient id="fs-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={salty === 'salty' ? '#5eead4' : '#38bdf8'} stopOpacity="0.75" />
              <stop offset="1" stopColor={salty === 'salty' ? '#0f766e' : '#0369a1'} stopOpacity="0.9" />
            </linearGradient>
          </defs>
          {/* tray */}
          <rect x="14" y="26" width={W - 28} height="72" rx="14" className="lab-tray" />
          <text x="26" y="20" className="lab-svg-label">Drag or tap an object to test it</text>
          {/* tank */}
          <rect x={TANK.x0} y={TANK.top} width={TANK.x1 - TANK.x0} height={TANK.bottom - TANK.top} fill="url(#fs-water)" className="lab-water" />
          <path d={`M${TANK.x0} ${TANK.top} q 24 -6 48 0 t 48 0 t 48 0 t 48 0 t 48 0 t 48 0 t 48 0 t 44 0`} fill="none" stroke="white" strokeOpacity="0.55" strokeWidth="2" className="lab-wave" />
          {salty === 'salty' &&
            [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <rect key={i} x={TANK.x0 + 30 + i * 40} y={TANK.bottom - 8 - (i % 3) * 4} width="5" height="5" fill="white" opacity="0.7" transform={`rotate(45 ${TANK.x0 + 32 + i * 40} ${TANK.bottom - 6})`} />
            ))}
          <path d={`M${TANK.x0 - 6} 120 V${TANK.bottom + 6} H${TANK.x1 + 6} V120`} fill="none" stroke="white" strokeOpacity="0.85" strokeWidth="5" strokeLinejoin="round" />
          <text x={TANK.x1 + 14} y={TANK.top + 4} className="lab-svg-label">water line</text>
          {[...bodies.current].sort((a, b) => Number(a.dragging) - Number(b.dragging)).map((b) => (
            <g
              key={b.kind}
              transform={`translate(${b.x} ${b.y})`}
              onPointerDown={(e) => startDrag(b, e)}
              className="lab-draggable"
              role="button"
              tabIndex={0}
              aria-label={`${obj(b.kind).name}${b.placed ? ' in the water' : ''}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (b.placed) {
                    const i = OBJECTS.findIndex((q) => q.kind === b.kind);
                    Object.assign(b, { placed: false, x: trayX(i), y: TRAY_Y, vy: 0, verdict: null });
                  } else drop(b, TANK.x0 + 60 + OBJECTS.findIndex((q) => q.kind === b.kind) * 40, 130);
                  setTick((t) => t + 1);
                }
              }}
            >
              <circle r={obj(b.kind).r + 10} fill="transparent" />
              <Shape kind={b.kind} />
            </g>
          ))}
        </svg>
      </div>
      <div className="lab-controls">
        <Segmented
          label="Water"
          value={salty}
          onChange={changeWater}
          options={[
            { id: 'fresh', label: '💧 Fresh water' },
            { id: 'salty', label: '🧂 Very salty water' },
          ]}
        />
        <LabButton tone="ghost" onClick={reset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
        </LabButton>
      </div>
      <div className="lab-results-grid">
        <div className="lab-result-col">
          <p className="lab-label">Floats</p>
          <p>{OBJECTS.filter((o) => results[o.kind] === 'float').map((o) => o.name).join(', ') || '—'}</p>
        </div>
        <div className="lab-result-col">
          <p className="lab-label">Sinks</p>
          <p>{OBJECTS.filter((o) => results[o.kind] === 'sink').map((o) => o.name).join(', ') || '—'}</p>
        </div>
      </div>
      <SimStatus>
        {inTank.length === 0 ? 'The tank is ready. Put an object in the water.' : `${inTank.length} object${inTank.length > 1 ? 's' : ''} in the water.`}
      </SimStatus>
    </div>
  );
}

function Shape({ kind }: { kind: Kind }) {
  const s = { stroke: 'white', strokeWidth: 1.5 };
  switch (kind) {
    case 'apple':
      return (<g><circle r="17" fill="#ef4444" {...s} /><path d="M0 -17 q2 -7 7 -9" stroke="#78350f" strokeWidth="3" fill="none" /><ellipse cx="7" cy="-21" rx="5" ry="3" fill="#22c55e" /></g>);
    case 'coin':
      return (<g><ellipse rx="13" ry="13" fill="#eab308" {...s} /><text y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill="#713f12">1</text></g>);
    case 'wood':
      return (<g><rect x="-20" y="-14" width="40" height="28" rx="3" fill="#b45309" {...s} /><path d="M-16 -4 h32 M-16 5 h28" stroke="#78350f" strokeWidth="1.5" /></g>);
    case 'stone':
      return <path d="M-17 4 C-18 -10 -4 -17 8 -14 C18 -11 19 4 12 12 C4 18 -14 16 -17 4Z" fill="#78716c" {...s} />;
    case 'duck':
      return (<g><ellipse cy="6" rx="18" ry="11" fill="#facc15" {...s} /><circle cx="8" cy="-8" r="9" fill="#facc15" {...s} /><path d="M16 -8 l8 2 l-8 3Z" fill="#f97316" /><circle cx="10" cy="-10" r="1.6" fill="#111" /></g>);
    case 'key':
      return (<g><circle cx="-8" r="8" fill="none" stroke="#cbd5e1" strokeWidth="4" /><path d="M0 0 h16 M10 0 v6 M15 0 v5" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" /></g>);
    case 'egg':
      return <ellipse rx="12" ry="16" fill="#fef3c7" {...s} />;
    case 'ball':
      return (<g><circle r="17" fill="#3b82f6" {...s} /><path d="M-17 0 Q0 -10 17 0" stroke="white" strokeWidth="2" fill="none" /></g>);
  }
}
