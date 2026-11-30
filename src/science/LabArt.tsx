// Illustrations for experiment cards and intros: glowing lab objects drawn in SVG, tinted by --lab-a / --lab-b.
import type { LabIcon } from './types';

export function LabArt({ icon, small = false }: { icon: LabIcon; small?: boolean }) {
  const id = `la-${icon}-${small ? 's' : 'l'}`;
  return (
    <svg viewBox="0 0 160 120" className="lab-art" role="presentation">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--lab-a)" />
          <stop offset="1" stopColor="var(--lab-b)" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.55" r="0.55">
          <stop offset="0" stopColor="var(--lab-a)" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--lab-a)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="160" height="120" fill={`url(#${id}-glow)`} />
      {/* faint lab grid */}
      <g stroke="white" strokeOpacity="0.08">
        {[20, 40, 60, 80, 100].map((y) => <line key={y} x1="0" x2="160" y1={y} y2={y} />)}
        {[20, 40, 60, 80, 100, 120, 140].map((x) => <line key={x} y1="0" y2="120" x1={x} x2={x} />)}
      </g>
      <g className="lab-art-float">{SHAPES[icon](`url(#${id}-g)`)}</g>
      {/* sparkles */}
      <g fill="white">
        <circle cx="28" cy="26" r="1.6" opacity="0.8" className="lab-art-twinkle" />
        <circle cx="134" cy="20" r="1.2" opacity="0.7" className="lab-art-twinkle d2" />
        <circle cx="140" cy="92" r="1.8" opacity="0.6" className="lab-art-twinkle d3" />
      </g>
    </svg>
  );
}

const glass = { fill: 'white', fillOpacity: 0.14, stroke: 'white', strokeOpacity: 0.75, strokeWidth: 2 };

