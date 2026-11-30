// Creativity: 12 Little Artists Studio (drawing, colouring pages, paint mixing) · 13 Music Playground
import { Download, Eraser, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { drum, sfx, tone } from '../audio';
import { pick, rand, shuffle } from '../data';
import { ChoiceGame, type ChoiceRound } from '../kit';
import type { GameApi, GameProps } from '../types';
import { MixColoursTask } from './science';

// ---------------- 12 · Little Artists Studio ----------------
const INKS = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#92400e', '#0f172a', '#ffffff'];
const NUM_KEY: Record<number, string> = { 1: '#ef4444', 2: '#3b82f6', 3: '#facc15', 4: '#22c55e', 5: '#92400e' };

interface Region { id: string; d?: string; shape?: React.ReactNode; num?: number; label: [number, number] }
// A house scene; each region is a tappable area.
const HOUSE: Region[] = [
  { id: 'sky', d: 'M0 0H300V190H0Z', num: 2, label: [40, 40] },
  { id: 'sun', d: 'M250 50m-28 0a28 28 0 1 0 56 0a28 28 0 1 0 -56 0', num: 3, label: [250, 55] },
  { id: 'grass', d: 'M0 190H300V300H0Z', num: 4, label: [40, 270] },
  { id: 'wall', d: 'M70 140H190V250H70Z', num: 3, label: [90, 170] },
  { id: 'roof', d: 'M55 142L130 80L205 142Z', num: 1, label: [130, 125] },
  { id: 'door', d: 'M115 195H145V250H115Z', num: 5, label: [130, 228] },
  { id: 'window', d: 'M155 160H180V185H155Z', num: 2, label: [167, 177] },
  { id: 'trunk', d: 'M238 190H252V250H238Z', num: 5, label: [245, 235] },
  { id: 'tree', d: 'M245 150m-32 0a32 32 0 1 0 64 0a32 32 0 1 0 -64 0', num: 4, label: [245, 155] },
];
const FISH: Region[] = [
  { id: 'water', d: 'M0 0H300V300H0Z', num: 2, label: [30, 30] },
  { id: 'sand', d: 'M0 250Q150 225 300 250V300H0Z', num: 3, label: [40, 285] },
  { id: 'tail', d: 'M205 150L265 110L265 190Z', num: 1, label: [248, 152] },
  { id: 'body', d: 'M150 150m-70 0a70 45 0 1 0 140 0a70 45 0 1 0 -140 0', num: 1, label: [150, 160] },
  { id: 'fin', d: 'M140 110Q160 75 185 112Z', num: 3, label: [160, 103] },
  { id: 'eye', d: 'M112 140m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0', num: 5, label: [112, 144] },
  { id: 'weed', d: 'M40 250Q20 200 45 170Q60 200 50 250Z', num: 4, label: [40, 222] },
  { id: 'bubble', d: 'M70 80m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0', num: 2, label: [70, 84] },
];

function ColourPage({ page, numbers, onProgress, api }: { page: Region[]; numbers: boolean; onProgress: (filled: number, correct: boolean, mistakes: number) => void; api: GameApi }) {
  const [ink, setInk] = useState(INKS[0]);
  const [fills, setFills] = useState<Record<string, string>>({});
  const [mistakes, setMistakes] = useState(0);
  function fill(r: Region) {
    if (numbers && r.num && NUM_KEY[r.num] !== ink) {
      setMistakes((m) => m + 1);
      api.wrong();
      api.say(`This part is number ${r.num}`);
      return;
    }
    const next = { ...fills, [r.id]: ink };
    setFills(next);
    sfx.pop();
    const correct = page.every((x) => next[x.id] && (!numbers || next[x.id] === NUM_KEY[x.num!]));
    onProgress(Object.keys(next).length, correct, mistakes);
  }
  const inks = numbers ? Object.values(NUM_KEY) : INKS.slice(0, 9);
  return (
    <div className="kgs-colour">
      <svg viewBox="0 0 300 300" className="kgs-colour-page" role="group" aria-label="Colouring page">
        {page.map((r) => (
          <path key={r.id} d={r.d} fill={fills[r.id] ?? '#ffffff'} stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" onClick={() => fill(r)}
            role="button" tabIndex={0} aria-label={`${r.id}${numbers ? `, number ${r.num}` : ''}${fills[r.id] ? ', coloured' : ''}`}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fill(r); } }} className="kgs-region" />
        ))}
        {numbers && page.map((r) => !fills[r.id] && (
          <text key={`n${r.id}`} x={r.label[0]} y={r.label[1]} textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a" pointerEvents="none">{r.num}</text>
        ))}
      </svg>
      <div className="kgs-palette" role="group" aria-label="Colours">
        {inks.map((c, k) => (
          <button key={c} type="button" className="kgs-ink" style={{ background: c }} aria-pressed={ink === c} onClick={() => { setInk(c); sfx.tap(); }} aria-label={numbers ? `Colour number ${k + 1}` : `Colour ${c}`}>
            {numbers && <span>{k + 1}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

function DrawPad({ onStroke }: { onStroke: (n: number) => void }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const [ink, setInk] = useState('#3b82f6');
  const [size, setSize] = useState(10);
  const [eraser, setEraser] = useState(false);
  const strokes = useRef(0);
  const last = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const g = cv.current!.getContext('2d')!;
    g.fillStyle = '#fff';
    g.fillRect(0, 0, 600, 420);
  }, []);
  const pos = (e: React.PointerEvent) => {
    const r = cv.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 600, y: ((e.clientY - r.top) / r.height) * 420 };
  };
  function line(a: { x: number; y: number }, b: { x: number; y: number }) {
    const g = cv.current!.getContext('2d')!;
    g.strokeStyle = eraser ? '#ffffff' : ink;
    g.lineWidth = eraser ? size * 2.5 : size;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(a.x, a.y);
    g.lineTo(b.x, b.y);
    g.stroke();
  }
  function save() {
    const a = document.createElement('a');
    a.href = cv.current!.toDataURL('image/png');
    a.download = 'my-drawing.png';
    a.click();
  }
  return (
    <div className="kgs-draw">
      <canvas ref={cv} width={600} height={420} className="kgs-draw-pad" aria-label="Drawing paper" role="img"
        onPointerDown={(e) => { e.preventDefault(); (e.target as Element).setPointerCapture?.(e.pointerId); last.current = pos(e); line(last.current, last.current); }}
        onPointerMove={(e) => { if (!last.current) return; const p = pos(e); line(last.current, p); last.current = p; }}
        onPointerUp={() => { if (last.current) { strokes.current += 1; onStroke(strokes.current); } last.current = null; }}
        onPointerLeave={() => (last.current = null)} />
      <div className="kgs-palette" role="group" aria-label="Brush colours">
        {INKS.map((c) => (
          <button key={c} type="button" className="kgs-ink" style={{ background: c }} aria-pressed={!eraser && ink === c} onClick={() => { setInk(c); setEraser(false); sfx.tap(); }} aria-label={`Brush colour ${c}`} />
        ))}
      </div>
      <div className="kgs-row">
        {[5, 10, 20].map((s) => (
          <button key={s} type="button" className={`kgs-tool ${size === s && !eraser ? 'is-on' : ''}`} onClick={() => { setSize(s); setEraser(false); }} aria-label={`Brush size ${s}`}>
            <span style={{ width: s + 4, height: s + 4 }} className="kgs-dot" />
          </button>
        ))}
        <button type="button" className={`kgs-tool ${eraser ? 'is-on' : ''}`} onClick={() => setEraser((x) => !x)} aria-pressed={eraser} aria-label="Eraser"><Eraser className="h-6 w-6" /></button>
        <button type="button" className="kgs-tool" onClick={() => { const g = cv.current!.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 600, 420); }} aria-label="Clear the page"><Trash2 className="h-6 w-6" /></button>
        <button type="button" className="kgs-tool" onClick={save} aria-label="Save my drawing"><Download className="h-6 w-6" /></button>
      </div>
    </div>
  );
}

