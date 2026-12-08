// Grade 9 Mathematics diagrams.
import type { FigureDef } from '../figures';
import { Leader, Marker } from '../figure-kit';

/** Thales configuration: triangle ABC, M on [AB], N on [AC], (MN) parallel to (BC), with AM/AB = 2/5. No markers. */
function Thales() {
  const A = { x: 180, y: 40 };
  const B = { x: 50, y: 260 };
  const C = { x: 310, y: 260 };
  const M = { x: 128, y: 128 };
  const N = { x: 232, y: 128 };
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Triangle ABC with M on side AB and N on side AC; the segment MN is parallel to BC">
      <polygon className="ws-fig-part" points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} />
      <line className="ws-fig-wire" x1={M.x} y1={M.y} x2={N.x} y2={N.y} />
      {/* parallel arrows on (MN) and (BC) */}
      <path className="ws-fig-wire" d="M176 122 L184 128 L176 134" fill="none" />
      <path className="ws-fig-wire" d="M176 254 L184 260 L176 266" fill="none" />
      <circle className="ws-fig-dot" cx={M.x} cy={M.y} r={3.5} />
      <circle className="ws-fig-dot" cx={N.x} cy={N.y} r={3.5} />
      <text className="ws-fig-small" x={174} y={30}>A</text>
      <text className="ws-fig-small" x={32} y={278}>B</text>
      <text className="ws-fig-small" x={316} y={278}>C</text>
      <text className="ws-fig-small" x={106} y={130}>M</text>
      <text className="ws-fig-small" x={240} y={130}>N</text>
    </svg>
  );
}

/** Right triangle ABC, right-angled at B, with angle A marked. Markers: 1 hypotenuse [AC], 2 side opposite angle A [BC], 3 side adjacent to angle A [AB]. */
function TrigTriangle() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Right triangle ABC with the right angle at B and the acute angle A marked">
      <polygon className="ws-fig-part" points="60,240 300,240 300,60" />
      <path className="ws-fig-wire" d="M300 226 H286 V240" fill="none" />
      <path className="ws-fig-wire" d="M94 240 A34 34 0 0 0 87.2 219.6" fill="none" />
      <text className="ws-fig-small" x={42} y={258}>A</text>
      <text className="ws-fig-small" x={304} y={258}>B</text>
      <text className="ws-fig-small" x={304} y={54}>C</text>
      <Leader x1={162} y1={124} x2={178} y2={148} />
      <Marker n={1} x={153} y={112} />
      <Leader x1={321} y1={150} x2={302} y2={150} />
      <Marker n={2} x={334} y={150} />
      <Leader x1={180} y1={264} x2={180} y2={242} />
      <Marker n={3} x={180} y={278} />
    </svg>
  );
}

/** Circle of centre O with A, B, M on it; angle AOB = 100° (central) and angle AMB = 50° (inscribed). Markers: 1 central angle, 2 inscribed angle, 3 intercepted arc AB. */
function CircleAngles() {
  const O = { x: 180, y: 140 };
  const A = { x: 99.6, y: 207.5 };
  const B = { x: 260.4, y: 207.5 };
  const M = { x: 161.8, y: 36.6 };
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Circle of centre O with points A, B and M on it; the central angle AOB and the inscribed angle AMB both intercept the arc AB">
      <circle className="ws-fig-part" cx={O.x} cy={O.y} r={105} fill="none" />
      <path className="ws-fig-wire" d={`M${A.x} ${A.y} A105 105 0 0 0 ${B.x} ${B.y}`} fill="none" strokeWidth={4} />
      <line className="ws-fig-wire" x1={O.x} y1={O.y} x2={A.x} y2={A.y} />
      <line className="ws-fig-wire" x1={O.x} y1={O.y} x2={B.x} y2={B.y} />
      <line className="ws-fig-wire" x1={M.x} y1={M.y} x2={A.x} y2={A.y} />
      <line className="ws-fig-wire" x1={M.x} y1={M.y} x2={B.x} y2={B.y} />
      <path className="ws-fig-wire" d="M167.7 150.3 A16 16 0 0 0 192.3 150.3" fill="none" />
      <path className="ws-fig-wire" d="M155 55.4 A20 20 0 0 0 171.8 53.9" fill="none" />
      <circle className="ws-fig-dot" cx={O.x} cy={O.y} r={3.5} />
      <text className="ws-fig-small" x={186} y={136}>O</text>
      <text className="ws-fig-small" x={80} y={222}>A</text>
      <text className="ws-fig-small" x={266} y={222}>B</text>
      <text className="ws-fig-small" x={166} y={26}>M</text>
      <Leader x1={180} y1={167} x2={180} y2={158} />
      <Marker n={1} x={180} y={180} />
      <Leader x1={107} y1={44} x2={160} y2={58} />
      <Marker n={2} x={95} y={40} />
      <Leader x1={180} y1={263} x2={180} y2={247} />
      <Marker n={3} x={180} y={276} />
    </svg>
  );
}

export const g9MathFigures: Record<string, FigureDef> = {
  'g9-math-thales': { markers: 0, draw: Thales },
  'g9-math-trig-triangle': { markers: 3, draw: TrigTriangle },
  'g9-math-circle-angles': { markers: 3, draw: CircleAngles },
};
