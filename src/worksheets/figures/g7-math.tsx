// Grade 7 Mathematics diagrams.
import type { FigureDef } from '../figures';

/** Two parallel lines (d) and (d′) cut by a transversal (t), angles numbered 1–8 (1 top-left, 2 top-right, 3 bottom-right, 4 bottom-left at each crossing). */
function ParallelTransversal() {
  // transversal from (120,20) to (240,280); crossings with y=90 and y=210
  const k = 120 / 260;
  const top = { x: 120 + 70 * k, y: 90 };
  const bot = { x: 120 + 190 * k, y: 210 };
  const nums = (c: { x: number; y: number }, first: number) =>
    [
      [c.x - 34, c.y - 8],
      [c.x + 20, c.y - 12],
      [c.x + 30, c.y + 20],
      [c.x - 22, c.y + 24],
    ].map(([x, y], i) => (
      <text key={first + i} className="ws-fig-small" x={x} y={y} textAnchor="middle">
        {first + i}
      </text>
    ));
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="Two parallel lines d and d prime cut by a transversal t, with angles numbered 1 to 8">
      <line className="ws-fig-wire" x1={20} y1={90} x2={340} y2={90} />
      <line className="ws-fig-wire" x1={20} y1={210} x2={340} y2={210} />
      <line className="ws-fig-wire" x1={120} y1={20} x2={240} y2={280} />
      <circle className="ws-fig-dot" cx={top.x} cy={top.y} r={3.5} />
      <circle className="ws-fig-dot" cx={bot.x} cy={bot.y} r={3.5} />
      {nums(top, 1)}
      {nums(bot, 5)}
      <text className="ws-fig-small" x={300} y={80}>(d)</text>
      <text className="ws-fig-small" x={300} y={200}>(d′)</text>
      <text className="ws-fig-small" x={246} y={278}>(t)</text>
    </svg>
  );
}

export const g7MathFigures: Record<string, FigureDef> = {
  'g7-math-parallel-transversal': { markers: 0, draw: ParallelTransversal },
};
