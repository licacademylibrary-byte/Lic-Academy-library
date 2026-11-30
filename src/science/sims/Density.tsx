// Grade 7 · Density. ρ = m / V. An object floats if it is less dense than the liquid, and the part under the
// surface equals ρ(object) / ρ(liquid). Part 2: a density column, where liquids and objects settle by density.
import { RotateCcw } from 'lucide-react';
import { useRef, useState } from 'react';
import { LabButton, Readout, Segmented, SimStatus, Slider, useFrame } from '../kit';
import type { SimProps } from '../types';

const LIQUIDS = [
  { id: 'alcohol', name: 'Alcohol', rho: 0.79, color: '#c4b5fd' },
  { id: 'oil', name: 'Cooking oil', rho: 0.93, color: '#facc15' },
  { id: 'water', name: 'Water', rho: 1.0, color: '#38bdf8' },
  { id: 'soap', name: 'Dish soap', rho: 1.06, color: '#4ade80' },
  { id: 'salt', name: 'Salt water', rho: 1.2, color: '#2dd4bf' },
  { id: 'honey', name: 'Honey', rho: 1.42, color: '#f59e0b' },
] as const;
type LiquidId = (typeof LIQUIDS)[number]['id'];
const liquid = (id: LiquidId) => LIQUIDS.find((l) => l.id === id)!;

const PRESETS = [
  { id: 'cork', name: 'Cork', m: 24, v: 100, color: '#d6a06b' },
  { id: 'pine', name: 'Pine wood', m: 50, v: 100, color: '#eab676' },
  { id: 'ice', name: 'Ice', m: 92, v: 100, color: '#e0f2fe' },
  { id: 'plastic', name: 'Plastic bead', m: 105, v: 100, color: '#f472b6' },
  { id: 'rubber', name: 'Rubber', m: 120, v: 100, color: '#475569' },
  { id: 'aluminium', name: 'Aluminium', m: 270, v: 100, color: '#cbd5e1' },
  { id: 'iron', name: 'Iron', m: 790, v: 100, color: '#64748b' },
] as const;

const BEAKER = { x0: 200, x1: 440, top: 110, bottom: 380 };

export function Density(props: SimProps) {
  const [part, setPart] = useState<'float' | 'column'>('float');
  return (
    <div className="lab-sim">
      <Segmented label="Part" value={part} onChange={setPart} options={[{ id: 'float', label: '1 · Float or sink?' }, { id: 'column', label: '2 · Density column' }]} />
      {part === 'float' ? <FloatTest {...props} /> : <Column {...props} />}
    </div>
  );
}

