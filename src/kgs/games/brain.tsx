// Brain development: 7 Memory Challenge · 8 Puzzle World · 9 What Happens Next? · 10 Treasure Hunt
import { Eye } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { sfx } from '../audio';
import { ANIMALS, FRUITS, LETTERS, OBJECTS, WORDS, pick, rand, sample, shuffle } from '../data';
import { ChoiceGame, useDragDrop, type ChoiceRound } from '../kit';
import type { GameApi, GameProps } from '../types';

// ---------------- 7 · Memory Challenge ----------------
interface Card { key: number; pair: number; face: React.ReactNode; label: string }
function buildDeck(level: number, pairs: number): Card[] {
  let faces: Array<[React.ReactNode, string, React.ReactNode, string]>;
  if (level === 3) {
    // Match two different forms of the same idea.
    const kinds = shuffle(['case', 'dots', 'word']);
    faces = Array.from({ length: pairs }, (_, k) => {
      const kind = kinds[k % 3];
      if (kind === 'case') {
        const L = sample(LETTERS, pairs)[k];
        return [<span className="kgs-letter">{L}</span>, L, <span className="kgs-letter">{L.toLowerCase()}</span>, L.toLowerCase()];
      }
      if (kind === 'dots') {
        const n = 1 + ((k * 3) % 9);
        return [<span className="kgs-num">{n}</span>, String(n), <span className="kgs-dots">{'●'.repeat(n)}</span>, `${n} dots`];
      }
      const w = WORDS[(k * 5) % WORDS.length];
      return [<span className="kgs-mem-word">{w.w}</span>, w.w, <span className="kgs-emoji kgs-emoji-md">{w.e}</span>, w.w];
    });
    // keep pairs distinct
    const seen = new Set<string>();
    faces = faces.filter((f) => (seen.has(f[1]) ? false : (seen.add(f[1]), true)));
    while (faces.length < pairs) {
      const L = pick(LETTERS.filter((x) => !seen.has(x)));
      seen.add(L);
      faces.push([<span className="kgs-letter">{L}</span>, L, <span className="kgs-letter">{L.toLowerCase()}</span>, L.toLowerCase()]);
    }
  } else {
    const pool = level === 1 ? ANIMALS.slice(0, 10) : [...ANIMALS, ...FRUITS, ...OBJECTS.slice(0, 12)];
    faces = sample(pool, pairs).map((p) => [<span className="kgs-emoji kgs-emoji-md">{p.e}</span>, p.en, <span className="kgs-emoji kgs-emoji-md">{p.e}</span>, p.en]);
  }
  const deck = faces.flatMap((f, pair) => [
    { pair, face: f[0], label: f[1] },
    { pair, face: f[2], label: f[3] },
  ]);
  return shuffle(deck).map((c, key) => ({ ...c, key }));
}

