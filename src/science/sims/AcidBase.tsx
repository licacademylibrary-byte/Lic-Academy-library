// Grade 8 · Acids, bases and indicators. Pour household liquids into red-cabbage indicator; the pH comes from the
// acid and base actually in the beaker, so adding a base to an acid really neutralises it.
import { RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LabButton, Readout, SimStatus } from '../kit';
import type { SimProps } from '../types';

interface Liquid { id: string; name: string; pH: number; cap: number; color: string; warn?: string }
// cap = how much acid (pH < 7) or base (pH > 7) it carries, in equivalents per litre
const LIQUIDS: Liquid[] = [
  { id: 'lemon', name: 'Lemon juice', pH: 2.2, cap: 0.9, color: '#fde047' },
  { id: 'vinegar', name: 'Vinegar', pH: 2.8, cap: 0.8, color: '#fef3c7' },
  { id: 'water', name: 'Pure water', pH: 7, cap: 0, color: '#e0f2fe' },
  { id: 'soda', name: 'Baking soda solution', pH: 8.5, cap: 0.6, color: '#f8fafc' },
  { id: 'soap', name: 'Soapy water', pH: 10, cap: 0.1, color: '#bae6fd' },
  { id: 'drain', name: 'Drain cleaner', pH: 13.5, cap: 1.0, color: '#ddd6fe', warn: 'Corrosive! Only ever in a virtual lab.' },
];
const POUR = 5; // mL per tap
const START = 50; // mL of indicator in the beaker
const MAX = 250;

// Red cabbage indicator colours.
const STOPS: Array<[number, [number, number, number]]> = [
  [1, [220, 20, 60]], [3, [236, 72, 153]], [5, [168, 85, 247]], [7, [124, 58, 237]],
  [8, [59, 130, 246]], [9.5, [16, 185, 129]], [11.5, [132, 204, 22]], [13.5, [234, 179, 8]],
];
function cabbage(pH: number) {
  if (pH <= STOPS[0][0]) return `rgb(${STOPS[0][1].join(',')})`;
  for (let i = 1; i < STOPS.length; i++) {
    const [p1, c1] = STOPS[i];
    const [p0, c0] = STOPS[i - 1];
    if (pH <= p1) {
      const t = (pH - p0) / (p1 - p0);
      return `rgb(${c0.map((v, k) => Math.round(v + (c1[k] - v) * t)).join(',')})`;
    }
  }
  return `rgb(${STOPS[STOPS.length - 1][1].join(',')})`;
}

interface Mix { V: number; acid: number; base: number; acidPH: number; basePH: number } // acid/base in milli-equivalents
function pHof(m: Mix) {
  const net = m.acid - m.base;
  if (Math.abs(net) < 1e-9) return 7;
  const conc = Math.abs(net) / m.V; // eq/L (meq/mL)
  // How strong the leftover acid/base is, compared with the pure liquid it came from.
  const f = Math.min(1, Math.log10(1 + 999 * Math.min(1, conc / 0.9)) / 3);
  return net > 0 ? 7 - (7 - m.acidPH) * f : 7 + (m.basePH - 7) * f;
}