function FloatTest({ onGoal, onLog }: SimProps) {
  const [liq, setLiq] = useState<LiquidId>('water');
  const [mass, setMass] = useState(50);
  const [vol, setVol] = useState(100);
  const [colour, setColour] = useState('#eab676');
  const [name, setName] = useState('Pine wood');
  const y = useRef(60);
  const vy = useRef(0);
  const [, setTick] = useState(0);
  const settled = useRef(0);
  const lastVerdict = useRef('');

  const rho = mass / vol;
  const L = liquid(liq);
  const side = Math.cbrt(vol) * 11; // px
  const floats = rho < L.rho;
  const under = floats ? rho / L.rho : 1;
  const target = floats ? BEAKER.top + 40 - side * (1 - under) : BEAKER.bottom - side;

  useFrame((dt) => {
    // A damped spring towards where buoyancy and weight balance: it bobs, then settles.
    const k = 40;
    vy.current += (target - y.current) * k * dt;
    vy.current *= Math.exp(-5 * dt);
    y.current += vy.current * dt * 6;
    if (Math.abs(target - y.current) < 0.5 && Math.abs(vy.current) < 0.5) {
      settled.current += dt;
      if (settled.current > 0.4) {
        const verdict = `${name}|${mass}|${vol}|${liq}`;
        if (verdict !== lastVerdict.current) {
          lastVerdict.current = verdict;
          onLog(`${name} (${rho.toFixed(2)} g/cm³) in ${L.name.toLowerCase()} (${L.rho} g/cm³): ${floats ? `floats, ${Math.round(under * 100)}% under the surface` : 'sinks'}.`);
          if (floats && under >= 0.45 && under <= 0.55) onGoal('half');
          if (name === 'Ice' && !floats) onGoal('icesink');
        }
      }
    } else settled.current = 0;
    if (settled.current < 1) setTick((t) => (t + 1) % 1e6); // stop re-drawing once it is still
  });

  function preset(p: (typeof PRESETS)[number]) {
    setMass(p.m);
    setVol(p.v);
    setColour(p.color);
    setName(p.name);
    y.current = 60;
    vy.current = 0;
  }
  function custom(m: number, v: number) {
    setMass(m);
    setVol(v);
    setName('Your object');
    setColour('#a78bfa');
  }

  const surface = BEAKER.top + 40;
  return (
    <>
      <div className="lab-stage">
        <svg viewBox="0 0 640 420" className="lab-svg" role="img" aria-label={`${name} in ${L.name}: it ${floats ? 'floats' : 'sinks'}`}>
          <rect x={BEAKER.x0} y={surface} width={BEAKER.x1 - BEAKER.x0} height={BEAKER.bottom - surface} fill={L.color} opacity="0.55" className="lab-water" />
          <line x1={BEAKER.x0} x2={BEAKER.x1} y1={surface} y2={surface} stroke="white" strokeOpacity="0.8" strokeWidth="2" />
          <path d={`M${BEAKER.x0 - 6} ${BEAKER.top} V${BEAKER.bottom + 6} H${BEAKER.x1 + 6} V${BEAKER.top}`} fill="none" stroke="white" strokeWidth="5" strokeOpacity="0.85" strokeLinejoin="round" />
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1={BEAKER.x1 - 16} x2={BEAKER.x1} y1={surface + (BEAKER.bottom - surface) * f} y2={surface + (BEAKER.bottom - surface) * f} stroke="white" strokeOpacity="0.5" />
          ))}
          <g transform={`translate(${(BEAKER.x0 + BEAKER.x1) / 2 - side / 2} ${y.current})`}>
            <rect width={side} height={side} rx="5" fill={colour} stroke="white" strokeWidth="2" />
            <text x={side / 2} y={side / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">{rho.toFixed(2)}</text>
          </g>
          {floats && (
            <g>
              <line x1={BEAKER.x1 + 20} x2={BEAKER.x1 + 20} y1={surface} y2={surface + side * under} stroke="#fde047" strokeWidth="3" />
              <text x={BEAKER.x1 + 28} y={surface + (side * under) / 2 + 4} className="lab-svg-label">{Math.round(under * 100)}% under</text>
            </g>
          )}
          <text x="24" y="40" className="lab-svg-title">{L.name}: {L.rho.toFixed(2)} g/cm³</text>
          <text x="24" y="66" className="lab-svg-label">ρ = m ÷ V = {mass} g ÷ {vol} cm³ = {rho.toFixed(2)} g/cm³</text>
        </svg>
      </div>
      <div className="lab-chip-row" role="group" aria-label="Liquid">
        {LIQUIDS.map((l) => (
          <button key={l.id} type="button" aria-pressed={liq === l.id} onClick={() => { setLiq(l.id); onLog(`You filled the beaker with ${l.name.toLowerCase()}.`); }} className="lab-chip">
            <i style={{ background: l.color }} aria-hidden="true" /> {l.name} <span className="lab-unit">{l.rho}</span>
          </button>
        ))}
      </div>
      <div className="lab-chip-row" role="group" aria-label="Object">
        {PRESETS.map((p) => (
          <button key={p.id} type="button" aria-pressed={name === p.name} onClick={() => preset(p)} className="lab-chip">
            <i style={{ background: p.color }} aria-hidden="true" /> {p.name}
          </button>
        ))}
      </div>
      <div className="lab-two-col">
        <Slider label="Mass" value={mass} min={5} max={800} step={5} unit="g" onChange={(m) => custom(m, vol)} />
        <Slider label="Volume" value={vol} min={20} max={200} step={5} unit="cm³" onChange={(v) => custom(mass, v)} />
      </div>
      <div className="lab-readouts">
        <Readout label="Object density" value={rho.toFixed(2)} unit="g/cm³" />
        <Readout label="Liquid density" value={L.rho.toFixed(2)} unit="g/cm³" />
        <Readout label="Result" value={floats ? `Floats · ${Math.round(under * 100)}% under` : 'Sinks'} tone={floats ? 'good' : 'warn'} />
      </div>
      <SimStatus>{floats ? `The ${name.toLowerCase()} is less dense than the ${L.name.toLowerCase()}, so it floats.` : `The ${name.toLowerCase()} is denser than the ${L.name.toLowerCase()}, so it sinks.`}</SimStatus>
    </>
  );
}

