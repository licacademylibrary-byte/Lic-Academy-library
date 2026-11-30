// Grade 6 · Food chains and ecosystems. Part 1: build a food chain (each link is checked).
// Part 2: a living meadow of grass, rabbits and foxes (a predator-prey model) you can disturb and watch recover.
import { Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LabButton, LineChart, Readout, Segmented, SimStatus, Slider } from '../kit';
import type { SimProps } from '../types';

// ---------- Part 1: food chain ----------
type Org = 'grass' | 'leaves' | 'grasshopper' | 'caterpillar' | 'rabbit' | 'frog' | 'bird' | 'snake' | 'fox' | 'hawk';
const ORGS: Array<{ id: Org; name: string; emoji: string; producer?: boolean; eats: Org[] }> = [
  { id: 'grass', name: 'Grass', emoji: '🌿', producer: true, eats: [] },
  { id: 'leaves', name: 'Tree leaves', emoji: '🍃', producer: true, eats: [] },
  { id: 'grasshopper', name: 'Grasshopper', emoji: '🦗', eats: ['grass'] },
  { id: 'caterpillar', name: 'Caterpillar', emoji: '🐛', eats: ['leaves'] },
  { id: 'rabbit', name: 'Rabbit', emoji: '🐇', eats: ['grass'] },
  { id: 'frog', name: 'Frog', emoji: '🐸', eats: ['grasshopper', 'caterpillar'] },
  { id: 'bird', name: 'Bird', emoji: '🐦', eats: ['caterpillar', 'grasshopper'] },
  { id: 'snake', name: 'Snake', emoji: '🐍', eats: ['frog', 'rabbit', 'bird'] },
  { id: 'fox', name: 'Fox', emoji: '🦊', eats: ['rabbit', 'bird'] },
  { id: 'hawk', name: 'Hawk', emoji: '🦅', eats: ['snake', 'rabbit', 'frog', 'bird'] },
];
const org = (id: Org) => ORGS.find((o) => o.id === id)!;

// ---------- Part 2: meadow model (weekly steps) ----------
const P = { rG: 0.15, a: 0.001, b: 0.3, mR: 0.05, c: 0.02, d: 0.2, mF: 0.1 };
interface Pop { G: number; R: number; F: number }
function week(p: Pop, K: number): Pop {
  const eat = P.a * p.G * p.R;
  let G = p.G + P.rG * p.G * (1 - p.G / K) - eat;
  let R = p.R + P.b * eat - P.mR * p.R - P.c * p.R * p.F;
  let F = p.F + P.d * P.c * p.R * p.F - P.mF * p.F;
  G = Math.max(5, G);
  R = R < 0.5 ? 0 : R;
  F = F < 0.5 ? 0 : F;
  return { G, R, F };
}

export function FoodWeb(props: SimProps) {
  const [part, setPart] = useState<'chain' | 'meadow'>('chain');
  return (
    <div className="lab-sim">
      <Segmented label="Part" value={part} onChange={setPart} options={[{ id: 'chain', label: '1 · Build a food chain' }, { id: 'meadow', label: '2 · Living meadow' }]} />
      {part === 'chain' ? <Chain {...props} /> : <Meadow {...props} />}
    </div>
  );
}