export function AcidBase({ onGoal, onLog }: SimProps) {
  const [mix, setMix] = useState<Mix>({ V: START, acid: 0, base: 0, acidPH: 7, basePH: 7 });
  const [pouring, setPouring] = useState<Liquid | null>(null);
  const [fizz, setFizz] = useState(0);
  const [litmus, setLitmus] = useState<null | 'red' | 'blue'>(null);
  const wasExtreme = useRef(false);
  const pH = pHof(mix);
  const colour = cabbage(pH);
  const kind = pH < 6.5 ? 'Acidic' : pH > 7.5 ? 'Alkaline (basic)' : 'Neutral';

  useEffect(() => {
    if (!pouring) return;
    const t = window.setTimeout(() => setPouring(null), 650);
    return () => window.clearTimeout(t);
  }, [pouring]);
  useEffect(() => {
    if (!fizz) return;
    const t = window.setTimeout(() => setFizz(0), 1600);
    return () => window.clearTimeout(t);
  }, [fizz]);

  function pour(l: Liquid) {
    if (mix.V + POUR > MAX) {
      onLog('The beaker is full. Empty it to start again.');
      return;
    }
    const eq = l.cap * POUR; // milli-equivalents
    const next: Mix = { ...mix, V: mix.V + POUR };
    if (l.pH < 7) {
      next.acid += eq;
      next.acidPH = mix.acid > 0 ? (mix.acidPH * mix.acid + l.pH * eq) / (mix.acid + eq) : l.pH;
    } else if (l.pH > 7) {
      next.base += eq;
      next.basePH = mix.base > 0 ? (mix.basePH * mix.base + l.pH * eq) / (mix.base + eq) : l.pH;
    }
    // Acid + baking soda gives carbon dioxide bubbles.
    if ((l.id === 'soda' && mix.acid > mix.base) || (l.pH < 7 && mix.base > mix.acid && mix.basePH < 9.5)) {
      setFizz((n) => n + 1);
      onLog('Fizz! The acid and the baking soda react and make carbon dioxide gas.');
    }
    const before = pHof(mix);
    const after = pHof(next);
    setMix(next);
    setPouring(l);
    setLitmus(null);
    onLog(`+${POUR} mL ${l.name.toLowerCase()}: pH ${before.toFixed(1)} → ${after.toFixed(1)}.${l.warn ? ` ${l.warn}` : ''}`);
    if (after < 4) onGoal('acid');
    if (after >= 9 && after <= 11.5) onGoal('green');
    if (after < 5 || after > 9) wasExtreme.current = true;
    if (wasExtreme.current && after >= 6.5 && after <= 7.5 && (next.acid > 0 && next.base > 0)) {
      onGoal('neutral');
      onLog(`Neutralised! The acid and base cancelled out: pH ${after.toFixed(1)}.`);
      wasExtreme.current = false;
    }
  }

  function empty() {
    setMix({ V: START, acid: 0, base: 0, acidPH: 7, basePH: 7 });
    setLitmus(null);
    wasExtreme.current = false;
  }

  const fill = (mix.V / MAX) * 230;
  const litmusColour = litmus === 'blue' ? (pH < 6.5 ? '#ef4444' : '#3b82f6') : litmus === 'red' ? (pH > 7.5 ? '#3b82f6' : '#ef4444') : null;

  return (
    <div className="lab-sim">
      <div className="lab-stage">
        <svg viewBox="0 0 640 440" className="lab-svg" role="img" aria-label={`Beaker of indicator, pH ${pH.toFixed(1)}, ${kind}`}>
          {/* bottles */}
          {LIQUIDS.map((l, i) => {
            const x = 60 + i * 104;
            const active = pouring?.id === l.id;
            return (
              <g key={l.id} transform={`translate(${x} ${active ? 30 : 46}) rotate(${active ? (x < 320 ? 35 : -35) : 0})`} onClick={() => pour(l)} className="lab-draggable lab-bottle" role="button" tabIndex={0}
                aria-label={`Pour ${POUR} mL of ${l.name}`} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pour(l); } }}>
                <rect x="-22" y="-6" width="44" height="64" rx="8" fill={l.color} stroke="white" strokeWidth="2" />
                <rect x="-9" y="-20" width="18" height="16" rx="3" fill="#e2e8f0" stroke="white" strokeWidth="1.5" />
                {l.warn && <text y="34" textAnchor="middle" fontSize="18">☠</text>}
                <text y="80" textAnchor="middle" className="lab-svg-small">{l.name.replace(' solution', '')}</text>
              </g>
            );
          })}
          {pouring && <path d={`M${60 + LIQUIDS.indexOf(pouring) * 104} 90 Q 320 120 320 ${400 - fill}`} stroke={pouring.color} strokeWidth="6" fill="none" opacity="0.85" className="lab-pour" />}
          {/* beaker */}
          <rect x="230" y={400 - fill} width="180" height={fill} fill={colour} opacity="0.88" className="lab-liquid" />
          {fizz > 0 &&
            Array.from({ length: 16 }, (_, i) => (
              <circle key={`${fizz}-${i}`} cx={240 + ((i * 37) % 160)} cy={398} r={2 + (i % 3)} fill="white" opacity="0.8" className="lab-bubble" style={{ animationDelay: `${(i % 8) * 0.12}s` }} />
            ))}
          <path d="M224 150 V406 H416 V150" fill="none" stroke="white" strokeWidth="5" strokeOpacity="0.85" strokeLinejoin="round" />
          {[100, 150, 200].map((ml) => (
            <g key={ml}>
              <line x1="396" x2="416" y1={400 - (ml / MAX) * 230} y2={400 - (ml / MAX) * 230} stroke="white" strokeOpacity="0.5" />
              <text x="390" y={404 - (ml / MAX) * 230} textAnchor="end" className="lab-svg-small">{ml}</text>
            </g>
          ))}
          {/* litmus paper */}
          {litmusColour && (
            <g transform="translate(470 230)">
              <rect width="26" height="120" rx="3" fill={litmus === 'blue' ? '#3b82f6' : '#ef4444'} stroke="white" />
              <rect y="70" width="26" height="50" rx="3" fill={litmusColour} stroke="white" />
              <text x="13" y="-8" textAnchor="middle" className="lab-svg-small">{litmus} litmus</text>
            </g>
          )}
          {/* pH meter */}
          <g transform="translate(470 150)">
            <rect width="140" height="54" rx="10" fill="#0f172a" stroke="white" strokeOpacity="0.6" />
            <text x="70" y="36" textAnchor="middle" fontSize="26" fontWeight="700" fill="#4ade80" fontFamily="monospace">pH {pH.toFixed(1)}</text>
          </g>
        </svg>
      </div>
      <div className="lab-ph-scale" aria-hidden="true">
        <div className="lab-ph-bar" style={{ background: `linear-gradient(90deg, ${Array.from({ length: 15 }, (_, i) => cabbage(i)).join(',')})` }} />
        <span className="lab-ph-marker" style={{ left: `${(pH / 14) * 100}%` }} />
        <div className="lab-ph-ticks">
          <span>0 · strong acid</span>
          <span>7 · neutral</span>
          <span>14 · strong base</span>
        </div>
      </div>
      <div className="lab-readouts">
        <Readout label="pH" value={pH.toFixed(1)} tone={pH < 6.5 ? 'bad' : pH > 7.5 ? 'warn' : 'good'} />
        <Readout label="The solution is" value={kind} />
        <Readout label="Volume" value={mix.V} unit="mL" />
      </div>
      <div className="lab-controls">
        <LabButton onClick={() => { setLitmus('blue'); onLog(`Blue litmus ${pH < 6.5 ? 'turned red: acid' : 'stayed blue: not an acid'}.`); }}>Dip blue litmus</LabButton>
        <LabButton onClick={() => { setLitmus('red'); onLog(`Red litmus ${pH > 7.5 ? 'turned blue: base' : 'stayed red: not a base'}.`); }}>Dip red litmus</LabButton>
        <LabButton tone="ghost" onClick={empty}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Empty the beaker
        </LabButton>
      </div>
      <SimStatus>
        Tap a bottle to pour {POUR} mL. The indicator is {kind.toLowerCase()} at pH {pH.toFixed(1)}.
      </SimStatus>
    </div>
  );
}
