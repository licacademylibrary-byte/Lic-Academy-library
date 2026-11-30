// Grade 3 · Solid, liquid and gas. Heat or cool water and watch its particles; the thermometer pauses at 0 °C and
// 100 °C while the water changes state (the heat goes into breaking particles apart, not into warming them).
import { RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LabButton, LineChart, Readout, Slider, SimStatus, useFrame } from '../kit';
import type { SimProps } from '../types';

const N = 64;
const W = 360;
const H = 300;
const BOX = { x0: 40, x1: 320, y0: 30, y1: 250 };

/** Energy -> temperature, melted fraction and boiled fraction. */
function stateOf(E: number) {
  if (E < 30) return { T: -30 + E, melt: 0, boil: 0 };
  if (E < 110) return { T: 0, melt: (E - 30) / 80, boil: 0 };
  if (E < 210) return { T: E - 110, melt: 1, boil: 0 };
  if (E < 290) return { T: 100, melt: 1, boil: (E - 210) / 80 };
  return { T: Math.min(130, 100 + (E - 290)), melt: 1, boil: 1 };
}

interface P { x: number; y: number; vx: number; vy: number; sx: number; sy: number }

export function StatesOfMatter({ onGoal, onLog }: SimProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [burner, setBurner] = useState(0); // -2 freezer ... +2 strong flame
  const E = useRef(15);
  const melted = useRef(false);
  const flags = useRef({ meltLogged: false, boilLogged: false, plateau0: false });
  const [shown, setShown] = useState(() => stateOf(15));
  const [temps, setTemps] = useState<number[]>([-15]);
  const sample = useRef(0);
  const parts = useRef<P[]>(
    Array.from({ length: N }, (_, i) => {
      const col = i % 11;
      const row = Math.floor(i / 11);
      const sx = 110 + col * 14 + (row % 2) * 7;
      const sy = BOX.y1 - 14 - row * 13;
      return { x: sx, y: sy, vx: 0, vy: 0, sx, sy };
    }),
  );

  useFrame((dt) => {
    E.current = Math.max(0, Math.min(320, E.current + burner * 14 * dt));
    const st = stateOf(E.current);
    const speed = 40 + Math.max(0, st.T + 30) * 2.2;
    const ps = parts.current;
    for (let i = 0; i < N; i++) {
      const p = ps[i];
      const rank = (i * 37) % N; // spreads melting/boiling across the block
      const isGas = rank < st.boil * N;
      const isLiquid = !isGas && rank < st.melt * N;
      if (!isGas && !isLiquid) {
        // solid: held in place, only vibrating
        const jig = 0.6 + Math.max(0, st.T + 30) / 12;
        p.x += (p.sx - p.x) * 0.25 + (Math.random() - 0.5) * jig;
        p.y += (p.sy - p.y) * 0.25 + (Math.random() - 0.5) * jig;
        p.vx = 0;
        p.vy = 0;
        continue;
      }
      if (isLiquid) {
        p.vy += 520 * dt; // gravity keeps a liquid at the bottom
        p.vx += (Math.random() - 0.5) * speed * 0.9;
        p.vy += (Math.random() - 0.5) * speed * 0.5;
        const damp = Math.exp(-3.2 * dt);
        p.vx *= damp;
        p.vy *= damp;
      } else {
        // gas: fast and free; nudge towards the gas speed for this temperature
        const v = Math.hypot(p.vx, p.vy) || 1;
        const target = speed * 2.4;
        p.vx += (Math.random() - 0.5) * 30;
        p.vy += (Math.random() - 0.5) * 30 - 10 * dt;
        p.vx *= 1 + (target / v - 1) * 0.08;
        p.vy *= 1 + (target / v - 1) * 0.08;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.x < BOX.x0 + 6) { p.x = BOX.x0 + 6; p.vx = Math.abs(p.vx); }
      if (p.x > BOX.x1 - 6) { p.x = BOX.x1 - 6; p.vx = -Math.abs(p.vx); }
      if (p.y < BOX.y0 + 6) { p.y = BOX.y0 + 6; p.vy = Math.abs(p.vy); }
      if (p.y > BOX.y1 - 6) { p.y = BOX.y1 - 6; p.vy = -Math.abs(p.vy) * 0.4; }
    }
    // Liquid particles push each other apart, so the liquid spreads and fills the bottom.
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const a = ps[i];
        const b = ps[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > 0 && d2 < 144) {
          const d = Math.sqrt(d2);
          const push = (12 - d) * 0.5;
          const ux = dx / d;
          const uy = dy / d;
          a.x -= ux * push * 0.5; a.y -= uy * push * 0.5;
          b.x += ux * push * 0.5; b.y += uy * push * 0.5;
        }
      }
    }
    draw(canvasRef.current, ps, st, burner);

    // Goals and notebook.
    if (st.melt > 0 && st.melt < 1 && burner > 0 && !flags.current.plateau0) {
      flags.current.plateau0 = true;
      onLog('The ice is melting, but the thermometer stays at 0 °C.');
    }
    if (st.melt >= 1 && !melted.current) {
      melted.current = true;
      onGoal('melt');
      if (!flags.current.meltLogged) onLog('All the ice melted into liquid water.');
      flags.current.meltLogged = true;
    }
    if (st.boil > 0.25) {
      onGoal('boil');
      if (!flags.current.boilLogged) onLog('At 100 °C the water boils: particles escape as a gas (steam).');
      flags.current.boilLogged = true;
    }
    if (melted.current && st.melt === 0) {
      onGoal('freeze');
      onLog('The water froze back into solid ice.');
      melted.current = false;
    }
    sample.current += dt;
    if (sample.current > 0.4) {
      sample.current = 0;
      setShown(st);
      setTemps((t) => [...t, Math.round(st.T)].slice(-90));
    }
  });

  // Draw once straight away (before the first frame) so the beaker is never blank.
  useEffect(() => draw(canvasRef.current, parts.current, stateOf(E.current), 0), []);

  function reset() {
    E.current = 15;
    melted.current = false;
    setBurner(0);
    setTemps([-15]);
    parts.current.forEach((p) => { p.x = p.sx; p.y = p.sy; p.vx = 0; p.vy = 0; });
  }

  const phase = shown.boil >= 1 ? 'Gas (steam)' : shown.boil > 0 ? 'Boiling: liquid + gas' : shown.melt >= 1 ? 'Liquid water' : shown.melt > 0 ? 'Melting: solid + liquid' : 'Solid ice';
  return (
    <div className="lab-sim">
      <div className="lab-stage lab-stage-center">
        <canvas ref={canvasRef} width={W} height={H} className="lab-canvas" style={{ aspectRatio: `${W} / ${H}` }} aria-label={`Beaker of water particles: ${phase}, ${Math.round(shown.T)} degrees Celsius`} role="img" />
        <Thermo T={shown.T} />
      </div>
      <div className="lab-readouts">
        <Readout label="Temperature" value={Math.round(shown.T)} unit="°C" tone={shown.T >= 100 ? 'bad' : shown.T <= 0 ? 'good' : undefined} />
        <Readout label="State" value={phase} />
        <Readout label="Melted" value={Math.round(shown.melt * 100)} unit="%" />
        <Readout label="Turned to gas" value={Math.round(shown.boil * 100)} unit="%" />
      </div>
      <div className="lab-controls">
        <div className="min-w-[220px] flex-1">
          <Slider label="Burner" value={burner} min={-2} max={2} step={1} onChange={(v) => { setBurner(v); if (v) onLog(v > 0 ? 'You turned on the heat.' : 'You switched on the cooling.'); }}
            format={(v) => ['❄️❄️ Strong cooling', '❄️ Cooling', 'Off', '🔥 Heating', '🔥🔥 Strong heating'][v + 2]} />
        </div>
        <LabButton tone="ghost" onClick={reset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Back to ice
        </LabButton>
      </div>
      <LineChart yMin={-30} yMax={130} xLabel="time" yLabel="Temperature (°C)" series={[{ label: 'Temperature (°C)', color: '#f97316', points: temps }]} />
      <SimStatus>{phase} at {Math.round(shown.T)} °C.</SimStatus>
    </div>
  );
}