function Chain({ onGoal, onLog }: SimProps) {
  const [chain, setChain] = useState<Array<Org | null>>([null, null, null, null]);
  const links = chain.map((o, i) => {
    if (!o) return null;
    if (i === 0) return org(o).producer ? { ok: true, msg: `${org(o).name} makes its own food from sunlight: a producer.` } : { ok: false, msg: `A food chain starts with a plant (a producer), not a ${org(o).name.toLowerCase()}.` };
    const prev = chain[i - 1];
    if (!prev) return null;
    return org(o).eats.includes(prev)
      ? { ok: true, msg: `The ${org(o).name.toLowerCase()} eats the ${org(prev).name.toLowerCase()}.` }
      : { ok: false, msg: `A ${org(o).name.toLowerCase()} does not eat ${org(prev).name.toLowerCase()}.` };
  });
  const goodLen = (() => {
    let n = 0;
    for (const l of links) {
      if (!l || !l.ok) break;
      n++;
    }
    return n;
  })();

  function add(o: Org) {
    const i = chain.findIndex((c) => c === null);
    if (i < 0) return;
    const next = [...chain];
    next[i] = o;
    setChain(next);
    // check the new link
    const prev = i > 0 ? next[i - 1] : null;
    const ok = i === 0 ? Boolean(org(o).producer) : Boolean(prev && org(o).eats.includes(prev));
    let len = 0;
    for (let k = 0; k <= i; k++) {
      const x = next[k]!;
      const good = k === 0 ? org(x).producer : org(x).eats.includes(next[k - 1]!);
      if (!good) break;
      len++;
    }
    onLog(ok ? `Correct link: ${i === 0 ? `${org(o).name} is a producer` : `${org(prev!).name} → ${org(o).name}`}.` : `Not a link: ${i === 0 ? `${org(o).name} is not a producer` : `a ${org(o).name.toLowerCase()} does not eat ${org(prev!).name.toLowerCase()}`}.`);
    if (len >= 3) onGoal('chain');
    if (len >= 4) onLog(`Brilliant: a 4-link chain! ${next.map((x) => org(x!).name).join(' → ')}`);
  }
  function removeAt(i: number) {
    setChain((c) => c.map((x, k) => (k >= i ? null : x)));
  }

  return (
    <>
      <div className="lab-stage lab-stage-pad">
        <p className="lab-svg-label mb-3 text-center">Arrows mean “is eaten by”. Start with a producer.</p>
        <ol className="lab-chain" aria-label="Your food chain">
          {chain.map((o, i) => (
            <li key={i} className="lab-chain-item">
              {i > 0 && (
                <span className={`lab-chain-arrow ${links[i] ? (links[i]!.ok ? 'is-ok' : 'is-bad') : ''}`} aria-hidden="true">→</span>
              )}
              {o ? (
                <button type="button" onClick={() => removeAt(i)} className={`lab-chain-slot is-filled ${links[i]?.ok ? 'is-ok' : 'is-bad'}`} aria-label={`${org(o).name}, step ${i + 1}. ${links[i]?.msg ?? ''} Tap to remove.`}>
                  <span className="text-3xl" aria-hidden="true">{org(o).emoji}</span>
                  <span>{org(o).name}</span>
                </button>
              ) : (
                <span className="lab-chain-slot">{i === 0 ? 'Producer' : `Consumer ${i}`}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
      <div className="lab-org-grid" role="group" aria-label="Living things: tap to add to the chain">
        {ORGS.map((o) => (
          <button key={o.id} type="button" onClick={() => add(o.id)} disabled={chain.every((c) => c !== null)} className="lab-org">
            <span className="text-2xl" aria-hidden="true">{o.emoji}</span>
            {o.name}
          </button>
        ))}
      </div>
      <div className="lab-panel">
        {links.filter(Boolean).length === 0 ? (
          <p className="text-sm">Tap a living thing to add it to the chain.</p>
        ) : (
          <ul className="lab-link-notes">
            {links.map((l, i) => l && <li key={i} className={l.ok ? 'is-ok' : 'is-bad'}>{l.ok ? '✓' : '✗'} {l.msg}</li>)}
          </ul>
        )}
      </div>
      <div className="lab-controls">
        <LabButton tone="ghost" onClick={() => setChain([null, null, null, null])}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Clear chain
        </LabButton>
      </div>
      <SimStatus>{goodLen >= 3 ? `A correct food chain with ${goodLen} links!` : 'Build a chain of at least 3 correct links.'}</SimStatus>
    </>
  );
}

function Meadow({ onGoal, onLog }: SimProps) {
  const [startR, setStartR] = useState(40);
  const [startF, setStartF] = useState(8);
  const [drought, setDrought] = useState(false);
  const [pop, setPop] = useState<Pop>({ G: 600, R: 40, F: 8 });
  const [hist, setHist] = useState<Pop[]>([{ G: 600, R: 40, F: 8 }]);
  const [weekN, setWeekN] = useState(0);
  const [running, setRunning] = useState(false);
  const foxless = useRef<{ peak: number } | null>(null);
  const popRef = useRef(pop);
  popRef.current = pop;
  const cb = useRef({ onGoal, onLog });
  cb.current = { onGoal, onLog };
  const weekRef = useRef(0);
  weekRef.current = weekN;

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => {
      const p = week(popRef.current, drought ? 500 : 1000);
      popRef.current = p;
      setPop(p);
      setHist((h) => [...h, p].slice(-120));
      const n = weekRef.current + 1;
      weekRef.current = n;
      setWeekN(n);
      if (n >= 52 && p.R > 0 && p.F > 0 && p.G > 20) cb.current.onGoal('balance');
      if (p.F === 0 && p.R > 0) {
        const f = foxless.current ?? (foxless.current = { peak: p.R });
        if (p.R > f.peak) f.peak = p.R;
        else if (f.peak > 120 && p.R < f.peak * 0.7) {
          cb.current.onGoal('nofox');
          cb.current.onLog(`Without foxes the rabbits grew to ${Math.round(f.peak)}, ate most of the grass, then starved down to ${Math.round(p.R)}.`);
          foxless.current = { peak: Infinity };
        }
      }
    }, 140);
    return () => window.clearInterval(t);
  }, [running, drought]);

  function restart() {
    const p = { G: 600, R: startR, F: startF };
    setPop(p);
    popRef.current = p;
    setHist([p]);
    setWeekN(0);
    foxless.current = null;
  }
  function removeFoxes() {
    const p = { ...popRef.current, F: 0 };
    popRef.current = p;
    setPop(p);
    foxless.current = null;
    onLog(`Week ${weekN}: all the foxes were removed from the meadow.`);
    setRunning(true);
  }
  function addFoxes() {
    const p = { ...popRef.current, F: popRef.current.F + 5 };
    popRef.current = p;
    setPop(p);
    onLog(`Week ${weekN}: 5 foxes moved into the meadow.`);
  }

  const rabbits = Math.min(40, Math.round(pop.R / 5));
  const foxes = Math.min(16, Math.round(pop.F));
  const tufts = Math.round((pop.G / 1000) * 46);
  return (
    <>
      <div className="lab-stage">
        <svg viewBox="0 0 640 300" className="lab-svg" role="img" aria-label={`Meadow in week ${weekN}: grass ${Math.round(pop.G)}, ${Math.round(pop.R)} rabbits, ${Math.round(pop.F)} foxes`}>
          <rect x="0" y="120" width="640" height="180" fill={drought ? '#a16207' : '#166534'} opacity="0.55" />
          <circle cx="560" cy="58" r="26" fill="#facc15" opacity="0.9" />
          {Array.from({ length: tufts }, (_, i) => {
            const x = 18 + ((i * 137) % 604);
            const y = 150 + ((i * 53) % 130);
            return <path key={`g${i}`} d={`M${x} ${y} l-5 -14 M${x} ${y} l0 -17 M${x} ${y} l5 -14`} stroke={drought ? '#bef264' : '#4ade80'} strokeWidth="2.5" strokeLinecap="round" />;
          })}
          {Array.from({ length: rabbits }, (_, i) => (
            <text key={`r${i}`} x={30 + ((i * 89) % 580)} y={170 + ((i * 41) % 110)} fontSize="20" className="lab-hop" style={{ animationDelay: `${(i % 7) * 0.15}s` }}>🐇</text>
          ))}
          {Array.from({ length: foxes }, (_, i) => (
            <text key={`f${i}`} x={50 + ((i * 151) % 540)} y={160 + ((i * 67) % 120)} fontSize="24">🦊</text>
          ))}
          <text x="20" y="34" className="lab-svg-title">Week {weekN}</text>
          {drought && <text x="20" y="58" className="lab-svg-label">Drought: grass grows half as much</text>}
        </svg>
      </div>
      <div className="lab-readouts">
        <Readout label="Grass" value={Math.round(pop.G)} unit="kg" tone={pop.G < 150 ? 'bad' : undefined} />
        <Readout label="Rabbits" value={Math.round(pop.R)} />
        <Readout label="Foxes" value={Math.round(pop.F)} tone={pop.F === 0 ? 'warn' : undefined} />
      </div>
      <div className="lab-controls">
        <LabButton tone="primary" onClick={() => setRunning((r) => !r)}>
          {running ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />} {running ? 'Pause' : 'Run the meadow'}
        </LabButton>
        <LabButton onClick={removeFoxes} disabled={pop.F === 0}>Remove all foxes</LabButton>
        <LabButton onClick={addFoxes}>Add 5 foxes</LabButton>
        <LabButton onClick={() => { setDrought((d) => !d); onLog(drought ? 'The rain came back.' : `Week ${weekN}: a drought started.`); }}>{drought ? 'End the drought' : 'Start a drought'}</LabButton>
      </div>
      <div className="lab-two-col">
        <Slider label="Starting rabbits" value={startR} min={5} max={120} onChange={setStartR} />
        <Slider label="Starting foxes" value={startF} min={0} max={30} onChange={setStartF} />
      </div>
      <div className="lab-controls">
        <LabButton tone="ghost" onClick={restart}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Restart with these numbers
        </LabButton>
      </div>
      <LineChart
        yMax={260}
        xLabel="weeks"
        yLabel="Population"
        series={[
          { label: 'Grass (÷4)', color: '#22c55e', points: hist.map((h) => h.G / 4) },
          { label: 'Rabbits', color: '#e2e8f0', points: hist.map((h) => h.R) },
          { label: 'Foxes (×5)', color: '#f97316', points: hist.map((h) => h.F * 5) },
        ]}
      />
      <SimStatus>
        {pop.R === 0 ? 'The rabbits died out, so the foxes have nothing to eat.' : pop.F === 0 ? 'No foxes: watch what the rabbits and the grass do.' : `Week ${weekN}: ${Math.round(pop.R)} rabbits and ${Math.round(pop.F)} foxes.`}
      </SimStatus>
    </>
  );
}