export function ArtistsStudio({ level, api }: GameProps) {
  type Tab = 'colour' | 'draw' | 'mix';
  const tabs: Tab[] = level === 1 ? ['colour', 'draw'] : ['colour', 'mix', 'draw'];
  const [tab, setTab] = useState<Tab>('colour');
  const [page] = useState(() => (level === 2 ? FISH : level === 3 ? pick([HOUSE, FISH]) : HOUSE));
  const missions = {
    colour: level === 1 ? 'Colour 4 parts of the picture' : level === 2 ? 'Colour the whole picture' : 'Colour by numbers: match every number',
    mix: level === 2 ? 'Mix paints to make the colours asked' : 'Mix two new colours',
    draw: level === 3 ? 'Draw your own picture (5 lines or more)' : 'Draw something you love',
  };
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [clean, setClean] = useState<Record<string, boolean>>({ colour: true, mix: true, draw: true });
  const need = tabs;
  useEffect(() => api.progress(need.filter((t) => done[t]).length, need.length), [done]); // eslint-disable-line react-hooks/exhaustive-deps
  function complete(t: Tab, ok = true) {
    if (done[t]) return;
    setDone((d) => ({ ...d, [t]: true }));
    if (!ok) setClean((c) => ({ ...c, [t]: false }));
    api.correct('Mission done!');
  }
  const all = need.every((t) => done[t]);
  return (
    <div className="kgs-studio">
      <ul className="kgs-missions">
        {need.map((t) => (
          <li key={t} className={done[t] ? 'is-done' : ''}><span aria-hidden="true">{done[t] ? '✅' : '⬜'}</span> {missions[t]}</li>
        ))}
      </ul>
      <div role="tablist" className="kgs-studio-tabs">
        {tabs.map((t) => (
          <button key={t} role="tab" type="button" aria-selected={tab === t} onClick={() => setTab(t)}>
            {t === 'colour' ? '🖍️ Colour' : t === 'draw' ? '🖌️ Draw' : '🎨 Mix'}
          </button>
        ))}
      </div>
      <div hidden={tab !== 'colour'}>
        <ColourPage page={page} numbers={level === 3} api={api}
          onProgress={(n, correct, mistakes) => {
            if (level === 1 && n >= 4) complete('colour');
            if (level === 2 && n >= page.length) complete('colour');
            if (level === 3 && correct) complete('colour', mistakes === 0);
          }} />
      </div>
      <div hidden={tab !== 'draw'}>
        <DrawPad onStroke={(n) => n >= (level === 3 ? 5 : 3) && complete('draw')} />
      </div>
      {tab === 'mix' && !done.mix && <MixColoursTask level={level} api={api} done={(ok) => complete('mix', ok)} />}
      {tab === 'mix' && done.mix && <p className="kgs-q">🎨 Beautiful colours!</p>}
      <button type="button" className="kgs-big-btn" disabled={!all} onClick={() => api.finish(need.filter((t) => clean[t]).length, need.length)}>
        🎉 I finished my art!
      </button>
      {!all && <p className="kgs-hint-soft">Finish every mission, then press the button.</p>}
    </div>
  );
}