function Thermo({ T }: { T: number }) {
  const f = (T + 30) / 160;
  return (
    <svg viewBox="0 0 64 300" className="lab-thermo" aria-hidden="true">
      <rect x="14" y="14" width="12" height="236" rx="6" fill="white" fillOpacity="0.15" stroke="white" strokeOpacity="0.7" />
      <rect x="16" y={16 + 232 * (1 - f)} width="8" height={232 * f} rx="4" fill="#ef4444" className="lab-thermo-fill" />
      <circle cx="20" cy="262" r="13" fill="#ef4444" stroke="white" strokeOpacity="0.7" />
      {[0, 100].map((t) => (
        <g key={t}>
          <line x1="28" x2="36" y1={16 + 232 * (1 - (t + 30) / 160)} y2={16 + 232 * (1 - (t + 30) / 160)} stroke="white" />
          <text x="38" y={20 + 232 * (1 - (t + 30) / 160)} fontSize="12" fontWeight="700" fill="white">{t}°C</text>
        </g>
      ))}
    </svg>
  );
}

function draw(c: HTMLCanvasElement | null, ps: P[], st: ReturnType<typeof stateOf>, burner: number) {
  if (!c) return;
  const ctx = c.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, W, H);
  // beaker
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(BOX.x0, BOX.y0 - 10);
  ctx.lineTo(BOX.x0, BOX.y1);
  ctx.lineTo(BOX.x1, BOX.y1);
  ctx.lineTo(BOX.x1, BOX.y0 - 10);
  ctx.stroke();
  // burner / freezer
  if (burner > 0) {
    for (let k = 0; k < 5; k++) {
      const x = 120 + k * 30;
      const h = 14 + burner * 7 + Math.random() * 8;
      const g = ctx.createLinearGradient(x, H, x, H - h - 20);
      g.addColorStop(0, '#2563eb');
      g.addColorStop(0.4, '#f97316');
      g.addColorStop(1, 'rgba(250,204,21,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(x, H - 18, 9, h, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (burner < 0) {
    ctx.fillStyle = 'rgba(186,230,253,0.85)';
    ctx.font = '22px system-ui';
    for (let k = 0; k < 5; k++) ctx.fillText('❄', 112 + k * 30, H - 14);
  }
  const hot = Math.max(0, Math.min(1, (st.T + 30) / 160));
  const colour = `rgb(${Math.round(80 + 175 * hot)}, ${Math.round(170 - 60 * hot)}, ${Math.round(255 - 200 * hot)})`;
  for (const p of ps) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}
