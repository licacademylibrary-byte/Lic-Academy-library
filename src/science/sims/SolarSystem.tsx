// Grade 5 · The solar system. A 3D model (Three.js, loaded on demand) you can turn, zoom and speed up;
// tap a planet to study it. Falls back to a flat 2D view if the device cannot show 3D.
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LabButton, Readout, Slider, SimStatus, useFrame } from '../kit';
import type { PlanetSpec, SolarHandle } from '../three/solar3d';
import type { SimProps } from '../types';

interface Planet extends PlanetSpec {
  distance: string; // from the Sun
  day: string;
  year: string;
  fact: string;
  kind: 'Rocky' | 'Gas giant' | 'Ice giant';
}

const PLANETS: Planet[] = [
  { name: 'Mercury', color: '#a8a29e', size: 0.5, orbit: 8, periodDays: 88, distance: '58 million km', day: '59 Earth days', year: '88 days', kind: 'Rocky', fact: 'The smallest planet and the closest to the Sun. It has almost no air, so it is very hot by day and freezing at night.' },
  { name: 'Venus', color: '#e7c27d', size: 0.9, orbit: 11, periodDays: 225, distance: '108 million km', day: '243 Earth days', year: '225 days', kind: 'Rocky', fact: 'The hottest planet: its thick clouds trap heat like a blanket. It spins backwards compared with most planets.' },
  { name: 'Earth', color: '#3b82f6', size: 1, orbit: 14.5, periodDays: 365.25, distance: '150 million km', day: '24 hours', year: '365 days', kind: 'Rocky', fact: 'Our home: the only planet known to have liquid water on its surface and life.', bands: ['#22c55e', '#e2e8f0', '#22c55e'] },
  { name: 'Mars', color: '#dc6b3c', size: 0.7, orbit: 18.5, periodDays: 687, distance: '228 million km', day: '24.6 hours', year: '687 days', kind: 'Rocky', fact: 'The red planet: its soil contains rusty iron. It has the tallest volcano in the solar system, Olympus Mons.' },
  { name: 'Jupiter', color: '#d6a26b', size: 2.6, orbit: 26, periodDays: 4333, distance: '778 million km', day: '10 hours', year: '12 years', kind: 'Gas giant', fact: 'The biggest planet: more than 1,300 Earths could fit inside it. Its Great Red Spot is a giant storm.', bands: ['#f5deb3', '#b45309', '#f5deb3', '#92400e', '#f5deb3'] },
  { name: 'Saturn', color: '#e3c98f', size: 2.2, orbit: 34, periodDays: 10759, distance: '1.4 billion km', day: '10.7 hours', year: '29 years', kind: 'Gas giant', fact: 'Famous for its bright rings, made of ice and rock. It is so light it would float in a giant bathtub!', ring: true, bands: ['#f5e6c8', '#c8a66a', '#f5e6c8'] },
  { name: 'Uranus', color: '#7dd3fc', size: 1.6, orbit: 41, periodDays: 30687, distance: '2.9 billion km', day: '17 hours', year: '84 years', kind: 'Ice giant', fact: 'It spins on its side, like a ball rolling around the Sun.' },
  { name: 'Neptune', color: '#3b5bdb', size: 1.55, orbit: 47, periodDays: 60190, distance: '4.5 billion km', day: '16 hours', year: '165 years', kind: 'Ice giant', fact: 'The farthest planet, with the fastest winds in the solar system: over 2,000 km/h.' },
];

const SPEEDS = [1, 7, 30, 120, 365];
const SPEED_LABEL = ['1 day per second', '1 week per second', '1 month per second', '4 months per second', '1 year per second'];

