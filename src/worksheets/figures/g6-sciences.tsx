// Grade 6 Sciences diagrams: parts of a plant, a tooth (section), day and night.
import type { FigureDef } from '../figures';
import { Arrow, Leader, Marker } from '../figure-kit';

const GREEN = '#7cb86a';
const DARK_GREEN = '#3f7a32';
const ROOT = '#b8864f';

function PlantParts() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="A flowering plant with 4 numbered parts">
      {/* soil */}
      <rect x={60} y={206} width={240} height={86} fill="#a0784f" fillOpacity={0.45} stroke="#7a5532" strokeWidth={2} />
      {/* roots */}
      <path d="M180 206v52M180 224l-30 30M180 224l30 30M180 240l-18 34M180 240l20 34M150 254l-14 10M210 254l14 10" stroke={ROOT} strokeWidth={4} strokeLinecap="round" fill="none" />
      {/* stem */}
      <line x1={180} y1={206} x2={180} y2={78} stroke={DARK_GREEN} strokeWidth={7} strokeLinecap="round" />
      {/* leaves */}
      <path d="M180 170C150 150 120 152 104 166C122 182 156 184 180 170Z" fill={GREEN} stroke={DARK_GREEN} strokeWidth={2} />
      <path d="M180 130C210 110 240 112 256 126C238 142 204 144 180 130Z" fill={GREEN} stroke={DARK_GREEN} strokeWidth={2} />
      {/* flower */}
      <circle className="ws-fig-pink" cx={180} cy={50} r={14} strokeWidth={2} />
      <circle className="ws-fig-pink" cx={160} cy={62} r={14} strokeWidth={2} />
      <circle className="ws-fig-pink" cx={200} cy={62} r={14} strokeWidth={2} />
      <circle className="ws-fig-pink" cx={168} cy={82} r={14} strokeWidth={2} />
      <circle className="ws-fig-pink" cx={192} cy={82} r={14} strokeWidth={2} />
      <circle className="ws-fig-yellow" cx={180} cy={66} r={10} stroke="#b8902a" strokeWidth={2} />
      <Leader x1={190} y1={44} x2={292} y2={34} /><Marker n={1} x={306} y={32} />
      <Leader x1={112} y1={166} x2={52} y2={150} /><Marker n={2} x={38} y={146} />
      <Leader x1={182} y1={190} x2={292} y2={184} /><Marker n={3} x={306} y={184} />
      <Leader x1={150} y1={254} x2={52} y2={266} /><Marker n={4} x={38} y={268} />
    </svg>
  );
}

function Tooth() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Section of a tooth in the jaw with 4 numbered parts">
      {/* jaw bone */}
      <rect className="ws-fig-body" x={50} y={172} width={260} height={120} rx={8} />
      {/* enamel cap (visible as the outer layer of the crown) */}
      <path d="M112 64Q112 22 150 26Q180 38 210 26Q248 22 248 64L248 132H112Z" fill="#f3efe2" stroke="#8f8660" strokeWidth={2} />
      {/* dentine with two roots */}
      <path d="M120 62Q120 34 150 38Q180 50 210 38Q240 34 240 62L240 150Q238 200 225 266Q216 288 205 266L190 182Q180 172 170 182L155 266Q144 288 135 266Q122 200 120 150Z" fill="#e6cf8f" stroke="#9a7d36" strokeWidth={2} />
      {/* pulp */}
      <path d="M150 72Q180 82 210 72L210 140Q205 170 200 250H194L188 180Q180 168 172 180L166 250H160Q155 170 150 140Z" fill="#e0707a" stroke="#a03a44" strokeWidth={2} />
      {/* gum */}
      <path className="ws-fig-pink" strokeWidth={2} d="M50 140Q84 126 116 132L122 172H50Z" />
      <path className="ws-fig-pink" strokeWidth={2} d="M310 140Q276 126 244 132L238 172H310Z" />
      <Leader x1={232} y1={34} x2={300} y2={34} /><Marker n={1} x={314} y={34} />
      <Leader x1={226} y1={104} x2={300} y2={96} /><Marker n={2} x={314} y={94} />
      <Leader x1={168} y1={104} x2={58} y2={84} /><Marker n={3} x={44} y={80} />
      <Leader x1={290} y1={150} x2={330} y2={150} /><Marker n={4} x={340} y={150} />
    </svg>
  );
}

function DayNight() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Sunlight falling on the spinning Earth: day side and night side, 4 numbered parts">
      {/* Sun */}
      <circle className="ws-fig-sun" cx={46} cy={150} r={34} />
      {/* sunlight */}
      <Arrow x1={88} y1={118} x2={160} y2={118} />
      <Arrow x1={88} y1={150} x2={160} y2={150} />
      <Arrow x1={88} y1={182} x2={160} y2={182} />
      {/* Earth: lit half and dark half */}
      <circle className="ws-fig-sea" cx={240} cy={150} r={70} />
      <path d="M240 80A70 70 0 0 1 240 220Z" fill="#1e293b" fillOpacity={0.75} />
      <circle cx={240} cy={150} r={70} fill="none" stroke="#3b6e8f" strokeWidth={2} />
      {/* axis */}
      <line className="ws-fig-normal" x1={222} y1={62} x2={258} y2={238} />
      <Leader x1={46} y1={116} x2={46} y2={60} /><Marker n={1} x={46} y={46} />
      <Leader x1={200} y1={190} x2={150} y2={250} /><Marker n={2} x={140} y={262} />
      <Leader x1={282} y1={190} x2={322} y2={250} /><Marker n={3} x={330} y={262} />
      <Leader x1={224} y1={70} x2={186} y2={36} /><Marker n={4} x={176} y={28} />
    </svg>
  );
}

export const g6SciencesFigures: Record<string, FigureDef> = {
  'g6-sci-plant-parts': { markers: 4, draw: PlantParts },
  'g6-sci-tooth': { markers: 4, draw: Tooth },
  'g6-sci-day-night': { markers: 4, draw: DayNight },
};
