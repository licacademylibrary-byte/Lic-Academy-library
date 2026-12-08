// Grade 7 Biology diagrams: plant cell, flower (half section), leaf cross-section.
import type { FigureDef } from '../figures';
import { Arrow, Leader, Marker } from '../figure-kit';

const GREEN = '#7cb86a';
const DARK_GREEN = '#3f7a32';

function PlantCell() {
  const chloroplasts: [number, number][] = [
    [120, 222],
    [176, 238],
    [236, 238],
    [268, 222],
    [200, 64],
    [258, 66],
    [96, 168],
  ];
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="A plant cell with 6 numbered parts">
      {/* cell wall */}
      <rect x={60} y={30} width={240} height={240} rx={12} fill="none" stroke={DARK_GREEN} strokeWidth={9} />
      {/* cell membrane + cytoplasm */}
      <rect x={78} y={48} width={204} height={204} rx={8} fill="#b5d99c" fillOpacity={0.45} stroke="#5b8a4a" strokeWidth={2} />
      {/* vacuole */}
      <rect className="ws-fig-water" x={146} y={84} width={116} height={128} rx={34} stroke="#4fa8e0" strokeWidth={2} />
      {/* nucleus */}
      <circle className="ws-fig-nucleus" cx={112} cy={100} r={20} />
      {/* chloroplasts */}
      {chloroplasts.map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={13} ry={7} fill="#4f9a3c" stroke="#2f6a22" strokeWidth={1.5} />
      ))}
      <Leader x1={296} y1={56} x2={322} y2={40} /><Marker n={1} x={334} y={32} />
      <Leader x1={282} y1={180} x2={320} y2={196} /><Marker n={2} x={334} y={202} />
      <Leader x1={100} y1={136} x2={40} y2={136} /><Marker n={3} x={26} y={136} />
      <Leader x1={100} y1={92} x2={40} y2={72} /><Marker n={4} x={26} y={68} />
      <Leader x1={240} y1={124} x2={320} y2={118} /><Marker n={5} x={334} y={118} />
      <Leader x1={110} y1={226} x2={40} y2={250} /><Marker n={6} x={26} y={254} />
    </svg>
  );
}

function Flower() {
  return (
    <svg viewBox="0 0 360 320" role="img" aria-label="Half section of a flower with 6 numbered parts">
      {/* stalk and receptacle */}
      <line x1={180} y1={312} x2={180} y2={232} stroke={DARK_GREEN} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={180} cy={228} rx={30} ry={10} fill={GREEN} stroke={DARK_GREEN} strokeWidth={2} />
      {/* sepals */}
      <path d="M160 230C130 242 110 232 98 210C124 214 146 220 160 224Z" fill={GREEN} stroke={DARK_GREEN} strokeWidth={2} />
      <path d="M200 230C230 242 250 232 262 210C236 214 214 220 200 224Z" fill={GREEN} stroke={DARK_GREEN} strokeWidth={2} />
      {/* petals */}
      <path className="ws-fig-pink" strokeWidth={2} d="M166 220C120 206 86 146 104 84C136 114 158 160 172 212Z" />
      <path className="ws-fig-pink" strokeWidth={2} d="M194 220C240 206 274 146 256 84C224 114 202 160 188 212Z" />
      {/* stamens: filament + anther */}
      <line x1={168} y1={214} x2={138} y2={128} stroke="#b8902a" strokeWidth={3} />
      <line x1={192} y1={214} x2={222} y2={128} stroke="#b8902a" strokeWidth={3} />
      <ellipse cx={136} cy={118} rx={9} ry={14} fill="#e0a100" stroke="#9a6d00" strokeWidth={1.5} />
      <ellipse cx={224} cy={118} rx={9} ry={14} fill="#e0a100" stroke="#9a6d00" strokeWidth={1.5} />
      {/* carpel: ovary, style, stigma */}
      <ellipse cx={180} cy={196} rx={22} ry={26} fill="#9bc48a" stroke={DARK_GREEN} strokeWidth={2} />
      <circle cx={174} cy={188} r={4} fill="#f5d06f" stroke="#b8902a" />
      <circle cx={186} cy={200} r={4} fill="#f5d06f" stroke="#b8902a" />
      <circle cx={176} cy={206} r={4} fill="#f5d06f" stroke="#b8902a" />
      <rect x={176} y={110} width={8} height={62} fill="#9bc48a" stroke={DARK_GREEN} strokeWidth={1.5} />
      <ellipse cx={180} cy={106} rx={15} ry={7} fill="#f5d06f" stroke="#b8902a" strokeWidth={2} />
      <Leader x1={116} y1={130} x2={42} y2={118} /><Marker n={1} x={28} y={116} />
      <Leader x1={112} y1={220} x2={42} y2={244} /><Marker n={2} x={28} y={248} />
      <Leader x1={232} y1={112} x2={318} y2={84} /><Marker n={3} x={332} y={80} />
      <Leader x1={207} y1={170} x2={318} y2={160} /><Marker n={4} x={332} y={158} />
      <Leader x1={186} y1={100} x2={226} y2={34} /><Marker n={5} x={234} y={22} />
      <Leader x1={200} y1={204} x2={318} y2={246} /><Marker n={6} x={332} y={252} />
    </svg>
  );
}

