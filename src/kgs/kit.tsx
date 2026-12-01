// Reusable KGS game pieces: the round engine for "choose the right one" games, big picture tiles,
// a speaker button, and touch drag-and-drop with a tap alternative.
import { Volume2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { say } from './audio';
import type { GameApi, Lang } from './types';

export interface ChoiceOption { id: string; view: ReactNode; label: string }
export interface ChoiceRound {
  /** A hands-on round instead of a choice: call done(firstTry) when the child finishes it. */
  custom?: (done: (firstTry: boolean) => void, api: GameApi) => ReactNode;
  prompt?: ReactNode;
  speak?: string;
  speakLang?: Lang;
  options?: ChoiceOption[];
  answer?: string;
  /** Bigger tiles (KG1). */
  big?: boolean;
  /** Text-style option tiles (numbers, words) instead of pictures. */
  textOptions?: boolean;
}

/** Plays a list of rounds: speak the prompt, tap the right option (wrong ones shake), next round, finish. */
export function ChoiceGame({ make, api }: { make: () => ChoiceRound[]; api: GameApi }) {
  const rounds = useMemo(make, []); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [tried, setTried] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const score = useRef(0);
  const r = rounds[i];

  useEffect(() => api.progress(i, rounds.length), [i]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!r?.speak) return;
    const t = window.setTimeout(() => api.say(r.speak!, r.speakLang ?? 'en', { queue: true }), i === 0 ? 900 : 350);
    return () => window.clearTimeout(t);
  }, [i]); // eslint-disable-line react-hooks/exhaustive-deps

  function next(firstTry: boolean) {
    if (firstTry) score.current += 1;
    setSolved(true);
    window.setTimeout(() => {
      if (i + 1 >= rounds.length) {
        api.progress(rounds.length, rounds.length);
        api.finish(score.current, rounds.length);
      } else {
        setI(i + 1);
        setTried([]);
        setSolved(false);
      }
    }, 1000);
  }

  function choose(id: string) {
    if (solved || tried.includes(id)) return;
    if (id === r.answer) {
      api.correct();
      next(tried.length === 0);
    } else {
      setTried((t) => [...t, id]);
      api.wrong();
    }
  }

  if (!r) return null;
  if (r.custom) {
    return (
      <div key={i} className="kgs-choice">
        {r.prompt && (
          <div className="kgs-prompt">
            {r.prompt}
            {r.speak && <SpeakButton text={r.speak} lang={r.speakLang} />}
          </div>
        )}
        {r.custom((ok) => {
          if (solved) return;
          api.correct();
          next(ok);
        }, api)}
      </div>
    );
  }
  return (
    // key: every round starts fresh (its own sound plays, nothing carried over from the round before)
    <div key={i} className="kgs-choice">
      <div className="kgs-prompt">
        {r.prompt}
        {r.speak && <SpeakButton text={r.speak} lang={r.speakLang} />}
      </div>
      <div className={`kgs-options ${r.big ? 'is-big' : ''} ${r.textOptions ? 'is-text' : ''} n-${r.options?.length ?? 0}`}>
        {(r.options ?? []).map((o) => {
          const wrong = tried.includes(o.id);
          const right = solved && o.id === r.answer;
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => choose(o.id)}
              disabled={wrong}
              aria-label={o.label}
              className={`kgs-tile ${wrong ? 'is-wrong' : ''} ${right ? 'is-right' : ''}`}
            >
              {o.view}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SpeakButton({ text, lang = 'en', label = 'Hear it' }: { text: string; lang?: Lang; label?: string }) {
  return (
    <button type="button" className="kgs-speak" onClick={() => say(text, lang, { force: true })} aria-label={`${label}: ${text}`}>
      <Volume2 className="h-6 w-6" aria-hidden="true" />
    </button>
  );
}

export const Big = ({ children, size = 'lg' }: { children: ReactNode; size?: 'md' | 'lg' | 'xl' }) => (
  <span className={`kgs-emoji kgs-emoji-${size}`} aria-hidden="true">{children}</span>
);

/** A row of n copies of an emoji, wrapped nicely, for counting. */
export function Many({ e, n, size = 'md' }: { e: string; n: number; size?: 'md' | 'lg' }) {
  return (
    <span className={`kgs-many kgs-emoji-${size}`} aria-label={`${n}`}>
      {Array.from({ length: n }, (_, k) => (
        <span key={k} aria-hidden="true">{e}</span>
      ))}
    </span>
  );
}

/**
 * Touch-friendly drag and drop (pointer events) with a tap alternative:
 * tap an item to pick it up, then tap a target. Targets carry data-drop="<id>".
 */
export function useDragDrop<T extends string>(onDrop: (item: T, target: string) => void, onTap?: (item: T) => void) {
  const [held, setHeld] = useState<T | null>(null);
  const [ghost, setGhost] = useState<{ item: T; x: number; y: number; view: ReactNode } | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const cb = useRef(onDrop);
  cb.current = onDrop;
  const tapCb = useRef(onTap);
  tapCb.current = onTap;

  function targetAt(x: number, y: number) {
    const el = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-drop]');
    return el?.dataset.drop ?? null;
  }

  function start(item: T, view: ReactNode, e: React.PointerEvent) {
    if (e.button !== undefined && e.button > 0) return;
    const sx = e.clientX;
    const sy = e.clientY;
    let dragging = false;
    const move = (ev: PointerEvent) => {
      if (!dragging && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) dragging = true;
      if (dragging) {
        ev.preventDefault();
        setGhost({ item, x: ev.clientX, y: ev.clientY, view });
        setOver(targetAt(ev.clientX, ev.clientY));
      }
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      setGhost(null);
      setOver(null);
      if (dragging) {
        const t = targetAt(ev.clientX, ev.clientY);
        if (t) cb.current(item, t);
        setHeld(null);
      } else if (tapCb.current) {
        tapCb.current(item); // tap does the simple thing (e.g. fill the next box)
      } else {
        setHeld((h) => (h === item ? null : item)); // tap: pick up / put down, then tap a target
      }
    };
    window.addEventListener('pointermove', move, { passive: false });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  }

  /** Call from a target's onClick: drops the held item there. */
  function tapTarget(target: string) {
    if (held) {
      cb.current(held, target);
      setHeld(null);
    }
  }

  const ghostEl = ghost ? (
    <div className="kgs-ghost" style={{ left: ghost.x, top: ghost.y }} aria-hidden="true">
      {ghost.view}
    </div>
  ) : null;

  return { start, tapTarget, held, setHeld, over, ghostEl };
}

/** Run once per mount: a stable random setup for a game. */
export function useSetup<T>(make: () => T): T {
  return useMemo(make, []); // eslint-disable-line react-hooks/exhaustive-deps
}

// ---------- Tracing ----------
export const isArabic = (t: string) => /[\u0600-\u06FF]/.test(t);
const traceFontSize = (text: string) => (isArabic(text) ? (text.length > 1 ? 150 / Math.max(1, text.length * 0.5) : 200) : text.length > 1 ? 130 / Math.max(1, text.length * 0.55) : 230);
const traceFont = (text: string, size: number) => (isArabic(text) ? `700 ${size}px "Cairo", "Noto Naskh Arabic", system-ui, sans-serif` : `700 ${size}px "Andika", "Plus Jakarta Sans", system-ui, sans-serif`);
/**
 * Trace a letter (or short word) with a finger or mouse. It counts as done when most of the grey letter
 * is covered and most of the ink is on the letter.
 */
export function TracePad({ text, onDone, api }: { text: string; onDone: (firstTry: boolean) => void; api: GameApi }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const mask = useRef<Uint8ClampedArray | null>(null);
  const near = useRef<Uint8ClampedArray | null>(null); // the letter plus a finger-width margin
  const tries = useRef(0);
  const [hint, setHint] = useState('');
  const S = 300;

  useEffect(() => {
    let alive = true;
    const c = cv.current;
    if (!c) return;
    const g = c.getContext('2d')!;
    const font = traceFontSize(text);
    // A canvas does not load web fonts by itself: wait for the letter's font, then draw the guide.
    const ready = document.fonts?.load ? document.fonts.load(traceFont(text, font), text).catch(() => undefined) : Promise.resolve();
    void ready.then(() => alive && draw());
    function draw() {
    const drawGuide = (ctx: CanvasRenderingContext2D, colour: string) => {
      ctx.fillStyle = colour;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.direction = isArabic(text) ? 'rtl' : 'ltr';
      ctx.font = traceFont(text, font);
      ctx.fillText(text, S / 2, S / 2 + 8);
    };
    g.clearRect(0, 0, S, S);
    drawGuide(g, 'rgba(148,163,184,0.45)');
    // dotted centre line for the stroke
    const m = document.createElement('canvas');
    m.width = m.height = S;
    const mg = m.getContext('2d')!;
    drawGuide(mg, '#000');
    mask.current = mg.getImageData(0, 0, S, S).data;
    mg.strokeStyle = '#000';
    mg.lineWidth = 30;
    mg.lineJoin = 'round';
    mg.strokeText(text, S / 2, S / 2 + 8);
    near.current = mg.getImageData(0, 0, S, S).data;
    }
    return () => {
      alive = false;
    };
  }, [text]);

  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  function pos(e: React.PointerEvent) {
    const r = cv.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * S, y: ((e.clientY - r.top) / r.height) * S };
  }
  function down(e: React.PointerEvent) {
    e.preventDefault();
    (e.target as Element).setPointerCapture?.(e.pointerId);
    drawing.current = true;
    last.current = pos(e);
    stroke(last.current, last.current);
  }
  function move(e: React.PointerEvent) {
    if (!drawing.current) return;
    const p = pos(e);
    stroke(last.current!, p);
    last.current = p;
  }
  function stroke(a: { x: number; y: number }, b: { x: number; y: number }) {
    const g = cv.current!.getContext('2d')!;
    g.strokeStyle = 'rgba(124,58,237,0.92)';
    g.lineWidth = 24;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(a.x, a.y);
    g.lineTo(b.x, b.y);
    g.stroke();
  }
  function clear() {
    const c = cv.current!;
    const g = c.getContext('2d')!;
    g.clearRect(0, 0, S, S);
    const font = traceFontSize(text);
    g.fillStyle = 'rgba(148,163,184,0.45)';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.direction = isArabic(text) ? 'rtl' : 'ltr';
    g.font = traceFont(text, font);
    g.fillText(text, S / 2, S / 2 + 8);
  }
  function check() {
    if (!mask.current || !near.current) return; // the letter is still being drawn
    const g = cv.current!.getContext('2d')!;
    const ink = g.getImageData(0, 0, S, S).data;
    const m = mask.current!;
    const nr = near.current!;
    let letter = 0, covered = 0, inkPx = 0, inkOn = 0;
    for (let k = 3; k < m.length; k += 16) {
      const isLetter = m[k] > 100;
      const isNear = nr[k] > 100;
      const isInk = ink[k - 3] > 90 && ink[k - 1] > 150 && ink[k - 2] < 120 && ink[k] > 150; // purple strokes
      if (isLetter) letter++;
      if (isLetter && isInk) covered++;
      if (isInk) { inkPx++; if (isNear) inkOn++; }
    }
    const cover = letter ? covered / letter : 0;
    const onLetter = inkPx ? inkOn / inkPx : 0;
    if (cover >= 0.55 && onLetter >= 0.6) {
      onDone(tries.current === 0);
    } else {
      tries.current += 1;
      api.wrong();
      setHint(isArabic(text) ? (cover < 0.55 ? 'تابع: لوّن كل الحرف الرمادي.' : 'حاول أن تبقى على الحرف الرمادي.') : cover < 0.55 ? 'Keep going: colour over all of the grey letter.' : 'Try to stay on the grey letter.');
    }
  }
  return (
    <div className="kgs-trace">
      <canvas
        ref={cv}
        width={S}
        height={S}
        className="kgs-trace-pad"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={() => (drawing.current = false)}
        onPointerLeave={() => (drawing.current = false)}
        aria-label={`Trace ${text} with your finger`}
        role="img"
      />
      {hint && <p className="kgs-hint">{hint}</p>}
      <div className="kgs-row">
        <button type="button" className="kgs-big-btn is-alt" onClick={clear}>🧽 {isArabic(text) ? 'امسح' : 'Clear'}</button>
        <button type="button" className="kgs-big-btn" onClick={check} aria-label="Done">✅ {isArabic(text) ? 'انتهيت' : 'Done'}</button>
        {tries.current >= 2 && (
          <button type="button" className="kgs-big-btn is-alt" onClick={() => onDone(false)}>{isArabic(text) ? 'تخطَّ ◀' : 'Skip ▶'}</button>
        )}
      </div>
    </div>
  );
}

// ---------- Shapes ----------
export type ShapeKind = 'circle' | 'square' | 'triangle' | 'rectangle' | 'star' | 'heart' | 'oval' | 'diamond' | 'hexagon' | 'pentagon';
export const SHAPE_NAMES: Record<ShapeKind, { en: string; ar: string; sides?: number }> = {
  circle: { en: 'circle', ar: 'دائرة', sides: 0 }, square: { en: 'square', ar: 'مربع', sides: 4 },
  triangle: { en: 'triangle', ar: 'مثلث', sides: 3 }, rectangle: { en: 'rectangle', ar: 'مستطيل', sides: 4 },
  star: { en: 'star', ar: 'نجمة' }, heart: { en: 'heart', ar: 'قلب' }, oval: { en: 'oval', ar: 'شكل بيضاوي', sides: 0 },
  diamond: { en: 'diamond', ar: 'معيّن', sides: 4 }, hexagon: { en: 'hexagon', ar: 'سداسي', sides: 6 },
  pentagon: { en: 'pentagon', ar: 'خماسي', sides: 5 },
};
function poly(n: number, r = 40, rot = -Math.PI / 2) {
  return Array.from({ length: n }, (_, k) => `${50 + r * Math.cos(rot + (k * 2 * Math.PI) / n)},${50 + r * Math.sin(rot + (k * 2 * Math.PI) / n)}`).join(' ');
}
export function Shape({ kind, fill, size = 64, label }: { kind: ShapeKind; fill: string; size?: number; label?: string }) {
  const p = { fill, stroke: 'rgba(15,23,42,0.35)', strokeWidth: 3 };
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {kind === 'circle' && <circle cx="50" cy="50" r="40" {...p} />}
      {kind === 'square' && <rect x="12" y="12" width="76" height="76" rx="4" {...p} />}
      {kind === 'rectangle' && <rect x="6" y="26" width="88" height="48" rx="4" {...p} />}
      {kind === 'triangle' && <polygon points="50,10 92,86 8,86" {...p} />}
      {kind === 'oval' && <ellipse cx="50" cy="50" rx="44" ry="28" {...p} />}
      {kind === 'diamond' && <polygon points="50,6 86,50 50,94 14,50" {...p} />}
      {kind === 'hexagon' && <polygon points={poly(6, 42, 0)} {...p} />}
      {kind === 'pentagon' && <polygon points={poly(5, 42)} {...p} />}
      {kind === 'star' && <polygon points="50,6 61,38 95,38 67,58 78,92 50,72 22,92 33,58 5,38 39,38" {...p} />}
      {kind === 'heart' && <path d="M50 88 C10 60 4 34 22 20 C36 10 48 18 50 28 C52 18 64 10 78 20 C96 34 90 60 50 88Z" {...p} />}
    </svg>
  );
}
