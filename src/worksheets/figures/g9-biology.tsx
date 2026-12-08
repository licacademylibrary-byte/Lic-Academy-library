// Grade 9 Biology diagrams: the eye, the ear, a Punnett square.
import type { FigureDef } from '../figures';
import { Leader, Marker } from '../figure-kit';

function Eye() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Side view of the human eye with 5 numbered parts; light enters from the left">
      {/* light rays entering from the left */}
      <line className="ws-fig-normal" x1={20} y1={135} x2={92} y2={140} />
      <line className="ws-fig-normal" x1={20} y1={165} x2={92} y2={160} />
      {/* optic nerve (behind the eye) */}
      <rect x={278} y={136} width={70} height={28} rx={8} fill="#e0b44a" stroke="#a88326" strokeWidth={2} />
      {/* white of the eye (sclera) */}
      <circle className="ws-fig-part" cx={200} cy={150} r={95} />
      {/* cornea: clear bulge at the front */}
      <path d="M118 102Q70 150 118 198" fill="#9fd3f0" fillOpacity={0.55} stroke="#3f8fc4" strokeWidth={3} />
      {/* retina: inner layer at the back */}
      <path d="M262 88A88 88 0 0 1 262 212" fill="none" stroke="#d9707f" strokeWidth={7} strokeLinecap="round" />
      {/* iris (above and below the pupil) */}
      <line x1={126} y1={96} x2={126} y2={130} stroke="#5b7fc9" strokeWidth={8} strokeLinecap="round" />
      <line x1={126} y1={170} x2={126} y2={204} stroke="#5b7fc9" strokeWidth={8} strokeLinecap="round" />
      {/* lens */}
      <ellipse cx={146} cy={150} rx={13} ry={34} fill="#8fc6e8" stroke="#3f7fae" strokeWidth={2.5} />
      <Leader x1={96} y1={132} x2={42} y2={78} /><Marker n={1} x={32} y={68} />
      <Leader x1={124} y1={100} x2={110} y2={36} /><Marker n={2} x={106} y={22} />
      <Leader x1={150} y1={182} x2={120} y2={262} /><Marker n={3} x={114} y={276} />
      <Leader x1={264} y1={92} x2={300} y2={40} /><Marker n={4} x={310} y={28} />
      <Leader x1={330} y1={164} x2={330} y2={228} /><Marker n={5} x={330} y={242} />
    </svg>
  );
}

const SKIN = '#d8a383';
const SKIN_DARK = '#9a6446';
const BONE = '#efe6cf';
const BONE_DARK = '#9a8a66';
const INNER = '#c0606b';

function Ear() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="The human ear with 5 numbered parts: outer, middle and inner ear">
      {/* pinna (outer ear flap) */}
      <path d="M78 128C60 70 70 40 52 44C26 50 20 110 30 170C38 220 60 250 76 236C86 226 74 200 78 172Z" fill={SKIN} stroke={SKIN_DARK} strokeWidth={2.5} />
      {/* ear canal */}
      <line className="ws-fig-wire" x1={78} y1={134} x2={192} y2={134} />
      <line className="ws-fig-wire" x1={78} y1={166} x2={192} y2={166} />
      {/* eardrum */}
      <line x1={194} y1={122} x2={194} y2={178} stroke="#d9707f" strokeWidth={5} strokeLinecap="round" />
      {/* ossicles: hammer, anvil, stirrup */}
      <path d="M198 150L212 140L222 146" fill="none" stroke={BONE_DARK} strokeWidth={6} strokeLinecap="round" />
      <circle cx={226} cy={144} r={7} fill={BONE} stroke={BONE_DARK} strokeWidth={2} />
      <path d="M232 146L244 156L252 152" fill="none" stroke={BONE_DARK} strokeWidth={6} strokeLinecap="round" />
      {/* semicircular canals (balance) */}
      <ellipse cx={262} cy={100} rx={13} ry={20} fill="none" stroke={INNER} strokeWidth={5} />
      <ellipse cx={290} cy={96} rx={18} ry={13} fill="none" stroke={INNER} strokeWidth={5} />
      {/* cochlea (spiral) */}
      <path d="M255 160a30 30 0 1 1 60 0a22 22 0 1 1 -44 0a14 14 0 1 1 28 0a7 7 0 1 1 -14 0" fill="none" stroke={INNER} strokeWidth={5} strokeLinecap="round" />
      {/* auditory nerve */}
      <path d="M314 166L350 196" stroke="#e0b44a" strokeWidth={7} strokeLinecap="round" />
      <Leader x1={40} y1={90} x2={26} y2={42} /><Marker n={1} x={22} y={28} />
      <Leader x1={132} y1={166} x2={132} y2={230} /><Marker n={2} x={132} y={244} />
      <Leader x1={194} y1={122} x2={184} y2={62} /><Marker n={3} x={180} y={48} />
      <Leader x1={226} y1={137} x2={234} y2={62} /><Marker n={4} x={236} y={48} />
      <Leader x1={300} y1={186} x2={326} y2={248} /><Marker n={5} x={330} y={262} />
    </svg>
  );
}

function Punnett() {
  const cell = (x: number, y: number, t: string, shade: boolean) => (
    <g key={`${x}-${y}`}>
      <rect className="ws-fig-part" x={x} y={y} width={90} height={80} strokeWidth={2} />
      {shade && <rect className="ws-fig-normal" x={x + 8} y={y + 8} width={74} height={64} fill="none" />}
      <text className="ws-fig-small" x={x + 45} y={y + 49} textAnchor="middle" fontSize={26}>{t}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Punnett square for the cross Tt × Tt in pea plants: offspring TT, Tt, Tt and tt">
      <text className="ws-fig-small" x={180} y={22} textAnchor="middle">Tt × Tt (T = tall, t = short)</text>
      <text className="ws-fig-small" x={225} y={62} textAnchor="middle" fontSize={24}>T</text>
      <text className="ws-fig-small" x={315} y={62} textAnchor="middle" fontSize={24}>t</text>
      <text className="ws-fig-small" x={155} y={125} textAnchor="middle" fontSize={24}>T</text>
      <text className="ws-fig-small" x={155} y={205} textAnchor="middle" fontSize={24}>t</text>
      <text className="ws-fig-small" x={70} y={58} textAnchor="middle" fontSize={13}>gametes of</text>
      <text className="ws-fig-small" x={70} y={74} textAnchor="middle" fontSize={13}>parent 1 →</text>
      <text className="ws-fig-small" x={70} y={150} textAnchor="middle" fontSize={13}>gametes of</text>
      <text className="ws-fig-small" x={70} y={166} textAnchor="middle" fontSize={13}>parent 2 ↓</text>
      {cell(180, 80, 'TT', false)}
      {cell(270, 80, 'Tt', false)}
      {cell(180, 160, 'Tt', false)}
      {cell(270, 160, 'tt', true)}
      <text className="ws-fig-small" x={225} y={270} textAnchor="middle" fontSize={13}>dashed box = short plant</text>
    </svg>
  );
}

export const g9BiologyFigures: Record<string, FigureDef> = {
  'g9-bio-eye': { markers: 5, draw: Eye },
  'g9-bio-ear': { markers: 5, draw: Ear },
  'g9-bio-punnett': { markers: 0, draw: Punnett },
};