// ---------------- 13 · Music Playground ----------------
const NOTES = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5]; // C D E F G A B C
const BAR_COLOURS = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'];
const play = (k: number) => tone(NOTES[k], 0.6, 'triangle', 0.22, 0, true);

function Xylophone({ song, done, api, freeTaps = 8 }: { song?: number[]; done: (ok: boolean) => void; api: GameApi; freeTaps?: number }) {
  const [hit, setHit] = useState<number | null>(null);
  const [taps, setTaps] = useState(0);
  const [pos, setPos] = useState(0);
  const [miss, setMiss] = useState(0);
  function tapBar(k: number) {
    play(k);
    setHit(k);
    window.setTimeout(() => setHit((h) => (h === k ? null : h)), 180);
    if (song) {
      if (k === song[pos]) {
        const p = pos + 1;
        setPos(p);
        if (p >= song.length) { api.say('You played Twinkle Twinkle Little Star!'); window.setTimeout(() => done(miss <= 2), 600); }
      } else setMiss((m) => m + 1);
    } else {
      const t = taps + 1;
      setTaps(t);
      if (t === freeTaps) done(true);
    }
  }
  return (
    <div className="kgs-xylo-wrap">
      {song ? <p className="kgs-q">Play the song: tap the shining bar!</p> : <p className="kgs-q">Play the xylophone! ({Math.min(taps, freeTaps)}/{freeTaps})</p>}
      <div className="kgs-xylo" role="group" aria-label="Xylophone">
        {NOTES.map((_, k) => (
          <button key={k} type="button" className={`kgs-bar ${hit === k ? 'is-hit' : ''} ${song && song[pos] === k ? 'is-next' : ''}`} style={{ '--bar': BAR_COLOURS[k], height: `${100 - k * 7}%` } as React.CSSProperties} onPointerDown={() => tapBar(k)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tapBar(k); } }} aria-label={`Note ${'CDEFGABC'[k]}`}>
            {'CDEFGABC'[k]}
          </button>
        ))}
      </div>
      {song && <p className="kgs-hint-soft">{pos} / {song.length} notes</p>}
    </div>
  );
}

