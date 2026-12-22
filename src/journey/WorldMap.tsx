// The journey map as a big winding world: the path wanders left and right across a map wider and taller than the
// screen, so children drag it sideways and up/down to follow their levels (like a game world map). Used by the
// Grade 1–9 map and the KG daily-game map. Nodes are placed by `nodeStyle(i)`; the glowing trail joins them and
// turns gold up to the last finished level. Scenery (castles, trees, snowmen…) fills the open spaces.
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { SceneryDefs } from './FantasyWorld';

const COLS = 5;
const GAP_X = 390;
const GAP_Y = 330;
const PAD_X = 120;
const PAD_Y = 130;
const TAG_W = 290; // room on the right of a node for its label

export interface Pt { x: number; y: number }

/** Where node i (0-based) sits: a serpentine across the world, with gentle hills so no two rows look the same. */
export function worldPoint(i: number): Pt {
  const r = Math.floor(i / COLS);
  const k = i % COLS;
  const c = r % 2 === 0 ? k : COLS - 1 - k;
  const x = PAD_X + c * GAP_X + Math.sin(i * 1.7 + r) * 46;
  const y = PAD_Y + r * GAP_Y + Math.sin(c * 1.3 + r * 0.8) * 70 + Math.cos(i * 2.1) * 22;
  return { x: Math.round(x), y: Math.round(y) };
}

export const nodeStyle = (i: number, extra: Record<string, string>): CSSProperties =>
  ({ left: worldPoint(i).x, top: worldPoint(i).y, ...extra }) as CSSProperties;

/** A smooth curve through the points. */
function trail(pts: Pt[]): string {
  if (pts.length < 2) return '';
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const p0 = pts[i - 2] ?? pts[i - 1];
    const p1 = pts[i - 1];
    const p2 = pts[i];
    const p3 = pts[i + 1] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x.toFixed(0)} ${c1.y.toFixed(0)} ${c2.x.toFixed(0)} ${c2.y.toFixed(0)} ${p2.x} ${p2.y}`;
  }
  return d;
}

const KINDS = ['castle', 'tree', 'forest', 'snowman', 'crystal', 'cabin'] as const;

/** Each level is an illustrated island (castle, tree, cabin…); `badge` is the number / ⭐ / lock on it. */
export function LevelIsle({ i, badge }: { i: number; badge: ReactNode }) {
  const kind = KINDS[(i * 5 + Math.floor(i / KINDS.length)) % KINDS.length];
  return (
    <span className="jr-isle">
      <svg className="jr-isle-art" viewBox={kind === 'castle' ? '0 0 120 150' : '0 0 120 140'} aria-hidden="true">
        <use href={`#fs-${kind}`} />
      </svg>
      {badge != null && <span className="jr-badge">{badge}</span>}
    </span>
  );
}

export function WorldMap({ count, done, label, children }: { count: number; done: number; label: string; children: ReactNode }) {
  const pts = useMemo(() => Array.from({ length: count + 1 }, (_, i) => worldPoint(i)), [count]);
  const width = Math.max(...pts.map((p) => p.x)) + TAG_W;
  const height = Math.max(...pts.map((p) => p.y)) + 150;

  // Scenery in the open spaces, away from the path and its labels.
  const scenery = useMemo(() => {
    const out: Array<{ kind: string; x: number; y: number; s: number }> = [];
    let n = 0;
    for (let y = 60; y < height - 40; y += 165) {
      for (let x = 30 + ((y / 165) % 2) * 110; x < width - 60; x += 220) {
        const clear = pts.every((p) => {
          const dx = x - p.x;
          const dy = y - p.y;
          return !(dx > -150 && dx < TAG_W && dy > -120 && dy < 110);
        });
        if (clear) out.push({ kind: KINDS[n++ % KINDS.length], x, y, s: 0.8 + ((n * 7) % 5) * 0.09 });
      }
    }
    return out;
  }, [pts, width, height]);

  // Drag to pan with a mouse (touch screens pan natively), and a hint until the first move.
  const box = useRef<HTMLDivElement>(null);
  const [moved, setMoved] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let drag: { x: number; y: number; l: number; t: number } | null = null;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || (e.target as HTMLElement).closest('button')) return;
      drag = { x: e.clientX, y: e.clientY, l: el.scrollLeft, t: el.scrollTop };
      el.classList.add('is-drag');
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      el.scrollLeft = drag.l - (e.clientX - drag.x);
      el.scrollTop = drag.t - (e.clientY - drag.y);
    };
    const up = () => {
      drag = null;
      el.classList.remove('is-drag');
    };
    const scrolled = () => setMoved(true);
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    el.addEventListener('scroll', scrolled, { once: true, passive: true });
    return () => {
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      el.removeEventListener('scroll', scrolled);
    };
  }, []);

  const goToday = () => {
    const el = box.current?.querySelector('.jr-node.is-open, .jr-node.is-wait') ?? box.current?.querySelector('.jr-node');
    el?.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' });
  };

  return (
    <div className="jr-world-wrap">
      <div className="jr-world" ref={box}>
        <ol className="jr-map is-world" aria-label={label} style={{ width, height }}>
          <li className="fs" aria-hidden="true">
            <SceneryDefs />
            {scenery.map((it, i) => (
              <span key={i} className="fs-star fw-float" style={{ left: it.x, top: it.y, '--s': it.s, animationDelay: `-${(i * 1.3) % 6}s` } as CSSProperties} />
            ))}
            <svg className="jr-trail" width={width} height={height}>
              <path d={trail(pts)} className="jr-trail-all" />
              {done > 0 && <path d={trail(pts.slice(0, Math.min(done + 1, pts.length)))} className="jr-trail-done" />}
            </svg>
            <svg className="fs-sleigh" viewBox="0 0 140 70">
              <use href="#fs-sleigh" />
            </svg>
          </li>
          {children}
        </ol>
      </div>
      {!moved && <p className="jr-world-hint" aria-hidden="true">👆 Drag the map · اسحب الخريطة</p>}
      <button type="button" className="jr-world-today" onClick={goToday}>📍 Today · اليوم</button>
    </div>
  );
}

/** The finish (castle / tree) sits where node `count` would be. */
export const finishStyle = (count: number): CSSProperties => ({ left: worldPoint(count).x, top: worldPoint(count).y });
