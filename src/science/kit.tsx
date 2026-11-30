// Shared building blocks for the lab simulations: animation loop, drag helpers, controls and a live chart.
import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Calls fn(dtSeconds) every frame while `running`; dt is capped so a background tab can't make things jump. */
export function useFrame(fn: (dt: number) => void, running = true) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ref.current(dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);
}

/** Screen point -> SVG user-space point. */
export function svgPoint(svg: SVGSVGElement, clientX: number, clientY: number) {
  const ctm = svg.getScreenCTM();
  if (!ctm) return { x: 0, y: 0 };
  const p = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
  return { x: p.x, y: p.y };
}

/**
 * Pointer dragging inside an SVG. start() is called from an element's onPointerDown;
 * move/end receive SVG coordinates. A press that barely moves counts as a tap.
 */
export function useSvgDrag<T>(
  svgRef: React.RefObject<SVGSVGElement | null>,
  handlers: {
    move: (item: T, p: { x: number; y: number }) => void;
    end: (item: T, p: { x: number; y: number }, wasTap: boolean) => void;
  },
) {
  const h = useRef(handlers);
  h.current = handlers;
  return (item: T, e: React.PointerEvent) => {
    const svg = svgRef.current;
    if (!svg) return;
    e.preventDefault();
    const sx = e.clientX;
    const sy = e.clientY;
    let moved = false;
    const onMove = (ev: PointerEvent) => {
      if (Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) moved = true;
      if (moved) h.current.move(item, svgPoint(svg, ev.clientX, ev.clientY));
    };
    const onUp = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      h.current.end(item, svgPoint(svg, ev.clientX, ev.clientY), !moved);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };
}

export function Slider({
  label, value, min, max, step = 1, unit = '', onChange, format,
}: {
  label: string; value: number; min: number; max: number; step?: number; unit?: string;
  onChange: (v: number) => void; format?: (v: number) => string;
}) {
  return (
    <label className="lab-slider">
      <span className="lab-slider-top">
        <span>{label}</span>
        <output className="lab-readout-value">
          {format ? format(value) : value}
          {unit && <span className="lab-unit"> {unit}</span>}
        </output>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export function Segmented<T extends string>({
  label, value, options, onChange,
}: { label: string; value: T; options: Array<{ id: T; label: ReactNode }>; onChange: (v: T) => void }) {
  return (
    <div className="lab-seg-wrap">
      <span className="lab-seg-label">{label}</span>
      <div role="group" aria-label={label} className="lab-seg">
        {options.map((o) => (
          <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)} className="lab-seg-btn">
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Readout({ label, value, unit, tone }: { label: string; value: ReactNode; unit?: string; tone?: 'good' | 'warn' | 'bad' }) {
  return (
    <div className={`lab-readout ${tone ? `is-${tone}` : ''}`}>
      <span className="lab-readout-label">{label}</span>
      <span className="lab-readout-value">
        {value}
        {unit && <span className="lab-unit"> {unit}</span>}
      </span>
    </div>
  );
}

export function LabButton({ children, onClick, tone = 'default', disabled, ariaLabel }: {
  children: ReactNode; onClick: () => void; tone?: 'default' | 'primary' | 'ghost'; disabled?: boolean; ariaLabel?: string;
}) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={ariaLabel} className={`lab-btn lab-btn-${tone}`}>
      {children}
    </button>
  );
}

/** A small live line chart (SVG). series: [{ label, color, points: number[] }] sampled at equal steps. */
export function LineChart({
  series, height = 150, yMax, yMin = 0, xLabel, yLabel,
}: {
  series: Array<{ label: string; color: string; points: number[] }>;
  height?: number; yMax?: number; yMin?: number; xLabel?: string; yLabel?: string;
}) {
  // Drawn at the container's real width, so lines and labels keep their size on phones and wide screens.
  const box = useRef<HTMLElement | null>(null);
  const [W, setW] = useState(320);
  useEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const H = height;
  const pad = { l: 34, r: 8, t: 10, b: 24 };
  const n = Math.max(2, ...series.map((s) => s.points.length));
  const top = yMax ?? Math.max(1, ...series.flatMap((s) => s.points)) * 1.1;
  const x = (i: number) => pad.l + (i / (n - 1)) * (W - pad.l - pad.r);
  const y = (v: number) => H - pad.b - ((Math.min(top, Math.max(yMin, v)) - yMin) / (top - yMin)) * (H - pad.t - pad.b);
  const ticks = [yMin, (yMin + top) / 2, top];
  return (
    <figure ref={box} className="lab-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${yLabel ?? 'Value'} over ${xLabel ?? 'time'}`}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="lab-chart-grid" />
            <text x={pad.l - 5} y={y(t) + 3} textAnchor="end" className="lab-chart-tick">
              {Math.abs(t) >= 10 ? Math.round(t) : t.toFixed(1)}
            </text>
          </g>
        ))}
        {series.map((s) =>
          s.points.length > 1 ? (
            <polyline key={s.label} fill="none" stroke={s.color} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round"
              points={s.points.map((v, i) => `${x(i)},${y(v)}`).join(' ')} />
          ) : null,
        )}
        {xLabel && <text x={W - pad.r} y={H - 6} textAnchor="end" className="lab-chart-tick">{xLabel}</text>}
      </svg>
      <figcaption className="lab-chart-legend">
        {series.map((s) => (
          <span key={s.label}>
            <i style={{ background: s.color }} /> {s.label}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

/** Live status line under a simulation, announced to screen readers. */
export function SimStatus({ children }: { children: ReactNode }) {
  return (
    <p role="status" aria-live="polite" className="lab-status">
      {children}
    </p>
  );
}
