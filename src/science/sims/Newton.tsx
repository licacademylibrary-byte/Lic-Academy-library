// Grade 9 · Newton's laws. a = (F − friction) / m. Push a cart with a chosen force and mass, measure its
// acceleration, compare trials; push for only 1 s on a frictionless track to see the first law.
import { Play, RotateCcw } from 'lucide-react';
import { useRef, useState } from 'react';
import { LabButton, LineChart, Readout, Segmented, SimStatus, Slider, useFrame } from '../kit';
import type { SimProps } from '../types';

const G = 9.8;
const TRACK = 20; // metres
const SURFACES = { none: { name: 'No friction', mu: 0 }, ice: { name: 'Ice', mu: 0.03 }, wood: { name: 'Wood', mu: 0.12 } } as const;
type Surface = keyof typeof SURFACES;

interface Trial { n: number; F: number; m: number; surface: Surface; a: number; mode: 'hold' | 'tap' }

export function Newton({ onGoal, onLog }: SimProps) {
  const [F, setF] = useState(10);
  const [m, setM] = useState(5);
  const [surface, setSurface] = useState<Surface>('none');
  const [mode, setMode] = useState<'hold' | 'tap'>('hold');
  const [running, setRunning] = useState(false);
  const [trials, setTrials] = useState<Trial[]>([]);
  const st = useRef({ t: 0, x: 0, v: 0, a: 0, vs: [0] as number[], sample: 0 });
  const [, setTick] = useState(0);

  const mu = SURFACES[surface].mu;
  const friction = mu * m * G;

  const ended = useRef(true);
  useFrame((dt) => {
    if (ended.current) return;
    const s = st.current;
    const pushing = mode === 'hold' || s.t < 1;
    const push = pushing ? F : 0;
    // Friction only acts while moving (or if the push is bigger than it).
    let net = push;
    if (s.v > 1e-6) net -= friction;
    else net = Math.max(0, push - friction);
    const a = net / m;
    s.a = a;
    s.v = Math.max(0, s.v + a * dt);
    s.x += s.v * dt;
    s.t += dt;
    s.sample += dt;
    if (s.sample > 0.1) {
      s.sample = 0;
      s.vs.push(s.v);
    }
    const stopped = !pushing && s.v <= 0;
    if (s.x >= TRACK || s.t >= 12 || stopped) {
      ended.current = true;
      finish();
    }
    setTick((n) => (n + 1) % 1e6);
  }, running);

  function start() {
    st.current = { t: 0, x: 0, v: 0, a: 0, vs: [0], sample: 0 };
    ended.current = false;
    setRunning(true);
  }

  function finish() {
    setRunning(false);
    const s = st.current;
    // Measured acceleration while pushing: a = (F - friction) / m.
    const aPush = Math.max(0, F - friction) / m;
    const trial: Trial = { n: trials.length + 1, F, m, surface, a: Math.round(aPush * 100) / 100, mode };
    const next = [...trials, trial].slice(-8);
    setTrials(next);
    onLog(
      mode === 'hold'
        ? `Trial ${trial.n}: F = ${F} N, m = ${m} kg on ${SURFACES[surface].name.toLowerCase()} → a = ${trial.a.toFixed(2)} m/s².`
        : `Trial ${trial.n}: pushed for 1 s, then let go. ${surface === 'none' ? `It kept moving at ${s.v.toFixed(2)} m/s.` : `Friction slowed it to a stop after ${s.x.toFixed(1)} m.`}`,
    );
    if (mode === 'hold') {
      if (Math.abs(trial.a - 2) <= 0.05) onGoal('exact');
      for (const p of next.slice(0, -1)) {
        if (p.mode !== 'hold' || p.surface !== 'none' || trial.surface !== 'none') continue;
        if (p.m === trial.m && p.F > 0 && Math.abs(trial.F / p.F - 2) < 0.01 && Math.abs(trial.a / p.a - 2) < 0.05) onGoal('double');
        if (p.F === trial.F && trial.m > p.m && trial.a < p.a) onGoal('heavy');
        if (p.F === trial.F && trial.m < p.m && trial.a > p.a) onGoal('heavy');
      }
    } else if (surface === 'none' && s.v > 0) onGoal('first');
  }

  function reset() {
    ended.current = true;
    setRunning(false);
    st.current = { t: 0, x: 0, v: 0, a: 0, vs: [0], sample: 0 };
    setTrials([]);
  }

  const s = st.current;
  const px = (x: number) => 40 + (x / TRACK) * 560;
  const cartX = px(Math.min(TRACK, s.x));
  const pushingNow = running && (mode === 'hold' || s.t < 1);
  return (
    <div className="lab-sim">
      <div className="lab-stage">
        <svg viewBox="0 0 640 260" className="lab-svg" role="img" aria-label={`Cart at ${s.x.toFixed(1)} metres, speed ${s.v.toFixed(1)} metres per second`}>
          <rect x="30" y="182" width="580" height="12" rx="4" fill={surface === 'ice' ? '#bae6fd' : surface === 'wood' ? '#b45309' : '#475569'} opacity="0.9" />
          {Array.from({ length: TRACK / 2 + 1 }, (_, i) => (
            <g key={i}>
              <line x1={px(i * 2)} x2={px(i * 2)} y1="196" y2="206" stroke="white" strokeOpacity="0.6" />
              <text x={px(i * 2)} y="222" textAnchor="middle" className="lab-svg-small">{i * 2} m</text>
            </g>
          ))}
          <g transform={`translate(${cartX} 0)`}>
            <rect x="-30" y="140" width="60" height="34" rx="6" fill="#8b5cf6" stroke="white" strokeWidth="2" />
            {Array.from({ length: m }, (_, k) => (
              <rect key={k} x={-26 + (k % 5) * 11} y={128 - Math.floor(k / 5) * 12} width="9" height="11" rx="2" fill="#94a3b8" stroke="white" strokeWidth="1" />
            ))}
            <circle cx="-17" cy="178" r="8" fill="#1e293b" stroke="white" strokeWidth="2" />
            <circle cx="17" cy="178" r="8" fill="#1e293b" stroke="white" strokeWidth="2" />
            {(pushingNow || !running) && F > 0 && (
              <g opacity={pushingNow ? 1 : 0.45}>
                <line x1={-34 - F * 4} x2="-36" y1="157" y2="157" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />
                <path d="M-36 149 L-28 157 L-36 165Z" fill="#facc15" />
                <text x={-36 - F * 2} y="146" textAnchor="middle" className="lab-svg-small">F = {F} N</text>
              </g>
            )}
            {friction > 0 && (running ? s.v > 0 : true) && (
              <g opacity="0.85">
                <line x1="34" x2={34 + friction * 4} y1="184" y2="184" stroke="#fb7185" strokeWidth="4" />
                <text x={36 + friction * 2} y="174" textAnchor="middle" className="lab-svg-small">friction {friction.toFixed(1)} N</text>
              </g>
            )}
          </g>
          <text x="30" y="40" className="lab-svg-title">t = {s.t.toFixed(1)} s</text>
          <text x="30" y="64" className="lab-svg-label">v = {s.v.toFixed(2)} m/s · a = {(running ? s.a : 0).toFixed(2)} m/s²</text>
        </svg>
      </div>
      <div className="lab-two-col">
        <Slider label="Force (push)" value={F} min={0} max={20} unit="N" onChange={setF} />
        <Slider label="Mass of cart" value={m} min={1} max={10} unit="kg" onChange={setM} />
      </div>
      <div className="lab-controls">
        <Segmented label="Surface" value={surface} onChange={setSurface} options={(Object.keys(SURFACES) as Surface[]).map((k) => ({ id: k, label: SURFACES[k].name }))} />
        <Segmented label="Push" value={mode} onChange={setMode} options={[{ id: 'hold', label: 'Push the whole time' }, { id: 'tap', label: 'Push for 1 second' }]} />
      </div>
      <div className="lab-readouts">
        <Readout label="Predicted a = (F − friction) ÷ m" value={(Math.max(0, F - friction) / m).toFixed(2)} unit="m/s²" />
        <Readout label="Speed" value={s.v.toFixed(2)} unit="m/s" />
        <Readout label="Distance" value={Math.min(TRACK, s.x).toFixed(1)} unit="m" />
      </div>
      <div className="lab-controls">
        <LabButton tone="primary" onClick={start} disabled={running}>
          <Play className="h-4 w-4" aria-hidden="true" /> {running ? 'Running…' : 'Run trial'}
        </LabButton>
        <LabButton tone="ghost" onClick={reset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Clear trials
        </LabButton>
      </div>
      <LineChart yMax={Math.max(4, ...s.vs) * 1.05} xLabel="time" yLabel="Speed (m/s)" series={[{ label: 'Speed (m/s) over time', color: '#a78bfa', points: s.vs }]} />
      {trials.length > 0 && (
        <div className="lab-table-wrap">
          <table className="lab-table">
            <caption className="sr-only">Your trials</caption>
            <thead>
              <tr><th>#</th><th>Force (N)</th><th>Mass (kg)</th><th>Surface</th><th>Push</th><th>a (m/s²)</th></tr>
            </thead>
            <tbody>
              {trials.map((t) => (
                <tr key={t.n}><td>{t.n}</td><td>{t.F}</td><td>{t.m}</td><td>{SURFACES[t.surface].name}</td><td>{t.mode === 'hold' ? 'whole time' : '1 s'}</td><td>{t.a.toFixed(2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <SimStatus>{running ? 'The cart is moving…' : 'Choose a force, a mass and a surface, then run a trial.'}</SimStatus>
    </div>
  );
}