export function MemoryChallenge({ level, api }: GameProps) {
  const options = level === 1 ? [2, 3, 4] : level === 2 ? [4, 6, 8] : [6, 8, 10];
  const [pairs, setPairs] = useState<number | null>(null);
  const deck = useMemo(() => (pairs ? buildDeck(level, pairs) : []), [pairs, level]);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [misses, setMisses] = useState(0);
  const lock = useRef(false);

  useEffect(() => {
    if (pairs) api.progress(matched.length / 2, pairs);
  }, [matched, pairs]); // eslint-disable-line react-hooks/exhaustive-deps

  function flip(c: Card) {
    if (lock.current || open.includes(c.key) || matched.includes(c.key)) return;
    sfx.flip();
    const now = [...open, c.key];
    setOpen(now);
    if (now.length < 2) return;
    const [a, b] = now.map((k) => deck.find((x) => x.key === k)!);
    lock.current = true;
    if (a.pair === b.pair) {
      window.setTimeout(() => {
        const m = [...matched, a.key, b.key];
        setMatched(m);
        setOpen([]);
        lock.current = false;
        api.correct('A pair!');
        if (m.length === deck.length) window.setTimeout(() => api.finish(Math.max(pairs!, 2 * pairs! - misses), 2 * pairs!), 700);
      }, 450);
    } else {
      setMisses((x) => x + 1);
      window.setTimeout(() => {
        setOpen([]);
        lock.current = false;
      }, 950);
    }
  }

  if (!pairs) {
    return (
      <div className="kgs-choice">
        <p className="kgs-q">How many pairs?</p>
        <div className="kgs-row">
          {options.map((n) => (
            <button key={n} type="button" className="kgs-big-btn" onClick={() => { setPairs(n); api.say(`Find ${n} pairs`); }}>
              {n} pairs · {n * 2} cards
            </button>
          ))}
        </div>
        <p className="kgs-hint-soft">{level === 3 ? 'Match a big letter with its small letter, a number with its dots, and a word with its picture.' : 'Find two cards that are the same.'}</p>
      </div>
    );
  }
  const cols = deck.length <= 6 ? 3 : deck.length <= 12 ? 4 : 5;
  return (
    <div className="kgs-memory" style={{ '--cols': cols } as React.CSSProperties}>
      {deck.map((c) => {
        const up = open.includes(c.key) || matched.includes(c.key);
        return (
          <button key={c.key} type="button" onClick={() => flip(c)} className={`kgs-mem-card ${up ? 'is-up' : ''} ${matched.includes(c.key) ? 'is-matched' : ''}`}
            aria-label={up ? c.label : `Card ${c.key + 1}, face down`} data-pair={c.pair}>
            <span className="kgs-mem-inner">
              <span className="kgs-mem-back" aria-hidden="true">❓</span>
              <span className="kgs-mem-front" aria-hidden={!up}>{c.face}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ---------------- 8 · Puzzle World ----------------
type Scene = 'farm' | 'sea' | 'road' | 'garden' | 'space' | 'park';
export const SCENES: Record<Scene, { name: string; draw: (g: CanvasRenderingContext2D, S: number) => void }> = {
  farm: { name: 'the farm', draw: (g, S) => { sky(g, S, '#7dd3fc', '#e0f2fe'); ground(g, S, '#4ade80', 0.62); emoji(g, '☀️', S * 0.82, S * 0.17, S * 0.16); emoji(g, '🏡', S * 0.3, S * 0.5, S * 0.3); emoji(g, '🐮', S * 0.7, S * 0.76, S * 0.22); emoji(g, '🐔', S * 0.24, S * 0.84, S * 0.14); emoji(g, '🌳', S * 0.86, S * 0.52, S * 0.22); } },
  sea: { name: 'the sea', draw: (g, S) => { sky(g, S, '#38bdf8', '#1e3a8a'); emoji(g, '🐠', S * 0.3, S * 0.3, S * 0.2); emoji(g, '🐙', S * 0.7, S * 0.62, S * 0.24); emoji(g, '🐬', S * 0.72, S * 0.22, S * 0.22); emoji(g, '🐚', S * 0.22, S * 0.86, S * 0.14); emoji(g, '🌿', S * 0.45, S * 0.84, S * 0.18); } },
  road: { name: 'the busy road', draw: (g, S) => { sky(g, S, '#bae6fd', '#f0f9ff'); g.fillStyle = '#475569'; g.fillRect(0, S * 0.6, S, S * 0.4); g.fillStyle = '#facc15'; for (let x = 0; x < S; x += S / 6) g.fillRect(x, S * 0.79, S / 12, S * 0.02); emoji(g, '🚌', S * 0.3, S * 0.68, S * 0.26); emoji(g, '🚗', S * 0.74, S * 0.9, S * 0.2); emoji(g, '✈️', S * 0.7, S * 0.2, S * 0.18); emoji(g, '🏢', S * 0.2, S * 0.36, S * 0.22); } },
  garden: { name: 'the garden', draw: (g, S) => { sky(g, S, '#a5f3fc', '#ecfeff'); ground(g, S, '#86efac', 0.55); emoji(g, '🌻', S * 0.2, S * 0.6, S * 0.24); emoji(g, '🌷', S * 0.5, S * 0.78, S * 0.18); emoji(g, '🦋', S * 0.68, S * 0.3, S * 0.18); emoji(g, '🐝', S * 0.36, S * 0.24, S * 0.12); emoji(g, '🍄', S * 0.8, S * 0.8, S * 0.18); } },
  space: { name: 'outer space', draw: (g, S) => { sky(g, S, '#1e1b4b', '#020617'); for (let k = 0; k < 40; k++) { g.fillStyle = '#fff'; g.fillRect((k * 73) % S, (k * 131) % S, 2, 2); } emoji(g, '🚀', S * 0.3, S * 0.6, S * 0.26); emoji(g, '🪐', S * 0.72, S * 0.28, S * 0.26); emoji(g, '🌙', S * 0.2, S * 0.2, S * 0.16); emoji(g, '⭐', S * 0.78, S * 0.78, S * 0.14); } },
  park: { name: 'the park', draw: (g, S) => { sky(g, S, '#93c5fd', '#eff6ff'); ground(g, S, '#22c55e', 0.6); emoji(g, '🌳', S * 0.2, S * 0.45, S * 0.3); emoji(g, '🛝', S * 0.66, S * 0.62, S * 0.26); emoji(g, '🐕', S * 0.4, S * 0.84, S * 0.16); emoji(g, '🎈', S * 0.84, S * 0.24, S * 0.16); emoji(g, '☁️', S * 0.5, S * 0.14, S * 0.18); } },
};
function sky(g: CanvasRenderingContext2D, S: number, a: string, b: string) { const gr = g.createLinearGradient(0, 0, 0, S); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, S, S); }
function ground(g: CanvasRenderingContext2D, S: number, c: string, at: number) { g.fillStyle = c; g.beginPath(); g.moveTo(0, S * at); g.quadraticCurveTo(S / 2, S * (at - 0.08), S, S * at); g.lineTo(S, S); g.lineTo(0, S); g.fill(); }
function emoji(g: CanvasRenderingContext2D, e: string, x: number, y: number, size: number) { g.font = `${size}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(e, x, y); }

function Jigsaw({ scene, n, guide, done, api }: { scene: Scene; n: number; guide: 'full' | 'faint' | 'peek'; done: (ok: boolean) => void; api: GameApi }) {
  const S = 480;
  const url = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = S;
    SCENES[scene].draw(c.getContext('2d')!, S);
    return c.toDataURL('image/png');
  }, [scene]);
  const [tray] = useState(() => shuffle(Array.from({ length: n * n }, (_, k) => k)));
  const [placed, setPlaced] = useState<Record<number, number>>({}); // slot -> piece
  const [mistakes, setMistakes] = useState(0);
  const [peek, setPeek] = useState(false);
  const onBoard = new Set(Object.values(placed));
  const pieceStyle = (k: number) => ({
    backgroundImage: `url(${url})`,
    backgroundSize: `${n * 100}% ${n * 100}%`,
    backgroundPosition: `${((k % n) / (n - 1)) * 100}% ${(Math.floor(k / n) / (n - 1)) * 100}%`,
  });
  function drop(piece: number, slot: number) {
    if (placed[slot] !== undefined) return;
    if (piece === slot) {
      const next = { ...placed, [slot]: piece };
      setPlaced(next);
      sfx.pop();
      if (Object.keys(next).length === n * n) {
        api.say(`You finished ${SCENES[scene].name}!`);
        done(mistakes === 0);
      }
    } else {
      setMistakes((m) => m + 1);
      api.wrong();
    }
  }
  const dd = useDragDrop<string>((item, target) => drop(Number(item), Number(target.replace('slot-', ''))));
  return (
    <div className="kgs-jigsaw">
      <div className="kgs-jig-board" style={{ '--n': n } as React.CSSProperties}>
        {(guide !== 'peek' || peek) && <div className="kgs-jig-guide" style={{ backgroundImage: `url(${url})`, opacity: guide === 'full' ? 0.45 : peek ? 0.55 : 0.22 }} aria-hidden="true" />}
        {Array.from({ length: n * n }, (_, slot) => (
          <button key={slot} type="button" data-drop={`slot-${slot}`} onClick={() => dd.held !== null && dd.tapTarget(`slot-${slot}`)}
            className={`kgs-jig-slot ${placed[slot] !== undefined ? 'is-full' : ''} ${dd.over === `slot-${slot}` ? 'is-over' : ''}`}
            aria-label={placed[slot] !== undefined ? `Piece ${slot + 1} in place` : `Empty space ${slot + 1}`}>
            {placed[slot] !== undefined && <span className="kgs-jig-piece is-placed" style={pieceStyle(placed[slot])} />}
          </button>
        ))}
      </div>
      {guide === 'peek' && (
        <button type="button" className="kgs-big-btn is-alt" onPointerDown={() => setPeek(true)} onPointerUp={() => setPeek(false)} onPointerLeave={() => setPeek(false)} onClick={() => setPeek((p) => !p)}>
          <Eye className="h-5 w-5" aria-hidden="true" /> Peek
        </button>
      )}
      <div className="kgs-jig-tray">
        {tray.filter((k) => !onBoard.has(k)).map((k) => (
          <button key={k} type="button" className={`kgs-jig-piece ${dd.held === String(k) ? 'is-held' : ''}`} style={pieceStyle(k)} data-piece={k}
            onPointerDown={(ev) => dd.start(String(k), <span className="kgs-jig-piece" style={{ ...pieceStyle(k), width: 90, height: 90, display: 'block' }} />, ev)}
            onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); dd.setHeld(dd.held === String(k) ? null : String(k)); } }}
            aria-pressed={dd.held === String(k)} aria-label={`Puzzle piece ${k + 1}`} />
        ))}
      </div>
      <p className="kgs-hint-soft">Drag a piece to its place — or tap a piece, then tap where it goes.</p>
      {dd.ghostEl}
    </div>
  );
}

export function PuzzleWorld({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const n = level === 1 ? 2 : level === 2 ? 3 : 4;
    const count = level === 1 ? 3 : 2;
    const guide = level === 1 ? 'full' : level === 2 ? 'faint' : 'peek';
    return sample(Object.keys(SCENES) as Scene[], count).map((sc) => ({
      prompt: <p className="kgs-q">Put {SCENES[sc].name} back together!</p>,
      speak: `Put ${SCENES[sc].name} back together`,
      custom: (done, a) => <Jigsaw scene={sc} n={n} guide={guide} done={done} api={a} />,
    }));
  };
  return <ChoiceGame make={make} api={api} />;
}

// ---------------- 9 · What Happens Next? ----------------
type Step = { e: string; t: string };
export const STORIES: Array<{ name: string; steps: Step[] }> = [
  { name: 'Growing a flower', steps: [{ e: '🌰', t: 'Plant a seed' }, { e: '🌱', t: 'A sprout grows' }, { e: '🪴', t: 'The plant gets big' }, { e: '🌷', t: 'A flower opens' }, { e: '💐', t: 'Pick the flowers' }] },
  { name: 'From egg to hen', steps: [{ e: '🥚', t: 'An egg' }, { e: '🐣', t: 'It hatches' }, { e: '🐥', t: 'A little chick' }, { e: '🐔', t: 'A big hen' }] },
  { name: 'My morning', steps: [{ e: '🛏️', t: 'Wake up' }, { e: '🪥', t: 'Brush my teeth' }, { e: '🥣', t: 'Eat breakfast' }, { e: '🎒', t: 'Go to school' }] },
  { name: 'Making a cake', steps: [{ e: '🥚', t: 'Crack the eggs' }, { e: '🥣', t: 'Mix everything' }, { e: '♨️', t: 'Bake it' }, { e: '🎂', t: 'Add candles' }, { e: '😋', t: 'Eat it!' }] },
  { name: 'Apple tree', steps: [{ e: '🌸', t: 'Blossom' }, { e: '🍏', t: 'A small green apple' }, { e: '🍎', t: 'A big red apple' }, { e: '🧺', t: 'Pick the apples' }] },
  { name: 'A whole day', steps: [{ e: '🌅', t: 'Sunrise' }, { e: '☀️', t: 'Midday' }, { e: '🌇', t: 'Sunset' }, { e: '🌙', t: 'Night' }] },
  { name: 'After the rain', steps: [{ e: '☀️', t: 'Sunny' }, { e: '☁️', t: 'Clouds come' }, { e: '🌧️', t: 'It rains' }, { e: '🌈', t: 'A rainbow' }] },
  { name: 'Melting ice', steps: [{ e: '🧊', t: 'Ice cube' }, { e: '💧', t: 'It melts into water' }, { e: '♨️', t: 'Hot water steams' }] },
  { name: 'Making a sandwich', steps: [{ e: '🍞', t: 'Take bread' }, { e: '🧀', t: 'Add cheese' }, { e: '🥪', t: 'Close the sandwich' }, { e: '😋', t: 'Eat it' }] },
];

function Sequence({ steps, done, api }: { steps: Step[]; done: (ok: boolean) => void; api: GameApi }) {
  const [cards] = useState(() => {
    let s = shuffle(steps.map((_, k) => k));
    if (s.every((v, k) => v === k)) s = [...s.slice(1), s[0]];
    return s;
  });
  const [slots, setSlots] = useState<Array<number | null>>(steps.map(() => null));
  const [wrongOnce, setWrongOnce] = useState(false);
  const used = new Set(slots.filter((x) => x !== null) as number[]);
  function place(k: number, at?: number) {
    if (used.has(k)) return;
    const i = at ?? slots.findIndex((x) => x === null);
    if (i < 0 || slots[i] !== null) return;
    const next = [...slots];
    next[i] = k;
    setSlots(next);
    sfx.pop();
    if (next.every((x) => x !== null)) {
      if (next.every((v, j) => v === j)) {
        api.say(steps.map((s) => s.t).join(', then '));
        done(!wrongOnce);
      } else {
        setWrongOnce(true);
        api.wrong();
        window.setTimeout(() => setSlots(next.map((v, j) => (v === j ? v : null))), 700);
      }
    }
  }
  const dd = useDragDrop<string>((item, target) => place(Number(item), Number(target.replace('step-', ''))), (item) => place(Number(item)));
  return (
    <div className="kgs-seqgame">
      <ol className="kgs-seq-slots">
        {slots.map((v, i) => (
          <li key={i}>
            <span className="kgs-seq-n">{i + 1}</span>
            <button type="button" data-drop={`step-${i}`} className={`kgs-seq-slot ${v !== null ? 'is-full' : ''} ${dd.over === `step-${i}` ? 'is-over' : ''}`}
              onClick={() => v !== null && setSlots(slots.map((x, j) => (j === i ? null : x)))} aria-label={v !== null ? `${steps[v].t}, step ${i + 1}. Tap to take it out.` : `Empty step ${i + 1}`}>
              {v !== null ? (<><span className="kgs-emoji kgs-emoji-md">{steps[v].e}</span><span className="kgs-seq-t">{steps[v].t}</span></>) : '?'}
            </button>
          </li>
        ))}
      </ol>
      <div className="kgs-seq-cards">
        {cards.map((k) => (
          <button key={k} type="button" disabled={used.has(k)} className="kgs-seq-card" data-step={k}
            onPointerDown={(ev) => dd.start(String(k), <span className="kgs-seq-card"><span className="kgs-emoji kgs-emoji-md">{steps[k].e}</span></span>, ev)}
            onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); place(k); } }} aria-label={steps[k].t}>
            <span className="kgs-emoji kgs-emoji-md">{steps[k].e}</span>
            <span className="kgs-seq-t">{steps[k].t}</span>
          </button>
        ))}
      </div>
      <p className="kgs-hint-soft">Tap the pictures in order: first, next, last. Tap a step to take it out.</p>
      {dd.ghostEl}
    </div>
  );
}

export function WhatHappensNext({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    const pickSteps = (s: Step[], n: number) => (s.length <= n ? s : n === 3 ? [s[0], s[Math.floor(s.length / 2)], s[s.length - 1]] : s.slice(0, n));
    if (level === 1) {
      sample(STORIES, 3).forEach((st) => R.push({ prompt: <p className="kgs-q">{st.name}: what comes first?</p>, speak: `${st.name}. Put the pictures in order.`, custom: (done, a) => <Sequence steps={pickSteps(st.steps, 3)} done={done} api={a} /> }));
    } else if (level === 2) {
      sample(STORIES.filter((s) => s.steps.length >= 4), 4).forEach((st) => R.push({ prompt: <p className="kgs-q">{st.name}</p>, speak: `${st.name}. Put the pictures in order.`, custom: (done, a) => <Sequence steps={pickSteps(st.steps, 4)} done={done} api={a} /> }));
    } else {
      sample(STORIES.filter((s) => s.steps.length >= 5), 2).forEach((st) => R.push({ prompt: <p className="kgs-q">{st.name}</p>, speak: `${st.name}. Put all the steps in order.`, custom: (done, a) => <Sequence steps={st.steps} done={done} api={a} /> }));
      sample(STORIES.filter((s) => s.steps.length === 4), 2).forEach((st) => R.push({ prompt: <p className="kgs-q">{st.name}</p>, speak: `${st.name}. Put the steps in order.`, custom: (done, a) => <Sequence steps={st.steps} done={done} api={a} /> }));
      sample(STORIES, 2).forEach((st) => {
        const k = 1 + rand(st.steps.length - 1);
        const ans = st.steps[k];
        const pool = STORIES.flatMap((x) => x.steps).filter((x) => x.e !== ans.e);
        R.push({
          prompt: <div className="kgs-q"><p>{st.name}</p><p className="kgs-seq">{st.steps.slice(0, k).map((x, j) => <span key={j} className="kgs-emoji kgs-emoji-md">{x.e}</span>)}<span className="kgs-num is-gap">?</span></p><p>What happens next?</p></div>,
          speak: `${st.steps.slice(0, k).map((x) => x.t).join(', then ')}. What happens next?`,
          options: shuffle([ans, ...sample(pool, 3)]).map((x) => ({ id: x.e + x.t, view: <span className="kgs-emoji kgs-emoji-lg">{x.e}</span>, label: x.t })),
          answer: ans.e + ans.t,
        });
      });
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}

// ---------------- 10 · Treasure Hunt ----------------
interface Spot { id: number; e: string; x: number; y: number; hidden: boolean; tags: string[] }
export const HUNT_ITEMS: Array<{ e: string; n: string; tags: string[] }> = [
  { e: '🍎', n: 'apple', tags: ['red', 'food', 'fruit', 'apple', 'a'] }, { e: '🍌', n: 'banana', tags: ['yellow', 'food', 'fruit', 'banana', 'b'] },
  { e: '🐶', n: 'dog', tags: ['animal', 'dog', 'd', 'woof'] }, { e: '🐱', n: 'cat', tags: ['animal', 'cat', 'c', 'meow'] }, { e: '🐮', n: 'cow', tags: ['animal', 'cow', 'moo'] },
  { e: '🐸', n: 'frog', tags: ['animal', 'green', 'frog', 'f'] }, { e: '⚽', n: 'ball', tags: ['toy', 'ball', 'round'] }, { e: '🚗', n: 'car', tags: ['red', 'car', 'vehicle'] },
  { e: '🎈', n: 'balloon', tags: ['red', 'toy', 'balloon', 'fly'] }, { e: '🔑', n: 'key', tags: ['key', 'metal', 'k'] }, { e: '⭐', n: 'star', tags: ['yellow', 'star', 's'] },
  { e: '🌸', n: 'flower', tags: ['pink', 'flower'] }, { e: '🦓', n: 'zebra', tags: ['animal', 'zebra', 'z'] }, { e: '🐝', n: 'bee', tags: ['animal', 'yellow', 'bee', 'fly'] },
  { e: '🥕', n: 'carrot', tags: ['orange', 'food', 'vegetable', 'carrot'] }, { e: '👑', n: 'crown', tags: ['crown', 'yellow', 'treasure'] }, { e: '💎', n: 'gem', tags: ['blue', 'treasure', 'gem'] },
  { e: '📚', n: 'book', tags: ['book', 'read'] }, { e: '✈️', n: 'plane', tags: ['vehicle', 'fly', 'plane'] }, { e: '🐟', n: 'fish', tags: ['animal', 'fish', 'swim'] },
];
const NUMBERS_E = ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣'];

function Hunt({ count, coverShare, target, clue, done, api }: { count: number; coverShare: number; target: (s: Spot) => boolean; clue: { e: string; text: string; items: Array<{ e: string; n?: string; tags: string[] }> }; done: (ok: boolean) => void; api: GameApi }) {
  const [spots] = useState<Spot[]>(() => {
    const cells = shuffle(Array.from({ length: 24 }, (_, k) => k)).slice(0, count);
    const items = shuffle(clue.items).slice(0, count);
    return cells.map((c, k) => ({
      id: k,
      e: items[k].e,
      tags: items[k].tags,
      x: 6 + (c % 6) * 15.5 + rand(6),
      y: 8 + Math.floor(c / 6) * 22 + rand(8),
      hidden: Math.random() < coverShare,
    }));
  });
  const [lifted, setLifted] = useState<number[]>([]);
  const [found, setFound] = useState(false);
  const [missed, setMissed] = useState(0);
  function tap(s: Spot) {
    if (found) return;
    if (s.hidden && !lifted.includes(s.id)) {
      setLifted((l) => [...l, s.id]);
      sfx.pop();
      return;
    }
    if (target(s)) {
      setFound(true);
      done(missed === 0);
    } else {
      setMissed((m) => m + 1);
      api.wrong();
    }
  }
  return (
    <div className="kgs-hunt">
      <div className="kgs-hunt-clue"><span className="kgs-emoji kgs-emoji-md">{clue.e}</span><span>{clue.text}</span></div>
      <div className="kgs-hunt-scene" role="group" aria-label="Treasure scene">
        {spots.map((s) => {
          const covered = s.hidden && !lifted.includes(s.id);
          return (
            <button key={s.id} type="button" onClick={() => tap(s)} className={`kgs-spot ${covered ? 'is-covered' : ''} ${found && target(s) ? 'is-found' : ''}`} style={{ left: `${s.x}%`, top: `${s.y}%` }}
              aria-label={covered ? 'A bush. Tap to look under it.' : s.e}>
              {covered ? <span className="kgs-cover" aria-hidden="true">{s.id % 2 ? '🌳' : '🪨'}</span> : <span className="kgs-spot-e">{s.e}</span>}
            </button>
          );
        })}
      </div>
      <p className="kgs-hint-soft">{coverShare > 0 ? 'Some things hide under bushes and rocks: tap them to look!' : 'Look carefully and tap it!'}</p>
    </div>
  );
}

export function TreasureHunt({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    if (level === 1) {
      for (let k = 0; k < 4; k++) {
        const items = sample(HUNT_ITEMS, 8);
        const t = pick(items);
        R.push({ speak: `Find the ${t.n}`, custom: (done, a) => <Hunt count={8} coverShare={0} target={(s) => s.e === t.e} clue={{ e: t.e, text: 'Find this!', items }} done={done} api={a} /> });
      }
    } else if (level === 2) {
      const clues: Array<{ text: string; ok: (tags: string[]) => boolean; e: string }> = [
        { text: 'Find something red you can eat', ok: (t) => t.includes('red') && t.includes('food'), e: '🔴🍽️' },
        { text: 'Find an animal that says moo', ok: (t) => t.includes('moo'), e: '🐄❓' },
        { text: 'Find something that can fly', ok: (t) => t.includes('fly'), e: '🪽❓' },
        { text: 'Find a yellow fruit', ok: (t) => t.includes('yellow') && t.includes('fruit'), e: '🟡🍽️' },
        { text: 'Find the treasure crown', ok: (t) => t.includes('crown'), e: '👑❓' },
        { text: 'Find an animal that swims', ok: (t) => t.includes('swim'), e: '🌊❓' },
      ];
      sample(clues, 5).forEach((c) => {
        const hits = HUNT_ITEMS.filter((i) => c.ok(i.tags));
        const t = pick(hits);
        const items = [t, ...sample(HUNT_ITEMS.filter((i) => !c.ok(i.tags)), 13)];
        R.push({ speak: c.text, custom: (done, a) => <Hunt count={14} coverShare={0.3} target={(s) => c.ok(s.tags)} clue={{ e: c.e, text: c.text, items }} done={done} api={a} /> });
      });
    } else {
      const challenges: Array<() => { text: string; e: string; ok: (s: Spot) => boolean; items: Array<{ e: string; n?: string; tags: string[] }> }> = [
        () => { const a = 1 + rand(4), b = 1 + rand(4); const ans = String(a + b); return { text: `Find the number that is ${a} + ${b}`, e: '🔢', ok: (s) => s.tags.includes(`n${ans}`), items: [{ e: NUMBERS_E[a + b], tags: [`n${ans}`] }, ...sample(NUMBERS_E.map((e, k) => ({ e, tags: [`n${k}`] })).filter((x) => !x.tags.includes(`n${ans}`)), 5), ...sample(HUNT_ITEMS, 12)] }; },
        () => ({ text: 'Find the animal whose name starts with Z', e: '🔤', ok: (s) => s.tags.includes('z'), items: [HUNT_ITEMS.find((i) => i.tags.includes('z'))!, ...sample(HUNT_ITEMS.filter((i) => !i.tags.includes('z')), 17)] }),
        () => ({ text: 'Riddle: I am orange, I grow in the ground, rabbits love me!', e: '🤔', ok: (s) => s.tags.includes('carrot'), items: [HUNT_ITEMS.find((i) => i.tags.includes('carrot'))!, ...sample(HUNT_ITEMS.filter((i) => !i.tags.includes('carrot')), 17)] }),
        () => ({ text: 'Riddle: I open doors and I am made of metal.', e: '🤔', ok: (s) => s.tags.includes('key'), items: [HUNT_ITEMS.find((i) => i.tags.includes('key'))!, ...sample(HUNT_ITEMS.filter((i) => !i.tags.includes('key')), 17)] }),
        () => ({ text: 'Find the treasure: a shiny blue gem!', e: '🗺️', ok: (s) => s.tags.includes('gem'), items: [HUNT_ITEMS.find((i) => i.tags.includes('gem'))!, ...sample(HUNT_ITEMS.filter((i) => !i.tags.includes('gem')), 17)] }),
        () => { const n = 5 + rand(4); return { text: `Find the number that comes after ${n}`, e: '🔢', ok: (s) => s.tags.includes(`n${n + 1}`), items: [{ e: NUMBERS_E[n + 1], tags: [`n${n + 1}`] }, ...NUMBERS_E.map((e, k) => ({ e, tags: [`n${k}`] })).filter((x, k) => k !== n + 1).slice(0, 5), ...sample(HUNT_ITEMS, 12)] }; },
        () => ({ text: 'Find the animal that says woof', e: '🔊', ok: (s) => s.tags.includes('woof'), items: [HUNT_ITEMS.find((i) => i.tags.includes('woof'))!, ...sample(HUNT_ITEMS.filter((i) => !i.tags.includes('woof')), 17)] }),
      ];
      sample(challenges, 6).forEach((mk) => {
        const c = mk();
        R.push({ speak: c.text, custom: (done, a) => <Hunt count={18} coverShare={0.45} target={c.ok} clue={{ e: c.e, text: c.text, items: c.items }} done={done} api={a} /> });
      });
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}
