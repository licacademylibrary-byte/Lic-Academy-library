// Building blocks for worksheet diagrams. Markers 1…n are numbered in the same order as the question's labels.

export function Marker({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g className="ws-fig-marker">
      <circle cx={x} cy={y} r={13} />
      <text x={x} y={y + 5} textAnchor="middle">{n}</text>
    </g>
  );
}

export function Leader({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line className="ws-fig-leader" x1={x1} y1={y1} x2={x2} y2={y2} />;
}

export function Arrow({ x1, y1, x2, y2, cls = 'ws-fig-arrow' }: { x1: number; y1: number; x2: number; y2: number; cls?: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 10;
  const p1 = `${x2 - h * Math.cos(a - 0.45)},${y2 - h * Math.sin(a - 0.45)}`;
  const p2 = `${x2 - h * Math.cos(a + 0.45)},${y2 - h * Math.sin(a + 0.45)}`;
  return (
    <g className={cls}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <polygon points={`${x2},${y2} ${p1} ${p2}`} />
    </g>
  );
}

export function Lamp({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle className="ws-fig-part" cx={x} cy={y} r={16} />
      <path className="ws-fig-wire" d={`M${x - 11} ${y - 11}l22 22M${x + 11} ${y - 11}l-22 22`} />
    </g>
  );
}

export function Cell({ x, y }: { x: number; y: number }) {
  // vertical wire broken by a cell: long line (+) on the left, short line (−) on the right (horizontal cell)
  return (
    <g>
      <line className="ws-fig-wire ws-fig-thick" x1={x - 6} y1={y - 20} x2={x - 6} y2={y + 20} />
      <line className="ws-fig-wire ws-fig-thick" x1={x + 6} y1={y - 10} x2={x + 6} y2={y + 10} />
      <text className="ws-fig-small" x={x - 20} y={y - 22}>+</text>
      <text className="ws-fig-small" x={x + 12} y={y - 14}>−</text>
    </g>
  );
}

export function SwitchSym({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle className="ws-fig-dot" cx={x - 18} cy={y} r={4} />
      <circle className="ws-fig-dot" cx={x + 18} cy={y} r={4} />
      <line className="ws-fig-wire" x1={x - 18} y1={y} x2={x + 14} y2={y - 16} />
    </g>
  );
}

export function Meter({ x, y, letter }: { x: number; y: number; letter: string }) {
  return (
    <g>
      <circle className="ws-fig-part" cx={x} cy={y} r={17} />
      <text className="ws-fig-small" x={x} y={y + 6} textAnchor="middle">{letter}</text>
    </g>
  );
}