const SHAPES: Record<LabIcon, (fill: string) => React.ReactNode> = {
  drop: (f) => (
    <>
      <rect x="40" y="46" width="80" height="56" rx="8" {...glass} />
      <path d="M42 70 Q60 64 80 70 T118 70 V94 a6 6 0 0 1 -6 6 H48 a6 6 0 0 1 -6 -6Z" fill={f} opacity="0.85" />
      <circle cx="66" cy="64" r="7" fill="#f97316" stroke="white" strokeWidth="1.5" />
      <rect x="88" y="86" width="12" height="9" rx="2" fill="#94a3b8" stroke="white" strokeWidth="1.5" />
      <path d="M80 14 C80 14 92 28 92 36 a12 12 0 0 1 -24 0 C68 28 80 14 80 14Z" fill={f} stroke="white" strokeWidth="1.5" />
    </>
  ),
  sprout: (f) => (
    <>
      <path d="M58 82 H102 L96 108 H64Z" fill="#b45309" stroke="white" strokeWidth="1.5" />
      <rect x="54" y="76" width="52" height="8" rx="3" fill="#92400e" stroke="white" strokeWidth="1.5" />
      <path d="M80 76 C80 60 80 48 80 36" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M80 52 C66 50 58 40 58 30 C70 30 80 38 80 52Z" fill={f} stroke="white" strokeWidth="1.5" />
      <path d="M80 44 C94 42 102 32 102 22 C90 22 80 30 80 44Z" fill={f} stroke="white" strokeWidth="1.5" />
      <circle cx="126" cy="26" r="10" fill="#facc15" />
    </>
  ),
  flame: (f) => (
    <>
      <path d="M56 30 H104 V44 L96 54 V96 a8 8 0 0 1 -8 8 H72 a8 8 0 0 1 -8 -8 V54 L56 44Z" {...glass} />
      <rect x="68" y="70" width="10" height="10" rx="2" fill="#bae6fd" stroke="white" />
      <rect x="82" y="66" width="10" height="10" rx="2" fill="#bae6fd" stroke="white" transform="rotate(14 87 71)" />
      <circle cx="74" cy="90" r="3.5" fill={f} />
      <circle cx="86" cy="88" r="3" fill={f} />
      <circle cx="80" cy="58" r="2.5" fill="white" opacity="0.8" />
      <path d="M80 104 C70 112 72 118 80 118 C88 118 90 112 80 104Z" fill="#f97316" />
    </>
  ),
  zap: (f) => (
    <>
      <path d="M30 86 H130" stroke="white" strokeOpacity="0.6" strokeWidth="3" />
      <rect x="30" y="76" width="26" height="20" rx="3" fill="#334155" stroke="white" strokeWidth="1.5" />
      <rect x="56" y="80" width="5" height="12" rx="1" fill="#94a3b8" />
      <circle cx="104" cy="50" r="20" fill={f} stroke="white" strokeWidth="2" />
      <path d="M98 70 H110 V80 H98Z" fill="#94a3b8" stroke="white" strokeWidth="1.5" />
      <path d="M104 80 V86" stroke="white" strokeWidth="3" />
      <path d="M98 46 L102 52 L106 44 L110 50" stroke="white" strokeWidth="2" fill="none" />
    </>
  ),
  orbit: (f) => (
    <>
      <ellipse cx="80" cy="64" rx="62" ry="22" fill="none" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" />
      <ellipse cx="80" cy="64" rx="38" ry="13" fill="none" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" />
      <circle cx="80" cy="64" r="15" fill="#fbbf24" stroke="white" strokeWidth="1.5" />
      <circle cx="118" cy="66" r="6" fill={f} stroke="white" strokeWidth="1.5" />
      <circle cx="30" cy="54" r="9" fill="#f59e0b" stroke="white" strokeWidth="1.5" />
      <ellipse cx="30" cy="54" rx="15" ry="4" fill="none" stroke="white" strokeWidth="1.5" />
    </>
  ),
  leaf: (f) => (
    <>
      <path d="M34 98 C46 60 90 34 128 26 C126 64 96 98 34 98Z" fill={f} stroke="white" strokeWidth="2" />
      <path d="M40 94 C66 72 92 52 122 32" stroke="white" strokeWidth="2" fill="none" />
      <circle cx="46" cy="40" r="6" fill="#facc15" />
      <path d="M100 98 l8 -8 l8 8 l-8 8Z" fill="#a3e635" stroke="white" />
    </>
  ),
  scale: (f) => (
    <>
      <path d="M48 28 V104 a6 6 0 0 0 6 6 H106 a6 6 0 0 0 6 -6 V28" {...glass} />
      <rect x="49" y="84" width="62" height="24" fill="#f59e0b" opacity="0.85" />
      <rect x="49" y="62" width="62" height="22" fill={f} opacity="0.85" />
      <rect x="49" y="46" width="62" height="16" fill="#fde68a" opacity="0.8" />
      <circle cx="70" cy="52" r="5" fill="#a3e635" stroke="white" />
      <rect x="84" y="94" width="10" height="10" rx="2" fill="#64748b" stroke="white" />
    </>
  ),
  flask: (f) => (
    <>
      <path d="M70 20 H90 V50 L116 98 a8 8 0 0 1 -7 12 H51 a8 8 0 0 1 -7 -12 L70 50Z" {...glass} />
      <path d="M58 76 H102 L114 98 a6 6 0 0 1 -5 9 H51 a6 6 0 0 1 -5 -9Z" fill={f} />
      <circle cx="76" cy="90" r="3" fill="white" opacity="0.8" />
      <circle cx="88" cy="84" r="2" fill="white" opacity="0.7" />
      <path d="M118 22 v18 M118 40 l-4 6 h8 Z" stroke="white" strokeWidth="2" fill="#38bdf8" />
    </>
  ),
  rocket: (f) => (
    <>
      <path d="M14 96 H146" stroke="white" strokeOpacity="0.6" strokeWidth="2" />
      <rect x="54" y="62" width="44" height="26" rx="5" fill={f} stroke="white" strokeWidth="1.5" />
      <circle cx="64" cy="92" r="7" fill="#334155" stroke="white" strokeWidth="1.5" />
      <circle cx="88" cy="92" r="7" fill="#334155" stroke="white" strokeWidth="1.5" />
      <path d="M100 75 H136 M126 67 L136 75 L126 83" stroke="#facc15" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 70 h22 M20 78 h22" stroke="white" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
};