const PADS = [
  { c: '#ef4444', f: 392, e: '🔴' }, { c: '#22c55e', f: 523.25, e: '🟢' }, { c: '#3b82f6', f: 659.25, e: '🔵' }, { c: '#facc15', f: 783.99, e: '🟡' },
];
function Rhythm({ length, done, api }: { length: number; done: (ok: boolean) => void; api: GameApi }) {
  const [seq] = useState(() => Array.from({ length }, () => rand(4)));
  const [lit, setLit] = useState<number | null>(null);
  const [turn, setTurn] = useState<'listen' | 'play'>('listen');
  const [pos, setPos] = useState(0);
  const [miss, setMiss] = useState(0);
  function show() {
    setTurn('listen');
    setPos(0);
    seq.forEach((k, j) => {
      window.setTimeout(() => { setLit(k); tone(PADS[k].f, 0.35, 'sine', 0.22, 0, true); }, 700 + j * 650);
      window.setTimeout(() => setLit(null), 700 + j * 650 + 380);
    });
    window.setTimeout(() => setTurn('play'), 700 + seq.length * 650);
  }
  useEffect(() => { const t = window.setTimeout(show, 600); return () => window.clearTimeout(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  function tapPad(k: number) {
    if (turn !== 'play') return;
    tone(PADS[k].f, 0.3, 'sine', 0.22, 0, true);
    setLit(k);
    window.setTimeout(() => setLit(null), 200);
    if (k === seq[pos]) {
      if (pos + 1 >= seq.length) done(miss === 0);
      else setPos(pos + 1);
    } else {
      setMiss((m) => m + 1);
      api.wrong();
      window.setTimeout(show, 700);
    }
  }
  return (
    <div className="kgs-rhythm">
      <p className="kgs-q">{turn === 'listen' ? '👀 Watch and listen…' : `👉 Your turn! (${pos}/${seq.length})`}</p>
      <div className="kgs-pads" data-seq={seq.join(',')}>
        {PADS.map((p, k) => (
          <button key={k} type="button" className={`kgs-pad ${lit === k ? 'is-lit' : ''}`} style={{ '--pad': p.c } as React.CSSProperties} onPointerDown={() => tapPad(k)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tapPad(k); } }} aria-label={`Pad ${k + 1}`} disabled={turn !== 'play'} />
        ))}
      </div>
      <button type="button" className="kgs-big-btn is-alt" onClick={show} disabled={turn === 'listen'}>🔁 Show me again</button>
    </div>
  );
}

/** Plays the round's sound once when the round opens; the button plays it again (not while it is still playing). */
function SoundButton({ playIt, length = 1.4 }: { playIt: () => void; length?: number }) {
  const [busy, setBusy] = useState(false);
  const timer = useRef(0);
  const play = () => {
    if (busy) return;
    playIt();
    setBusy(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setBusy(false), length * 1000);
  };
  useEffect(() => {
    const t = window.setTimeout(play, 700);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(timer.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return <button type="button" className="kgs-big-btn" onClick={play} disabled={busy}>{busy ? '🎵 Listen…' : '▶ Play the sound'}</button>;
}
const loudSoft = (loud: boolean) => () => [0, 0.4, 0.8].forEach((w) => tone(440, 0.3, 'square', loud ? 0.35 : 0.03, w, true));
const highLow = (high: boolean) => () => [0, 0.35, 0.7].forEach((w) => tone(high ? 1400 : 220, 0.3, 'triangle', 0.24, w, true));
const fastSlow = (fast: boolean) => () => Array.from({ length: fast ? 8 : 4 }, (_, k) => drum('snare', k * (fast ? 0.18 : 0.6), true));
const BEAT = 0.7; // seconds between counted drum beats: slow enough to count along

/** "How many drum beats?": plays n clear drum hits, and the drum jumps on each hit so children can count along. */
function DrumCount({ n }: { n: number }) {
  const [hit, setHit] = useState(0); // which beat is sounding (0 = none)
  const timers = useRef<number[]>([]);
  const playIt = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    for (let k = 0; k < n; k++) {
      drum('tom', k * BEAT, true, 0.7);
      timers.current.push(window.setTimeout(() => setHit(k + 1), k * BEAT * 1000));
      timers.current.push(window.setTimeout(() => setHit(0), k * BEAT * 1000 + 250));
    }
  };
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  return (
    <div className="kgs-q">
      <p>How many drum beats?</p>
      <span className={`kgs-emoji kgs-emoji-lg kgs-drum ${hit ? 'is-hit' : ''}`} aria-hidden="true">🥁</span>
      <SoundButton playIt={playIt} length={n * BEAT + 0.4} />
    </div>
  );
}

export function MusicPlayground({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    const quiz = (playIt: () => void, q: string, opts: Array<{ id: string; e: string; t: string }>, answer: string): ChoiceRound => ({
      prompt: <div className="kgs-q"><p>{q}</p><SoundButton playIt={playIt} length={q.includes('fast') ? 2.4 : 1.4} /></div>,
      options: opts.map((o) => ({ id: o.id, view: <span className="grid justify-items-center"><span className="kgs-emoji kgs-emoji-lg">{o.e}</span><span className="kgs-seq-t">{o.t}</span></span>, label: o.t })),
      answer,
      big: true,
    });
    const TWINKLE = [0, 0, 4, 4, 5, 5, 4];
    const TWINKLE2 = [3, 3, 2, 2, 1, 1, 0];
    if (level === 1) {
      R.push({ speak: 'Play the xylophone. Tap the coloured bars!', custom: (done, a) => <Xylophone done={done} api={a} freeTaps={8} /> });
      [2, 3].forEach((n) => R.push({ speak: 'Watch the lights, then copy me!', custom: (done, a) => <Rhythm length={n} done={done} api={a} /> }));
      shuffle([true, false]).forEach((loud) => R.push(quiz(loudSoft(loud), 'Is this sound loud or soft?', [{ id: 'loud', e: '🐘', t: 'Loud' }, { id: 'soft', e: '🐭', t: 'Soft' }], loud ? 'loud' : 'soft')));
    } else if (level === 2) {
      R.push({ speak: 'Play the song. Tap the shining bar each time.', custom: (done, a) => <Xylophone song={TWINKLE} done={done} api={a} /> });
      [3, 4, 4].forEach((n) => R.push({ speak: 'Watch the lights, then copy me!', custom: (done, a) => <Rhythm length={n} done={done} api={a} /> }));
      shuffle([true, false]).forEach((high) => R.push(quiz(highLow(high), 'Is this sound high or low?', [{ id: 'high', e: '🐦', t: 'High' }, { id: 'low', e: '🐻', t: 'Low' }], high ? 'high' : 'low')));
    } else {
      R.push({ speak: 'Play the whole first part of the song.', custom: (done, a) => <Xylophone song={[...TWINKLE, ...TWINKLE2]} done={done} api={a} /> });
      [4, 5, 6].forEach((n) => R.push({ speak: 'Watch the lights, then copy me!', custom: (done, a) => <Rhythm length={n} done={done} api={a} /> }));
      const fast = Math.random() < 0.5;
      R.push(quiz(fastSlow(fast), 'Is this beat fast or slow?', [{ id: 'fast', e: '🐇', t: 'Fast' }, { id: 'slow', e: '🐢', t: 'Slow' }], fast ? 'fast' : 'slow'));
      const n = 2 + rand(4);
      R.push({
        prompt: <DrumCount n={n} />,
        options: shuffle([2, 3, 4, 5]).map((x) => ({ id: String(x), view: <span className="kgs-num">{x}</span>, label: String(x) })),
        answer: String(n),
        textOptions: true,
      });
      const high = Math.random() < 0.5;
      R.push(quiz(highLow(high), 'High or low?', [{ id: 'high', e: '🐦', t: 'High' }, { id: 'low', e: '🐻', t: 'Low' }], high ? 'high' : 'low'));
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}
