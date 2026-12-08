// Grade 6 Mathematics diagrams.
import type { FigureDef } from '../figures';
import { Arrow, Leader, Marker } from '../figure-kit';

/** A line (AB) (arrows both ways), a ray [CD) (arrow one way) and a segment [EF] (two end points). Markers: 1 line, 2 ray, 3 segment. */
function LineRaySegment() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Three figures: a line through A and B that goes on in both directions, a ray starting at C through D, and a segment from E to F">
      {/* 1: line (AB) */}
      <Arrow x1={190} y1={60} x2={330} y2={60} />
      <Arrow x1={190} y1={60} x2={60} y2={60} />
      <circle className="ws-fig-dot" cx={130} cy={60} r={4} />
      <circle className="ws-fig-dot" cx={250} cy={60} r={4} />
      <text className="ws-fig-small" x={124} y={46}>A</text>
      <text className="ws-fig-small" x={244} y={46}>B</text>
      <Marker n={1} x={28} y={60} />
      {/* 2: ray [CD) */}
      <Arrow x1={80} y1={150} x2={330} y2={150} />
      <circle className="ws-fig-dot" cx={80} cy={150} r={4} />
      <circle className="ws-fig-dot" cx={200} cy={150} r={4} />
      <text className="ws-fig-small" x={74} y={136}>C</text>
      <text className="ws-fig-small" x={194} y={136}>D</text>
      <Marker n={2} x={28} y={150} />
      {/* 3: segment [EF] */}
      <line className="ws-fig-wire" x1={80} y1={240} x2={280} y2={240} />
      <circle className="ws-fig-dot" cx={80} cy={240} r={4} />
      <circle className="ws-fig-dot" cx={280} cy={240} r={4} />
      <text className="ws-fig-small" x={74} y={226}>E</text>
      <text className="ws-fig-small" x={274} y={226}>F</text>
      <Marker n={3} x={28} y={240} />
    </svg>
  );
}

/** Circle with centre O, a radius [OA], a horizontal diameter and a chord. Markers: 1 centre, 2 radius, 3 diameter, 4 chord. */
function CircleParts() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="A circle with centre O, a radius from O to A, a diameter through O and a chord below the centre">
      <circle className="ws-fig-part" cx={170} cy={150} r={100} />
      <line className="ws-fig-wire" x1={70} y1={150} x2={270} y2={150} />
      <line className="ws-fig-wire" x1={170} y1={150} x2={240.7} y2={79.3} />
      <line className="ws-fig-wire" x1={90} y1={210} x2={250} y2={210} />
      <circle className="ws-fig-dot" cx={170} cy={150} r={4} />
      <circle className="ws-fig-dot" cx={240.7} cy={79.3} r={3.5} />
      <text className="ws-fig-small" x={174} y={168}>O</text>
      <text className="ws-fig-small" x={246} y={74}>A</text>
      <Leader x1={134} y1={114} x2={166} y2={146} />
      <Marker n={1} x={125} y={105} />
      <Leader x1={222} y1={120} x2={210} y2={110} />
      <Marker n={2} x={232} y={126} />
      <Leader x1={300} y1={178} x2={256} y2={152} />
      <Marker n={3} x={312} y={186} />
      <Leader x1={170} y1={267} x2={170} y2={212} />
      <Marker n={4} x={170} y={280} />
    </svg>
  );
}

/** L-shaped figure: top 6 cm, left 8 cm, bottom 10 cm, right 3 cm, step 5 cm down and 4 cm across. No markers. Perimeter 36 cm, area 60 cm². */
function LShape() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="An L-shaped figure: top side 6 cm, left side 8 cm, bottom side 10 cm, right side 3 cm, and a step of 5 cm down and 4 cm across">
      <polygon className="ws-fig-part" points="60,40 192,40 192,150 280,150 280,216 60,216" />
      <text className="ws-fig-small" x={126} y={32} textAnchor="middle">6 cm</text>
      <text className="ws-fig-small" x={52} y={132} textAnchor="end">8 cm</text>
      <text className="ws-fig-small" x={170} y={238} textAnchor="middle">10 cm</text>
      <text className="ws-fig-small" x={288} y={188}>3 cm</text>
      <text className="ws-fig-small" x={200} y={100}>5 cm</text>
      <text className="ws-fig-small" x={236} y={142} textAnchor="middle">4 cm</text>
    </svg>
  );
}

export const g6MathFigures: Record<string, FigureDef> = {
  'g6-math-line-ray-segment': { markers: 3, draw: LineRaySegment },
  'g6-math-circle-parts': { markers: 4, draw: CircleParts },
  'g6-math-l-shape': { markers: 0, draw: LShape },
};
