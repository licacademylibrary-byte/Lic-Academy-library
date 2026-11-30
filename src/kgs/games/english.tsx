// English: 1 Alphabet Adventure · 2 Word Builder · 3 Listen and Choose
import { useState } from 'react';
import { ANIMALS, COLORS, FIRST_LETTERS, FRUITS, LETTERS, LETTER_PICS, OBJECTS, VEGGIES, WORDS, pick, sample, shuffle, withDistractors, type Pic } from '../data';
import { Big, ChoiceGame, TracePad, useDragDrop, type ChoiceRound } from '../kit';
import type { GameApi, GameProps } from '../types';

const letterTile = (t: string) => ({ id: t, view: <span className="kgs-letter">{t}</span>, label: t });
const picTile = (p: { e: string; w?: string; en?: string }) => ({ id: p.e, view: <Big>{p.e}</Big>, label: p.w ?? p.en ?? '' });

// ---------------- 1 · Alphabet Adventure ----------------
export function AlphabetAdventure({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    if (level === 1) {
      const pool = LETTERS.slice(0, 12);
      sample(pool, 2).forEach((L) =>
        R.push({ prompt: <p className="kgs-q">Find the letter you hear</p>, speak: `Find the letter ${L}`, options: withDistractors(L, pool, 3).map(letterTile), answer: L, big: true, textOptions: true }),
      );
      sample(FIRST_LETTERS.slice(0, 10), 2).forEach((L) =>
        R.push({
          prompt: <p className="kgs-q"><span className="kgs-letter is-big">{L}</span> is for…</p>,
          speak: `${L} is for… which picture?`,
          options: withDistractors(L, FIRST_LETTERS.slice(0, 12), 3).map((k) => picTile(LETTER_PICS[k])),
          answer: LETTER_PICS[L].e,
          big: true,
        }),
      );
      const T = pick(['L', 'T', 'O', 'C', 'I', 'V']);
      R.push({ prompt: <p className="kgs-q">Trace the letter {T}</p>, speak: `Trace the letter ${T} with your finger`, custom: (done, a) => <TracePad text={T} onDone={done} api={a} /> });
    } else if (level === 2) {
      sample(LETTERS, 2).forEach((L) =>
        R.push({ prompt: <p className="kgs-q">Find the small letter for <span className="kgs-letter is-big">{L}</span></p>, speak: `Find the small letter for big ${L}`, options: withDistractors(L.toLowerCase(), LETTERS.map((x) => x.toLowerCase()), 4).map(letterTile), answer: L.toLowerCase(), textOptions: true }),
      );
      sample(FIRST_LETTERS, 2).forEach((L) =>
        R.push({ prompt: <p className="kgs-q">Which letter makes this sound?</p>, speak: `${LETTER_PICS[L].w}. ${LETTER_PICS[L].w} starts with which letter?`, options: withDistractors(L, FIRST_LETTERS, 4).map(letterTile), answer: L, textOptions: true }),
      );
      const P = pick(FIRST_LETTERS);
      R.push({ prompt: <p className="kgs-q"><Big>{LETTER_PICS[P].e}</Big> starts with…</p>, speak: `${LETTER_PICS[P].w} starts with…`, options: withDistractors(P, FIRST_LETTERS, 4).map(letterTile), answer: P, textOptions: true });
      const T = pick(['a', 'b', 'c', 'd', 'e', 'm', 'n', 's']);
      R.push({ prompt: <p className="kgs-q">Trace the small letter {T}</p>, speak: `Trace the small letter ${T}`, custom: (done, a) => <TracePad text={T} onDone={done} api={a} /> });
    } else {
      sample(FIRST_LETTERS, 2).forEach((L) =>
        R.push({ prompt: <p className="kgs-q">Listen: which letter does it start with?</p>, speak: `${LETTER_PICS[L].w}`, options: withDistractors(L.toLowerCase(), FIRST_LETTERS.map((x) => x.toLowerCase()), 4).map(letterTile), answer: L.toLowerCase(), textOptions: true }),
      );
      const tricky = pick([['b', 'd', 'p', 'q'], ['m', 'n', 'w', 'u'], ['i', 'l', 'j', 't']]);
      const t = pick(tricky);
      R.push({ prompt: <p className="kgs-q">Find the small letter <span className="kgs-letter is-big">{t.toUpperCase()}</span> — careful, they look alike!</p>, speak: `Find small ${t}`, options: shuffle(tricky).map(letterTile), answer: t, textOptions: true });
      for (let k = 0; k < 2; k++) {
        const s = Math.floor(Math.random() * 22);
        const run = LETTERS.slice(s, s + 4);
        const gap = 1 + Math.floor(Math.random() * 3);
        R.push({
          prompt: <p className="kgs-q kgs-seq">{run.map((x, j) => <span key={j} className={`kgs-letter ${j === gap ? 'is-gap' : ''}`}>{j === gap ? '?' : x}</span>)}</p>,
          speak: 'Which letter is missing?',
          options: withDistractors(run[gap], LETTERS, 4).map(letterTile),
          answer: run[gap],
          textOptions: true,
        });
      }
      const P = pick(FIRST_LETTERS);
      R.push({ prompt: <p className="kgs-q"><Big>{LETTER_PICS[P].e}</Big> What is the first letter?</p>, speak: 'What is the first letter of this picture?', options: withDistractors(P.toLowerCase(), FIRST_LETTERS.map((x) => x.toLowerCase()), 5).map(letterTile), answer: P.toLowerCase(), textOptions: true });
      const W = pick(['cat', 'sun', 'dog', 'bus', 'pen', 'hat']);
      R.push({ prompt: <p className="kgs-q">Trace the word “{W}”</p>, speak: `Trace the word ${W}`, custom: (done, a) => <TracePad text={W} onDone={done} api={a} /> });
      const L = pick(LETTERS);
      R.push({ prompt: <p className="kgs-q">Find the big letter for <span className="kgs-letter is-big">{L.toLowerCase()}</span></p>, speak: `Find big ${L}`, options: withDistractors(L, LETTERS, 5).map(letterTile), answer: L, textOptions: true });
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}

// ---------------- 2 · Word Builder ----------------
export function BuildWord({ word, e, guide, extra, done, api, pool, rtl = false, sayLetter, hint }: {
  word: string; e: string; guide: boolean; extra: number; done: (ok: boolean) => void; api: GameApi;
  /** Letters to draw decoys from (Arabic games pass the Arabic alphabet). */
  pool?: string[]; rtl?: boolean; sayLetter?: (c: string) => void; hint?: string;
}) {
  const chars = Array.from(word);
  const [tiles] = useState(() => {
    const abc = (pool ?? 'abcdefghijklmnoprstuw'.split('')).filter((c) => !chars.includes(c));
    return shuffle([...chars, ...sample(abc, extra)]).map((c, i) => ({ id: `t${i}`, c }));
  });
  const [slots, setSlots] = useState<Array<string | null>>(() => chars.map(() => null)); // tile ids
  const [wrongOnce, setWrongOnce] = useState(false);
  const used = new Set(slots.filter(Boolean) as string[]);
  const letterOf = (id: string) => tiles.find((t) => t.id === id)!.c;

  function place(tileId: string, slot: number) {
    if (used.has(tileId)) return;
    const next = [...slots];
    next[slot] = tileId;
    setSlots(next);
    if (sayLetter) sayLetter(letterOf(tileId));
    else api.say(letterOf(tileId));
    if (next.every(Boolean)) {
      const spelled = next.map((id) => letterOf(id!)).join('');
      if (spelled === word) {
        api.say(word, rtl ? 'ar' : 'en');
        done(!wrongOnce);
      } else {
        setWrongOnce(true);
        api.wrong();
        window.setTimeout(() => setSlots(next.map((id, k) => (id && letterOf(id) === chars[k] ? id : null))), 600);
      }
    }
  }
  function tapTile(tileId: string) {
    const k = slots.findIndex((s) => s === null);
    if (k >= 0) place(tileId, k);
  }
  const dd = useDragDrop<string>((tileId, target) => {
    const k = Number(target.replace('slot-', ''));
    if (!Number.isNaN(k) && !slots[k]) place(tileId, k);
  }, tapTile);

  return (
    <div className="kgs-build">
      <Big size="xl">{e}</Big>
      {rtl && slots.every(Boolean) && <p className="kgs-word kgs-ar-word" dir="rtl">{word}</p>}
      <div className="kgs-slots" role="group" aria-label="Word" dir={rtl ? 'rtl' : undefined}>
        {slots.map((id, k) => (
          <button
            key={k}
            type="button"
            data-drop={`slot-${k}`}
            className={`kgs-slot ${rtl ? 'is-ar' : ''} ${id ? 'is-full' : ''} ${dd.over === `slot-${k}` ? 'is-over' : ''}`}
            onClick={() => id && setSlots(slots.map((x, j) => (j === k ? null : x)))}
            aria-label={id ? `${letterOf(id)}, tap to take it out` : `empty box ${k + 1}`}
          >
            {id ? letterOf(id) : guide ? <span className="kgs-guide">{chars[k]}</span> : ''}
          </button>
        ))}
      </div>
      <div className="kgs-tiles">
        {tiles.map((t) => (
          <button
            key={t.id}
            type="button"
            disabled={used.has(t.id)}
            className={`kgs-letter-tile ${rtl ? 'is-ar' : ''} ${dd.held === t.id ? 'is-held' : ''}`}
            onPointerDown={(ev) => dd.start(t.id, <span className="kgs-letter-tile">{t.c}</span>, ev)}
            onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tapTile(t.id); } }}
            aria-label={`letter ${t.c}`}
          >
            {t.c}
          </button>
        ))}
      </div>
      <p className="kgs-hint-soft" dir={rtl ? 'rtl' : undefined}>{hint ?? 'Tap the letters in order — or drag them into the boxes. Tap a box to take a letter out.'}</p>
      {dd.ghostEl}
    </div>
  );
}