function Column({ onGoal, onLog }: SimProps) {
  const [layers, setLayers] = useState<LiquidId[]>([]);
  const [things, setThings] = useState<string[]>([]);
  const order = [...layers].sort((a, b) => liquid(b).rho - liquid(a).rho); // densest at the bottom
  const H = BEAKER.bottom - (BEAKER.top + 20);
  const layerH = layers.length ? Math.min(52, H / layers.length) : 0;
  const topOfColumn = BEAKER.bottom - layerH * order.length;

  function pour(id: LiquidId) {
    if (layers.includes(id) || layers.length >= 5) return;
    const next = [...layers, id];
    setLayers(next);
    const sorted = [...next].sort((a, b) => liquid(b).rho - liquid(a).rho);
    const pos = sorted.indexOf(id);
    onLog(`${liquid(id).name} (${liquid(id).rho}) ${pos === sorted.length - 1 ? 'stayed on top' : pos === 0 ? 'sank to the very bottom' : 'settled between the other layers'}.`);
    if (next.length >= 3) onGoal('column');
  }

  // Where an object comes to rest: on top of the first layer (from the top) that is denser than it.
  function restY(rho: number) {
    for (let i = order.length - 1; i >= 0; i--) {
      if (liquid(order[i]).rho > rho) return BEAKER.bottom - layerH * (i + 1) - 10;
    }
    return BEAKER.bottom - 12;
  }

  return (
    <>
      <div className="lab-stage">
        <svg viewBox="0 0 640 420" className="lab-svg" role="img" aria-label={`Density column with ${layers.length} layers`}>
          {order.map((id, i) => (
            <g key={id} className="lab-layer" style={{ transform: `translateY(${BEAKER.bottom - layerH * (i + 1)}px)` }}>
              <rect x={BEAKER.x0} width={BEAKER.x1 - BEAKER.x0} height={layerH} fill={liquid(id).color} opacity="0.75" />
              <text x={BEAKER.x1 + 16} y={layerH / 2 + 4} className="lab-svg-label">{liquid(id).name} · {liquid(id).rho}</text>
            </g>
          ))}
          {things.map((t, i) => {
            const p = PRESETS.find((x) => x.id === t)!;
            const rho = p.m / p.v;
            return (
              <g key={t} className="lab-layer" style={{ transform: `translate(${BEAKER.x0 + 30 + i * 34}px, ${layers.length ? restY(rho) : BEAKER.bottom - 12}px)` }}>
                <circle r="10" fill={p.color} stroke="white" strokeWidth="1.5" />
              </g>
            );
          })}
          <path d={`M${BEAKER.x0 - 6} ${BEAKER.top} V${BEAKER.bottom + 6} H${BEAKER.x1 + 6} V${BEAKER.top}`} fill="none" stroke="white" strokeWidth="5" strokeOpacity="0.85" strokeLinejoin="round" />
          {!layers.length && <text x="320" y="250" textAnchor="middle" className="lab-svg-label">Pour liquids in any order</text>}
          {layers.length > 0 && <text x={BEAKER.x0 - 14} y={topOfColumn + 6} textAnchor="end" className="lab-svg-label">least dense</text>}
          {layers.length > 0 && <text x={BEAKER.x0 - 14} y={BEAKER.bottom} textAnchor="end" className="lab-svg-label">most dense</text>}
        </svg>
      </div>
      <p className="lab-label">Pour a liquid</p>
      <div className="lab-chip-row" role="group" aria-label="Pour a liquid">
        {LIQUIDS.map((l) => (
          <button key={l.id} type="button" disabled={layers.includes(l.id) || layers.length >= 5} onClick={() => pour(l.id)} className="lab-chip">
            <i style={{ background: l.color }} aria-hidden="true" /> {l.name}
          </button>
        ))}
      </div>
      <p className="lab-label">Drop an object in</p>
      <div className="lab-chip-row" role="group" aria-label="Drop an object">
        {PRESETS.map((p) => (
          <button key={p.id} type="button" disabled={things.includes(p.id) || !layers.length} onClick={() => { setThings((t) => [...t, p.id]); onLog(`The ${p.name.toLowerCase()} (${(p.m / p.v).toFixed(2)}) came to rest in the column.`); }} className="lab-chip">
            <i style={{ background: p.color }} aria-hidden="true" /> {p.name} <span className="lab-unit">{(p.m / p.v).toFixed(2)}</span>
          </button>
        ))}
      </div>
      <div className="lab-controls">
        <LabButton tone="ghost" onClick={() => { setLayers([]); setThings([]); }}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Empty the cylinder
        </LabButton>
      </div>
      <SimStatus>{layers.length ? `${layers.length} layer${layers.length > 1 ? 's' : ''}: the densest liquid is at the bottom.` : 'The cylinder is empty.'}</SimStatus>
    </>
  );
}
