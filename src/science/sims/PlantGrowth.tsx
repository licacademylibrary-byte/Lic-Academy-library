// Grade 2 · What plants need. A fair test with two pots: change water and light, grow day by day, compare.
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LabButton, LineChart, Segmented, SimStatus } from '../kit';
import type { SimProps } from '../types';

type Water = 'none' | 'some' | 'lots';
type Light = 'sun' | 'dark';
interface Pot { water: Water; light: Light; height: number; health: number; leaves: number; history: number[] }
const fresh = (water: Water, light: Light): Pot => ({ water, light, height: 2, health: 100, leaves: 2, history: [2] });
const MAX_DAYS = 14;

/** One day of growth, from what the plant gets. */
function grow(p: Pot, day: number): Pot {
  let g = 0;
  let h = p.health;
  if (p.water === 'none') { g = 0.2; if (day > 2) h -= 18; }
  if (p.water === 'some') g = 1.4;
  if (p.water === 'lots') { g = 0.7; if (day > 3) h -= 9; }
  if (p.light === 'dark') { g = p.water === 'none' ? 0.2 : 0.9; h -= 6; }
  h = Math.max(0, Math.min(100, h));
  if (h <= 0) g = 0;
  const height = Math.min(26, p.height + g * (h / 100 + 0.2));
  const leaves = p.light === 'sun' && h > 50 ? Math.min(10, 2 + Math.floor(height / 2.4)) : p.leaves;
  return { ...p, height, health: h, leaves, history: [...p.history, Math.round(height * 10) / 10] };
}

const WATER_LABEL: Record<Water, string> = { none: 'no water', some: 'some water', lots: 'too much water' };