function LeafSection() {
  const xs = Array.from({ length: 10 }, (_, i) => 24 + i * 28);
  const palisade = Array.from({ length: 14 }, (_, i) => 24 + i * 20);
  const spongy: [number, number, number][] = [
    [40, 156, 14], [78, 176, 16], [64, 196, 10], [116, 152, 13], [140, 188, 15], [178, 160, 12],
    [212, 190, 14], [236, 154, 13], [268, 178, 15], [298, 156, 11], [300, 198, 10], [104, 200, 9],
  ];
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Cross-section of a leaf with 4 numbered parts">
      {/* waxy cuticle */}
      <line x1={24} y1={46} x2={304} y2={46} stroke="#b8902a" strokeWidth={4} strokeLinecap="round" />
      {/* upper epidermis */}
      {xs.map((x) => (
        <rect key={`u${x}`} x={x} y={50} width={28} height={20} fill="#e3f0d4" stroke="#5b8a4a" strokeWidth={1.5} />
      ))}
      {/* palisade layer */}
      {palisade.map((x) => (
        <g key={`p${x}`}>
          <rect x={x + 1} y={73} width={18} height={60} rx={6} fill={GREEN} stroke={DARK_GREEN} strokeWidth={1.5} />
          <circle cx={x + 10} cy={86} r={3} fill="#2f6a22" />
          <circle cx={x + 10} cy={104} r={3} fill="#2f6a22" />
          <circle cx={x + 10} cy={120} r={3} fill="#2f6a22" />
        </g>
      ))}
      {/* spongy layer with air spaces */}
      {spongy.map(([x, y, r]) => (
        <circle key={`s${x}-${y}`} cx={x} cy={y} r={r} fill="#a8d08d" stroke={DARK_GREEN} strokeWidth={1.5} />
      ))}
      {/* lower epidermis with a stoma */}
      {xs.filter((x) => x < 150 || x > 190).map((x) => (
        <rect key={`l${x}`} x={x} y={214} width={28} height={20} fill="#e3f0d4" stroke="#5b8a4a" strokeWidth={1.5} />
      ))}
      <ellipse cx={172} cy={224} rx={7} ry={12} fill={GREEN} stroke={DARK_GREEN} strokeWidth={1.5} />
      <ellipse cx={186} cy={224} rx={7} ry={12} fill={GREEN} stroke={DARK_GREEN} strokeWidth={1.5} />
      <Leader x1={300} y1={60} x2={322} y2={44} /><Marker n={1} x={334} y={36} />
      <Leader x1={290} y1={104} x2={320} y2={104} /><Marker n={2} x={334} y={104} />
      <Leader x1={283} y1={178} x2={320} y2={176} /><Marker n={3} x={334} y={176} />
      <Leader x1={179} y1={236} x2={179} y2={262} /><Marker n={4} x={179} y={276} />
    </svg>
  );
}

