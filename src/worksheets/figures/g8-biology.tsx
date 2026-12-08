// Grade 8 Biology diagrams: the urinary system, the arm with biceps and triceps.
import type { FigureDef } from '../figures';
import { Leader, Marker } from '../figure-kit';

const KIDNEY = '#c0606b';
const KIDNEY_DARK = '#8a2f3a';
const URETER = '#d9a441';

function Kidney({ cx, flip }: { cx: number; flip: boolean }) {
  // Bean shape with the notch (hilum) facing the middle of the body.
  const s = flip ? -1 : 1;
  const d = `M${cx} 38
    C${cx + s * 40} 38 ${cx + s * 44} 72 ${cx + s * 30} 86
    C${cx + s * 22} 94 ${cx + s * 22} 104 ${cx + s * 30} 112
    C${cx + s * 44} 128 ${cx + s * 36} 150 ${cx} 150
    C${cx - s * 36} 150 ${cx - s * 40} 110 ${cx - s * 40} 94
    C${cx - s * 40} 70 ${cx - s * 36} 38 ${cx} 38Z`;
  return <path d={d} fill={KIDNEY} stroke={KIDNEY_DARK} strokeWidth={2.5} />;
}

function UrinarySystem() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="The human urinary system with 4 numbered parts">
      {/* aorta (red) and vena cava (blue) */}
      <line x1={172} y1={14} x2={172} y2={180} stroke="#d9534f" strokeWidth={9} strokeLinecap="round" />
      <line x1={190} y1={14} x2={190} y2={180} stroke="#4a7fd1" strokeWidth={9} strokeLinecap="round" />
      {/* renal vessels */}
      <line x1={138} y1={90} x2={172} y2={90} stroke="#d9534f" strokeWidth={5} />
      <line x1={172} y1={86} x2={222} y2={86} stroke="#d9534f" strokeWidth={5} />
      <line x1={140} y1={102} x2={190} y2={102} stroke="#4a7fd1" strokeWidth={5} />
      <line x1={190} y1={102} x2={222} y2={102} stroke="#4a7fd1" strokeWidth={5} />
      {/* kidneys */}
      <Kidney cx={110} flip={false} />
      <Kidney cx={250} flip={true} />
      {/* ureters */}
      <path d="M136 112C142 160 150 190 166 206" stroke={URETER} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M224 112C218 160 210 190 194 206" stroke={URETER} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* bladder */}
      <ellipse className="ws-fig-yellow" cx={180} cy={228} rx={42} ry={30} stroke="#b8902a" strokeWidth={2.5} />
      {/* urethra */}
      <line x1={180} y1={257} x2={180} y2={292} stroke={URETER} strokeWidth={7} strokeLinecap="round" />
      <Leader x1={82} y1={70} x2={44} y2={50} /><Marker n={1} x={30} y={44} />
      <Leader x1={145} y1={164} x2={52} y2={182} /><Marker n={2} x={38} y={186} />
      <Leader x1={218} y1={232} x2={308} y2={232} /><Marker n={3} x={322} y={232} />
      <Leader x1={184} y1={280} x2={308} y2={282} /><Marker n={4} x={322} y={282} />
    </svg>
  );
}

const BONE = '#efe6cf';
const BONE_DARK = '#9a8a66';
const MUSCLE = '#d9707f';
const MUSCLE_DARK = '#a3404f';

function ArmMuscles() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="A bent arm showing two muscles, a bone and a joint, with 4 numbered parts">
      {/* shoulder blade */}
      <path d="M70 20L132 20L104 52Z" fill={BONE} stroke={BONE_DARK} strokeWidth={2} />
      {/* humerus (upper arm bone) */}
      <rect x={92} y={34} width={18} height={158} rx={9} fill={BONE} stroke={BONE_DARK} strokeWidth={2} />
      {/* radius and ulna (forearm bones) */}
      <rect x={100} y={180} width={190} height={14} rx={7} fill={BONE} stroke={BONE_DARK} strokeWidth={2} />
      <rect x={90} y={198} width={200} height={11} rx={5} fill={BONE} stroke={BONE_DARK} strokeWidth={2} />
      {/* hand */}
      <ellipse cx={312} cy={196} rx={24} ry={18} fill={BONE} stroke={BONE_DARK} strokeWidth={2} />
      {/* elbow joint */}
      <circle cx={101} cy={192} r={12} fill="none" stroke={BONE_DARK} strokeWidth={2} strokeDasharray="4 3" />
      {/* biceps (front) */}
      <path d="M112 46C156 80 164 150 146 180L130 180C140 140 130 90 112 46Z" fill={MUSCLE} stroke={MUSCLE_DARK} strokeWidth={2} />
      <line x1={138} y1={180} x2={138} y2={186} stroke={BONE_DARK} strokeWidth={3} />
      {/* triceps (back) */}
      <path d="M90 50C52 90 52 160 86 200L92 196C76 150 76 96 90 50Z" fill={MUSCLE} stroke={MUSCLE_DARK} strokeWidth={2} />
      <Leader x1={150} y1={118} x2={218} y2={100} /><Marker n={1} x={232} y={96} />
      <Leader x1={66} y1={124} x2={40} y2={124} /><Marker n={2} x={26} y={124} />
      <Leader x1={101} y1={150} x2={210} y2={152} /><Marker n={3} x={224} y={152} />
      <Leader x1={96} y1={202} x2={60} y2={250} /><Marker n={4} x={50} y={262} />
    </svg>
  );
}

export const g8BiologyFigures: Record<string, FigureDef> = {
  'g8-bio-urinary-system': { markers: 4, draw: UrinarySystem },
  'g8-bio-arm-muscles': { markers: 4, draw: ArmMuscles },
};