export function PlantGrowth({ onGoal, onLog }: SimProps) {
  const [pots, setPots] = useState<[Pot, Pot]>([fresh('some', 'sun'), fresh('none', 'sun')]);
  const [day, setDay] = useState(0);
  const [running, setRunning] = useState(false);
  const potsRef = useRef(pots);
  potsRef.current = pots;

  const dayRef = useRef(day);
  dayRef.current = day;
  function step() {
    const d = dayRef.current;
    if (d >= MAX_DAYS) return;
    const nd = d + 1;
    const prev = potsRef.current;
    const next = prev.map((p) => grow(p, nd)) as [Pot, Pot];
    dayRef.current = nd;
    potsRef.current = next;
    setDay(nd);
    setPots(next);
    next.forEach((p, i) => {
      const name = i === 0 ? 'A' : 'B';
      if (p.height > 12) onGoal('tall');
      if (p.light === 'dark' && nd >= 5) onGoal('dark');
      if (p.health <= 0 && prev[i].health > 0) onLog(`Day ${nd}: plant ${name} died (${WATER_LABEL[p.water]}, ${p.light === 'sun' ? 'sunlight' : 'darkness'}).`);
    });
    if (nd >= 7 && next[0].water !== next[1].water) onGoal('compare');
    if (nd % 7 === 0) onLog(`Day ${nd}: plant A is ${next[0].height.toFixed(1)} cm, plant B is ${next[1].height.toFixed(1)} cm.`);
  }

  useEffect(() => {
    if (!running) return;
    if (day >= MAX_DAYS) {
      setRunning(false);
      return;
    }
    const t = window.setTimeout(step, 450);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, day]);

  function set(i: 0 | 1, patch: Partial<Pot>) {
    setPots((ps) => {
      const n = [...ps] as [Pot, Pot];
      n[i] = { ...n[i], ...patch };
      return n;
    });
    const k = Object.keys(patch)[0];
    onLog(`Pot ${i === 0 ? 'A' : 'B'} now gets ${k === 'water' ? WATER_LABEL[patch.water!] : patch.light === 'sun' ? 'sunlight' : 'no light (dark cupboard)'}.`);
  }

  function reset() {
    setRunning(false);
    setDay(0);
    setPots((ps) => [fresh(ps[0].water, ps[0].light), fresh(ps[1].water, ps[1].light)]);
  }

  return (
    <div className="lab-sim">
      <div className="lab-stage">
        <svg viewBox="0 0 640 360" className="lab-svg" role="img" aria-label={`Two plants on day ${day}`}>
          {pots.map((p, i) => (
            <PlantPot key={i} pot={p} x={i === 0 ? 170 : 470} name={i === 0 ? 'A' : 'B'} />
          ))}
          <text x="320" y="30" textAnchor="middle" className="lab-svg-title">Day {day} of {MAX_DAYS}</text>
        </svg>
      </div>
      <div className="lab-two-col">
        {pots.map((p, i) => (
          <div key={i} className="lab-panel">
            <p className="lab-label">Pot {i === 0 ? 'A' : 'B'} · {p.height.toFixed(1)} cm · health {Math.round(p.health)}%</p>
            <Segmented
              label="Water"
              value={p.water}
              onChange={(v) => set(i as 0 | 1, { water: v })}
              options={[
                { id: 'none', label: 'None' },
                { id: 'some', label: 'Some' },
                { id: 'lots', label: 'Too much' },
              ]}
            />
            <Segmented
              label="Light"
              value={p.light}
              onChange={(v) => set(i as 0 | 1, { light: v })}
              options={[
                { id: 'sun', label: '☀️ Sunny' },
                { id: 'dark', label: '🌑 Dark' },
              ]}
            />
          </div>
        ))}
      </div>
      <div className="lab-controls">
        <LabButton tone="primary" onClick={() => setRunning((r) => !r)} disabled={day >= MAX_DAYS}>
          {running ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          {running ? 'Pause' : day === 0 ? 'Start growing' : 'Keep growing'}
        </LabButton>
        <LabButton onClick={step} disabled={running || day >= MAX_DAYS}>
          <SkipForward className="h-4 w-4" aria-hidden="true" /> Next day
        </LabButton>
        <LabButton tone="ghost" onClick={reset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Plant again
        </LabButton>
      </div>
      <LineChart
        yMax={26}
        xLabel="days"
        yLabel="Height (cm)"
        series={[
          { label: 'Plant A height (cm)', color: '#22c55e', points: pots[0].history },
          { label: 'Plant B height (cm)', color: '#f59e0b', points: pots[1].history },
        ]}
      />
      <SimStatus>
        {day === 0
          ? 'Choose water and light for each pot, then press Start growing.'
          : `Day ${day}: plant A ${pots[0].height.toFixed(1)} cm, plant B ${pots[1].height.toFixed(1)} cm.`}
      </SimStatus>
    </div>
  );
}

function PlantPot({ pot, x, name }: { pot: Pot; x: number; name: string }) {
  const base = 300;
  const stem = pot.height * 8.5;
  const dead = pot.health <= 0;
  const droop = (100 - pot.health) / 100;
  const leafColour = dead ? '#78350f' : pot.light === 'dark' ? (pot.health > 50 ? '#bef264' : '#fde047') : pot.health > 60 ? '#22c55e' : pot.health > 30 ? '#a3a635' : '#a16207';
  const soil = pot.water === 'none' ? '#c08457' : pot.water === 'some' ? '#7c4a23' : '#3f2a17';
  const lean = droop * 22;
  const tipX = x + lean;
  const tipY = base - stem + droop * stem * 0.25;
  const leaves = Array.from({ length: pot.leaves }, (_, k) => k);
  return (
    <g>
      {pot.light === 'dark' ? (
        <rect x={x - 130} y="45" width="260" height="300" rx="16" fill="#020617" opacity="0.75" />
      ) : (
        <g className="lab-sun">
          <circle cx={x + 95} cy="80" r="22" fill="#facc15" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1={x + 95} y1="80" x2={x + 95 + Math.cos((a * Math.PI) / 180) * 36} y2={80 + Math.sin((a * Math.PI) / 180) * 36} stroke="#facc15" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          ))}
        </g>
      )}
      <path d={`M${x} ${base} Q ${x + lean * 0.3} ${base - stem * 0.6} ${tipX} ${tipY}`} stroke={dead ? '#78350f' : pot.light === 'dark' ? '#d9f99d' : '#16a34a'} strokeWidth="5" fill="none" strokeLinecap="round" />
      {leaves.map((k) => {
        const t = (k + 1) / (pot.leaves + 1);
        const lx = x + lean * 0.3 * t * 2 * (1 - t) + lean * t * t;
        const ly = base - stem * t + droop * stem * 0.25 * t * t;
        const side = k % 2 === 0 ? -1 : 1;
        const size = pot.light === 'dark' ? 7 : 13;
        const angle = side * (35 + droop * 60);
        return (
          <ellipse key={k} cx={lx + side * size * 0.8} cy={ly} rx={size} ry={size * 0.45} fill={leafColour} stroke="white" strokeWidth="1" transform={`rotate(${angle} ${lx} ${ly})`} />
        );
      })}
      {!dead && pot.light === 'sun' && pot.height > 16 && <circle cx={tipX} cy={tipY - 6} r="8" fill="#f472b6" stroke="white" />}
      <path d={`M${x - 52} ${base} H${x + 52} L${x + 42} ${base + 46} H${x - 42}Z`} fill="#c2410c" stroke="white" strokeWidth="1.5" />
      <rect x={x - 56} y={base - 8} width="112" height="12" rx="4" fill={soil} stroke="white" strokeWidth="1.5" />
      {pot.water === 'lots' && <ellipse cx={x} cy={base - 9} rx="44" ry="4" fill="#38bdf8" opacity="0.7" />}
      <text x={x} y={base + 30} textAnchor="middle" className="lab-svg-title">{name}</text>
      <text x={x} y={base + 62} textAnchor="middle" className="lab-svg-label">{pot.height.toFixed(1)} cm</text>
    </g>
  );
}