/** The lesson's example food web. Arrows point from the food to the animal that eats it. */
function FoodWeb() {
  const N: Record<string, [number, number]> = {
    Eagle: [175, 28], Snake: [300, 62], Fox: [55, 112], Bird: [190, 128], Lizard: [312, 142],
    Rabbit: [92, 206], Grasshopper: [262, 210], Grass: [178, 276],
  };
  const eats: [string, string][] = [
    ['Grass', 'Rabbit'], ['Grass', 'Grasshopper'], ['Rabbit', 'Fox'], ['Rabbit', 'Eagle'],
    ['Grasshopper', 'Bird'], ['Grasshopper', 'Lizard'], ['Lizard', 'Snake'], ['Snake', 'Eagle'],
  ];
  const w = (t: string) => t.length * 8.6 + 18;
  const edge = (from: [number, number], to: [number, number], name: string) => {
    // stop the arrow at the edge of the target box
    const [x1, y1] = from; const [x2, y2] = to;
    const dx = x2 - x1; const dy = y2 - y1;
    const hw = w(name) / 2 + 3; const hh = 16;
    const t = Math.min(hw / Math.abs(dx || 1e-6), hh / Math.abs(dy || 1e-6), 1);
    return [x2 - dx * t, y2 - dy * t] as const;
  };
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Food web: grass is eaten by rabbits and grasshoppers; rabbits by foxes and eagles; grasshoppers by birds and lizards; lizards by snakes; snakes by eagles">
      {eats.map(([a, b]) => {
        const [sx, sy] = edge(N[b], N[a], a);
        const [ex, ey] = edge(N[a], N[b], b);
        return <Arrow key={a + b} x1={sx} y1={sy} x2={ex} y2={ey} />;
      })}
      {Object.entries(N).map(([name, [x, y]]) => (
        <g key={name}>
          <rect className="ws-fig-part" x={x - w(name) / 2} y={y - 14} width={w(name)} height={28} rx={10} strokeWidth={2} />
          <text className="ws-fig-small" x={x} y={y + 5} textAnchor="middle" fontSize={14}>{name}</text>
        </g>
      ))}
    </svg>
  );
}

/** The lesson's example dichotomous key. */
function ExampleKey() {
  const rows: [string, string, string][] = [
    ['1', 'a. Has legs → go to 2', 'b. Has no legs → earthworm'],
    ['2', 'a. Has 6 legs → go to 3', 'b. Has 8 legs → spider'],
    ['3', 'a. Has wings → bee', 'b. Has no wings → ant'],
  ];
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="Key: 1a has legs go to 2, 1b no legs earthworm; 2a six legs go to 3, 2b eight legs spider; 3a wings bee, 3b no wings ant">
      {rows.map(([n, a, b], i) => (
        <g key={n}>
          <rect className="ws-fig-part" x={8} y={10 + i * 62} width={344} height={54} rx={10} strokeWidth={2} />
          <text className="ws-fig-small" x={26} y={43 + i * 62} fontSize={20}>{n}</text>
          <text className="ws-fig-small" x={50} y={32 + i * 62} fontSize={14} fontWeight={600}>{a}</text>
          <text className="ws-fig-small" x={50} y={54 + i * 62} fontSize={14} fontWeight={600}>{b}</text>
        </g>
      ))}
    </svg>
  );
}

export const g7BiologyFigures: Record<string, FigureDef> = {
  'g7-bio-plant-cell': { markers: 6, draw: PlantCell },
  'g7-bio-flower': { markers: 6, draw: Flower },
  'g7-bio-leaf-section': { markers: 4, draw: LeafSection },
  'g7-bio-food-web': { markers: 0, draw: FoodWeb },
  'g7-bio-example-key': { markers: 0, draw: ExampleKey },
};