export function WordBuilder({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const short = WORDS.filter((w) => w.w.length === 3);
    const four = WORDS.filter((w) => w.w.length === 4);
    const long = WORDS.filter((w) => w.w.length >= 4);
    const R: ChoiceRound[] = [];
    const missing = (wd: { w: string; e: string }, at: number, n: number): ChoiceRound => ({
      prompt: (
        <div className="kgs-q">
          <Big>{wd.e}</Big>
          <p className="kgs-word">{wd.w.split('').map((c, k) => <span key={k} className={k === at ? 'kgs-gap' : ''}>{k === at ? '_' : c}</span>)}</p>
        </div>
      ),
      speak: `${wd.w}. Which letter is missing?`,
      options: withDistractors(wd.w[at], 'abcdefghilmnoprstu'.split(''), n).map(letterTile),
      answer: wd.w[at],
      textOptions: true,
    });
    const build = (wd: { w: string; e: string }, guide: boolean, extra: number): ChoiceRound => ({
      prompt: <p className="kgs-q">Build the word</p>,
      speak: `Build the word ${wd.w}`,
      custom: (done, a) => <BuildWord word={wd.w} e={wd.e} guide={guide} extra={extra} done={done} api={a} />,
    });
    if (level === 1) {
      sample(short, 3).forEach((w) => R.push(build(w, true, 0)));
      sample(short, 2).forEach((w) => R.push(missing(w, 0, 3)));
    } else if (level === 2) {
      sample(short, 3).forEach((w) => R.push(build(w, false, 0)));
      sample(short, 2).forEach((w) => R.push(missing(w, 1, 4)));
      const w = pick(short);
      R.push({ prompt: <p className="kgs-q kgs-read">{w.w}</p>, speak: 'Read the word. Which picture is it?', options: withDistractors(w, short, 3, (a, b) => a.w === b.w).map((x) => ({ id: x.w, view: <Big>{x.e}</Big>, label: x.w })), answer: w.w });
    } else {
      sample(four, 2).forEach((w) => R.push(build(w, false, 2)));
      R.push(build(pick(long.filter((w) => w.w.length === 5)), false, 2));
      sample(long, 2).forEach((w) => R.push(missing(w, 1 + Math.floor(Math.random() * (w.w.length - 2)), 4)));
      sample(long, 2).forEach((w) => R.push({ prompt: <p className="kgs-q kgs-read">{w.w}</p>, speak: 'Read the word by yourself. Which picture is it?', options: withDistractors(w, long, 4, (a, b) => a.w === b.w).map((x) => ({ id: x.w, view: <Big>{x.e}</Big>, label: x.w })), answer: w.w }));
      const w = pick(four);
      const wrong1 = w.w[1] + w.w[0] + w.w.slice(2);
      const wrong2 = w.w.slice(0, -2) + w.w.slice(-1) + w.w.slice(-2, -1);
      R.push({ prompt: <div className="kgs-q"><Big>{w.e}</Big><p>Which spelling is right?</p></div>, speak: `Which spelling of ${w.w} is right?`, options: shuffle([...new Set([w.w, wrong1, wrong2])]).map((s) => ({ id: s, view: <span className="kgs-word">{s}</span>, label: s })), answer: w.w, textOptions: true });
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}

// ---------------- 3 · Listen and Choose ----------------
export function ListenAndChoose({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    const colourTile = (c: (typeof COLORS)[number]) => ({ id: c.id, view: <span className="kgs-swatch" style={{ background: c.hex }} />, label: c.en });
    if (level === 1) {
      const pool: Pic[] = [...ANIMALS.slice(0, 8), ...FRUITS.slice(0, 6)];
      sample(pool, 4).forEach((p) => R.push({ prompt: <p className="kgs-q">Listen and tap 👂</p>, speak: `Find the ${p.en}`, options: withDistractors(p, pool, 3, (a, b) => a.e === b.e).map(picTile), answer: p.e, big: true }));
      const c = pick(COLORS.slice(0, 4));
      R.push({ prompt: <p className="kgs-q">Listen: which colour?</p>, speak: `Find ${c.en}`, options: withDistractors(c, COLORS.slice(0, 4), 3, (a, b) => a.id === b.id).map(colourTile), answer: c.id, big: true });
    } else if (level === 2) {
      const pool: Pic[] = [...ANIMALS, ...FRUITS, ...VEGGIES, ...OBJECTS];
      sample(pool, 4).forEach((p) => R.push({ prompt: <p className="kgs-q">Listen and tap 👂</p>, speak: `Find the ${p.en}`, options: withDistractors(p, pool, 4, (a, b) => a.e === b.e).map(picTile) as ReturnType<typeof picTile>[], answer: p.e }));
      sample(COLORS, 2).forEach((c) => R.push({ prompt: <p className="kgs-q">Listen: which colour?</p>, speak: `Find ${c.en}`, options: withDistractors(c, COLORS, 4, (a, b) => a.id === b.id).map(colourTile), answer: c.id }));
    } else {
      const Qs: Array<{ say: string; ans: Pic; pool: Pic[] }> = [
        { say: 'Find the animal that can fly.', ans: { e: '🦆', en: 'duck', ar: '', cat: 'animal' }, pool: ANIMALS },
        { say: 'Find the yellow fruit.', ans: FRUITS[1], pool: FRUITS },
        { say: 'Find something you wear on your feet.', ans: OBJECTS.find((o) => o.en === 'shoe')!, pool: OBJECTS },
        { say: 'Find the animal that lives in water.', ans: ANIMALS.find((a) => a.en === 'fish')!, pool: ANIMALS },
        { say: 'Find something that shines at night.', ans: OBJECTS.find((o) => o.en === 'moon')!, pool: OBJECTS },
        { say: 'Find the vegetable that is orange.', ans: VEGGIES[0], pool: VEGGIES },
        { say: 'Find the biggest animal.', ans: ANIMALS.find((a) => a.en === 'elephant')!, pool: ANIMALS.filter((a) => ['cat', 'bee', 'frog', 'duck', 'rabbit', 'hen'].includes(a.en) || a.en === 'elephant') },
        { say: 'Find something you can read.', ans: OBJECTS.find((o) => o.en === 'book')!, pool: OBJECTS },
        { say: 'Find something that flies in the sky.', ans: OBJECTS.find((o) => o.en === 'plane')!, pool: OBJECTS.filter((o) => o.en !== 'balloon') },
        { say: 'Find the drink that comes from a cow.', ans: OBJECTS.find((o) => o.en === 'milk')!, pool: OBJECTS.filter((o) => o.cat !== 'nature') },
      ];
      sample(Qs, 6).forEach((q) => R.push({ prompt: <p className="kgs-q">Listen carefully 👂</p>, speak: q.say, options: withDistractors(q.ans, q.pool, 6, (a, b) => a.e === b.e).map(picTile), answer: q.ans.e }));
      const c1 = pick(COLORS);
      const c2 = pick(COLORS.filter((c) => c.id !== c1.id));
      R.push({ prompt: <p className="kgs-q">Listen: which colour?</p>, speak: `Find ${c1.en}`, options: withDistractors(c1, COLORS, 6, (a, b) => a.id === b.id).map(colourTile), answer: c1.id });
      R.push({ prompt: <p className="kgs-q">Listen: which colour?</p>, speak: `Find ${c2.en}`, options: withDistractors(c2, COLORS, 6, (a, b) => a.id === b.id).map(colourTile), answer: c2.id });
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}
