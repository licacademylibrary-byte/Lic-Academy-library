// The journey map as a big winding world: the path wanders left and right across a map wider and taller than the
// screen, so children drag it sideways and up/down to follow their levels (like a game world map). Used by the
// Grade 1–9 map and the KG daily-game map. Nodes are placed by `nodeStyle(i)`; the glowing trail joins them and
// turns gold up to the last finished level. Scenery (castles, trees, snowmen…) fills the open spaces.
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { SceneryDefs } from './FantasyWorld';

const COLS = 5;
const GAP_X = 390;
const GAP_Y = 330;
const PAD_X = 120;
const PAD_Y = 240;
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

/** The two control points of the curve between pts[i-1] and pts[i]. */
function ctrl(pts: Pt[], i: number): [Pt, Pt] {
  const p0 = pts[i - 2] ?? pts[i - 1];
  const p1 = pts[i - 1];
  const p2 = pts[i];
  const p3 = pts[i + 1] ?? p2;
  return [
    { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 },
    { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 },
  ];
}

/** Points along the curve from node i-1 to node i, one about every `step` px. */
function segment(pts: Pt[], i: number, step: number): Pt[] {
  const a = pts[i - 1];
  const b = pts[i];
  const [c1, c2] = ctrl(pts, i);
  const at = (t: number): Pt => {
    const u = 1 - t;
    return {
      x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x,
      y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y,
    };
  };
  const fine = Array.from({ length: 81 }, (_, k) => at(k / 80));
  const out: Pt[] = [fine[0]];
  let run = 0;
  for (let k = 1; k < fine.length; k++) {
    run += Math.hypot(fine[k].x - fine[k - 1].x, fine[k].y - fine[k - 1].y);
    if (run >= step) {
      out.push(fine[k]);
      run = 0;
    }
  }
  return out;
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

/** Santa's sleigh: parked by the newest open level, and when a level has just been finished it flies there
 * along the path from the level before. `demo` (staff preview) flies the first hop every time the map opens. */
function Santa({ pts, done, label, demo }: { pts: Pt[]; done: number; label: string; demo: boolean }) {
  const el = useRef<SVGSVGElement>(null);
  const at = Math.min(demo ? 1 : done, pts.length - 1);
  useLayoutEffect(() => {
    const s = el.current;
    if (!s) return;
    const box = s.closest<HTMLElement>('.jr-world');
    const place = (p: Pt, left: boolean, follow = false) => {
      s.style.transform = `translate(${p.x}px, ${p.y}px) scaleX(${left ? -1 : 1})`;
      if (follow && box) {
        box.scrollLeft = p.x - box.clientWidth / 2;
        box.scrollTop = p.y - 60 - box.clientHeight / 2;
      }
    };
    const key = `lic-santa:${label}`;
    let seen = -1;
    try {
      seen = Number(localStorage.getItem(key) ?? -1);
      if (!demo) localStorage.setItem(key, String(at));
    } catch {
      /* private mode */
    }
    const fly = at > 0 && (demo || (seen >= 0 && seen < at)) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fly) {
      place(pts[at], false);
      s.classList.add('is-parked');
      return;
    }
    const path = segment(pts, at, 4);
    let raf = 0;
    const start = performance.now() + 700;
    const dur = 3200;
    s.classList.remove('is-parked');
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / dur));
      const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      const k = Math.min(path.length - 1, Math.floor(e * (path.length - 1)));
      const p = path[k];
      const q = path[Math.min(path.length - 1, k + 1)];
      place({ x: p.x, y: p.y - Math.sin(e * Math.PI) * 90 }, q.x < p.x - 0.5 || (q.x === p.x && pts[at].x < pts[at - 1].x), now >= start);
      if (t < 1) raf = requestAnimationFrame(tick);
      else s.classList.add('is-parked');
    };
    place(path[0], pts[at].x < pts[at - 1].x);
    const t0 = window.setTimeout(() => place(path[0], pts[at].x < pts[at - 1].x, true), 650);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t0);
    };
  }, [pts, at, label, demo]);
  return (
    <svg ref={el} className="jr-santa" viewBox="0 0 230 100" aria-hidden="true">
      <use href="#fs-santa" />
    </svg>
  );
}

/** The secret portal: `seed` picks which rock it is; `onOpen` runs when it is tapped. */
export interface Portal { seed: number; onOpen: () => void; far?: boolean }

export function WorldMap({ count, done, label, demo = false, portal, children }: { count: number; done: number; label: string; demo?: boolean; portal?: Portal | null; children: ReactNode }) {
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

  // Small snowy rocks float along the path between the islands, gold-lit up to the last finished level.
  const rocks = useMemo(() => {
    const out: Array<Pt & { done: boolean; s: number; seg: number }> = [];
    for (let i = 1; i < pts.length; i++) {
      for (const p of segment(pts, i, 64)) {
        const near = (q: Pt) => Math.hypot(p.x - q.x, p.y - q.y) < 90;
        const underTag = (q: Pt) => p.x > q.x + 50 && p.x < q.x + TAG_W && Math.abs(p.y - q.y) < 70;
        if (near(pts[i - 1]) || near(pts[i]) || underTag(pts[i - 1]) || underTag(pts[i])) continue;
        out.push({ ...p, done: i <= done, s: 0.85 + ((out.length * 7) % 4) * 0.1, seg: i });
      }
    }
    return out;
  }, [pts, done]);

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
            {scenery.filter((it) => rocks.every((r) => Math.hypot(r.x - it.x - 27, r.y - it.y - 20) > 80)).map((it, i) => (
              <svg key={i} className="fs-rock-big" style={{ left: it.x, top: it.y, '--s': it.s, animationDelay: `-${(i * 1.3) % 6}s` } as CSSProperties} viewBox="0 0 60 44">
                <use href="#fs-rock" />
              </svg>
            ))}
            {rocks.map((r, i) => (
              <svg key={i} className={r.done ? 'jr-rock is-done' : 'jr-rock'} style={{ left: r.x, top: r.y, '--s': r.s, animationDelay: `-${(i * 0.7) % 5}s` } as CSSProperties} viewBox="0 0 60 44">
                <use href="#fs-rock" />
              </svg>
            ))}
            <Santa pts={pts} done={done} label={label} demo={demo} />
          </li>
          {portal && rocks.length > 0 && (() => {
            // near the child's place on the path (between the last few levels and the next two), so it can be found
            // Younger grades: near the child's place on the path. Grades 6-9 (far): at least 8 levels away, so they explore.
            const pick = portal.far ? rocks.filter((x) => Math.abs(x.seg - done) >= 8) : rocks.filter((x) => x.seg >= done - 3 && x.seg <= done + 2);
            const pool = pick.length ? pick : rocks;
            const r = pool[portal.seed % pool.length];
            return (
              <li className="jr-portal-li" style={{ left: r.x, top: r.y }}>
                <button type="button" className="jr-portal" onClick={portal.onOpen} aria-label="A secret! · سرّ!">
                  <svg viewBox="0 0 60 44" aria-hidden="true">
                    <use href="#fs-rock" />
                  </svg>
                  <span className="jr-portal-glint" aria-hidden="true" />
                </button>
              </li>
            );
          })()}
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