export function SolarSystem({ onGoal, onLog }: SimProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handle = useRef<SolarHandle | null>(null);
  const [mode, setMode] = useState<'loading' | '3d' | '2d'>('loading');
  const [speedIx, setSpeedIx] = useState(2);
  const [paused, setPaused] = useState(false);
  const [days, setDays] = useState(0);
  const daysRef = useRef(0);
  const [selected, setSelected] = useState<string | null>(null);
  const yearLogged = useRef(0);

  function choose(name: string | null) {
    setSelected(name);
    handle.current?.select(name);
    if (!name) return;
    onLog(`You studied ${name}: one year there lasts ${PLANETS.find((p) => p.name === name)!.year}.`);
    if (name === 'Mercury') onGoal('fastest');
    if (name === 'Jupiter') onGoal('biggest');
  }

  function tickDays(d: number) {
    daysRef.current = d;
    const years = Math.floor(d / 365.25);
    if (years > yearLogged.current) {
      yearLogged.current = years;
      onGoal('year');
      onLog(`Earth went all the way round the Sun: ${years} year${years > 1 ? 's' : ''} passed.`);
    }
  }

  // Load the 3D scene on demand; use the 2D view if WebGL or the module is unavailable.
  useEffect(() => {
    let alive = true;
    const canvas = canvasRef.current;
    const webgl = (() => {
      try {
        const c = document.createElement('canvas');
        return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
      } catch {
        return false;
      }
    })();
    if (!canvas || !webgl) {
      setMode('2d');
      return;
    }
    import(/* @vite-ignore */ `${import.meta.env.BASE_URL}vendor/solar3d.js`)
      .then((mod: { mount: typeof import('../three/solar3d').mount }) => {
        if (!alive) return;
        const lite = window.matchMedia('(max-width: 640px)').matches;
        handle.current = mod.mount(canvas, PLANETS, { onSelect: choose, onTick: tickDays, lite });
        handle.current.setSpeed(SPEEDS[speedIx]);
        setMode('3d');
      })
      .catch(() => alive && setMode('2d'));
    return () => {
      alive = false;
      handle.current?.dispose();
      handle.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The 2D view keeps its own clock.
  const angles = useRef(PLANETS.map((_, i) => i * 1.7));
  const [, setFrame] = useState(0);
  useFrame((dt) => {
    if (mode !== '2d' || paused) return;
    const dd = SPEEDS[speedIx] * dt;
    const d = daysRef.current + dd;
    PLANETS.forEach((p, i) => (angles.current[i] += (dd / p.periodDays) * Math.PI * 2));
    tickDays(d);
    setFrame((f) => (f + 1) % 1e6);
  }, mode === '2d');

  // Show the day counter a few times a second (not every frame).
  useEffect(() => {
    const t = window.setInterval(() => setDays(daysRef.current), 200);
    return () => window.clearInterval(t);
  }, []);

  const sel = PLANETS.find((p) => p.name === selected) ?? null;
  return (
    <div className="lab-sim">
      <div className="lab-stage lab-stage-space">
        <canvas ref={canvasRef} className="lab-canvas-3d" style={{ display: mode === '2d' ? 'none' : 'block' }} aria-label="3D model of the solar system. Drag to turn it, pinch or scroll to zoom, tap a planet to study it." role="img" />
        {mode === 'loading' && <p className="lab-stage-note">Building the solar system…</p>}
        {mode === '2d' && <Flat angles={angles.current} selected={selected} onPick={choose} />}
        {mode === '3d' && <p className="lab-stage-hint">Drag to turn · pinch to zoom · tap a planet</p>}
      </div>
      <div className="lab-planet-picker" role="group" aria-label="Choose a planet">
        {PLANETS.map((p) => (
          <button key={p.name} type="button" aria-pressed={selected === p.name} onClick={() => choose(selected === p.name ? null : p.name)} className="lab-planet-btn">
            <i style={{ background: p.color, width: 8 + p.size * 5, height: 8 + p.size * 5 }} aria-hidden="true" />
            {p.name}
          </button>
        ))}
      </div>
      {sel && (
        <div className="lab-panel lab-planet-card">
          <p className="lab-label">{sel.kind} planet · #{PLANETS.indexOf(sel) + 1} from the Sun</p>
          <h3 className="font-display text-xl font-bold">{sel.name}</h3>
          <div className="lab-readouts">
            <Readout label="Distance from Sun" value={sel.distance} />
            <Readout label="One year (orbit)" value={sel.year} />
            <Readout label="One day (spin)" value={sel.day} />
          </div>
          <p className="mt-2 text-sm">{sel.fact}</p>
        </div>
      )}
      <div className="lab-readouts">
        <Readout label="Earth days passed" value={Math.floor(days)} />
        <Readout label="Earth years" value={(days / 365.25).toFixed(2)} />
      </div>
      <div className="lab-controls">
        <div className="min-w-[220px] flex-1">
          <Slider label="Speed of time" value={speedIx} min={0} max={SPEEDS.length - 1} onChange={(v) => { setSpeedIx(v); handle.current?.setSpeed(SPEEDS[v]); }} format={(v) => SPEED_LABEL[v]} />
        </div>
        <LabButton onClick={() => { const p = !paused; setPaused(p); handle.current?.setPaused(p); }}>
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />} {paused ? 'Play' : 'Pause'}
        </LabButton>
      </div>
      <SimStatus>
        {sel ? `${sel.name}: a year lasts ${sel.year}.` : 'Tap a planet to study it. Planets closer to the Sun go round faster.'}
      </SimStatus>
    </div>
  );
}

function Flat({ angles, selected, onPick }: { angles: number[]; selected: string | null; onPick: (n: string) => void }) {
  return (
    <svg viewBox="-52 -52 104 104" className="lab-svg" role="img" aria-label="Solar system seen from above">
      <circle r="4.2" fill="#fbbf24" />
      {PLANETS.map((p, i) => {
        const x = Math.cos(angles[i]) * p.orbit;
        const y = Math.sin(angles[i]) * p.orbit;
        return (
          <g key={p.name}>
            <circle r={p.orbit} fill="none" stroke="white" strokeOpacity={selected === p.name ? 0.7 : 0.18} strokeWidth="0.3" />
            <g onClick={() => onPick(p.name)} className="lab-draggable" role="button" tabIndex={0} aria-label={p.name}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(p.name); } }}>
              <circle cx={x} cy={y} r={Math.max(2.5, p.size + 1.5)} fill="transparent" />
              <circle cx={x} cy={y} r={p.size * 0.8 + 0.4} fill={p.color} stroke={selected === p.name ? '#38bdf8' : 'none'} strokeWidth="0.5" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}
