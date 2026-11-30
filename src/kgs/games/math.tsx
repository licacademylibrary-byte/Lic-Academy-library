// Mathematics: 4 Counting Mission · 5 Number Adventure · 6 Shape and Color Sorter
import { useState } from 'react';
import { COLORS, NUMBER_WORDS, pick, rand, sample, shuffle, withDistractors } from '../data';
import { Big, ChoiceGame, Many, SHAPE_NAMES, Shape, useDragDrop, type ChoiceRound, type ShapeKind } from '../kit';
import type { GameApi, GameProps } from '../types';

const numTile = (n: number | string) => ({ id: String(n), view: <span className="kgs-num">{n}</span>, label: String(n) });
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, k) => a + k);

/** Up to 20 objects laid out in rows of five (tens frames), so big numbers are countable. */
function Frames({ e, n }: { e: string; n: number }) {
  const rows = Math.ceil(n / 5);
  return (
    <span className="kgs-frames" aria-label={`${n}`}>
      {Array.from({ length: rows }, (_, r) => (
        <span key={r} className="kgs-frame-row" aria-hidden="true">
          {Array.from({ length: 5 }, (_, c) => (
            <span key={c} className="kgs-frame-cell">{r * 5 + c < n ? e : ''}</span>
          ))}
        </span>
      ))}
    </span>
  );
}

// ---------------- Feed the animal ----------------
const MEALS = [
  { animal: '🐰', name: 'rabbit', food: '🥕', foods: 'carrots' },
  { animal: '🐵', name: 'monkey', food: '🍌', foods: 'bananas' },
  { animal: '🐿️', name: 'squirrel', food: '🌰', foods: 'nuts' },
  { animal: '🐦', name: 'bird', food: '🌾', foods: 'seeds' },
  { animal: '🐻', name: 'bear', food: '🍯', foods: 'honey pots' },
  { animal: '🐔', name: 'hen', food: '🌽', foods: 'corn' },
];
function Feed({ want, meal, done, api }: { want: number; meal: (typeof MEALS)[number]; done: (ok: boolean) => void; api: GameApi }) {
  const [total] = useState(() => want + 2 + rand(3));
  const [inBowl, setInBowl] = useState<number[]>([]);
  const [wrongOnce, setWrongOnce] = useState(false);
  const put = (k: number) => {
    if (inBowl.includes(k)) return;
    const n = [...inBowl, k];
    setInBowl(n);
    api.say(String(n.length));
  };
  const dd = useDragDrop<string>((item, target) => target === 'bowl' && put(Number(item)), (item) => put(Number(item)));
  function check() {
    if (inBowl.length === want) {
      api.say(`Yum! ${want} ${meal.foods}. Thank you!`);
      done(!wrongOnce);
    } else {
      setWrongOnce(true);
      api.wrong();
      api.say(inBowl.length < want ? `I want ${want}. That is not enough!` : `Too many! I want ${want}.`);
    }
  }
  return (
    <div className="kgs-feed">
      <div className="kgs-feed-animal">
        <Big size="xl">{meal.animal}</Big>
        <span className="kgs-bubble">I want <b>{want}</b> {meal.food}</span>
      </div>
      <button type="button" data-drop="bowl" className={`kgs-bowl ${dd.over === 'bowl' ? 'is-over' : ''}`} aria-label={`Bowl with ${inBowl.length} ${meal.foods}`} onClick={() => inBowl.length && setInBowl(inBowl.slice(0, -1))}>
        <span className="kgs-bowl-items">{inBowl.map((k) => <span key={k}>{meal.food}</span>)}</span>
        <span className="kgs-bowl-count">{inBowl.length}</span>
      </button>
      <div className="kgs-pile">
        {range(0, total - 1).map((k) =>
          inBowl.includes(k) ? null : (
            <button key={k} type="button" className="kgs-food" onPointerDown={(ev) => dd.start(String(k), <span className="kgs-food">{meal.food}</span>, ev)}
              onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); put(k); } }} aria-label={`a ${meal.food}`}>
              {meal.food}
            </button>
          ),
        )}
      </div>
      <p className="kgs-hint-soft">Tap or drag food into the bowl. Tap the bowl to take one out.</p>
      <button type="button" className="kgs-big-btn" onClick={check}>✅ Feed {meal.name === 'bird' ? 'the bird' : `the ${meal.name}`}</button>
      {dd.ghostEl}
    </div>
  );
}

// ---------------- 4 · Counting Mission ----------------
export function CountingMission({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    const things = ['🍎', '🐟', '⭐', '🎈', '🐞', '🚗', '🌸', '🧁', '🐥', '⚽'];
    const max = level === 1 ? 5 : level === 2 ? 10 : 20;
    const countRound = (n: number): ChoiceRound => {
      const e = pick(things);
      return {
        prompt: <div className="kgs-q">{level === 3 ? <Frames e={e} n={n} /> : <Many e={e} n={n} size={level === 1 ? 'lg' : 'md'} />}<p>How many?</p></div>,
        speak: 'How many can you count?',
        options: withDistractors(n, range(1, max), level === 1 ? 3 : 4).map(numTile),
        answer: String(n),
        big: level === 1,
        textOptions: true,
      };
    };
    const feed = (n: number): ChoiceRound => {
      const meal = pick(MEALS);
      return { speak: `Give the ${meal.name} ${NUMBER_WORDS[n] ?? n} ${meal.foods}`, custom: (done, a) => <Feed want={n} meal={meal} done={done} api={a} /> };
    };
    const missing = (seq: number[], gap: number, pool: number[]): ChoiceRound => ({
      prompt: <p className="kgs-q kgs-seq">{seq.map((x, j) => <span key={j} className={`kgs-num ${j === gap ? 'is-gap' : ''}`}>{j === gap ? '?' : x}</span>)}</p>,
      speak: 'Which number is missing?',
      options: withDistractors(seq[gap], pool, 4).map(numTile),
      answer: String(seq[gap]),
      textOptions: true,
    });
    if (level === 1) {
      sample(range(1, 5), 3).forEach((n) => R.push(countRound(n)));
      R.push(feed(1 + rand(3)));
      R.push(feed(2 + rand(3)));
    } else if (level === 2) {
      sample(range(3, 10), 3).forEach((n) => R.push(countRound(n)));
      R.push(feed(4 + rand(4)));
      const s = 1 + rand(6);
      R.push(missing(range(s, s + 4), 1 + rand(3), range(1, 12)));
      const s2 = 1 + rand(6);
      R.push(missing(range(s2, s2 + 4), 1 + rand(3), range(1, 12)));
    } else {
      sample(range(11, 20), 2).forEach((n) => R.push(countRound(n)));
      R.push(countRound(6 + rand(5)));
      R.push(feed(6 + rand(5)));
      const by = pick([2, 5, 10]);
      const start = by === 10 ? 10 : by;
      const seq = Array.from({ length: 5 }, (_, k) => start + k * by);
      R.push({ ...missing(seq, 2 + rand(2), range(1, 50).filter((x) => x % by === 0 || x % 3 === 0)), speak: `Count by ${by}s. Which number is missing?` });
      const s = 10 + rand(8);
      R.push(missing(range(s, s + 4), rand(4), range(8, 22)));
      const s2 = 20 - rand(6);
      R.push({ ...missing([s2, s2 - 1, s2 - 2, s2 - 3, s2 - 4], 1 + rand(3), range(10, 21)), speak: 'Count backwards. Which number is missing?' });
      R.push(feed(10 + rand(3)));
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}

// ---------------- 5 · Number Adventure ----------------
export function NumberAdventure({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    const hear = (n: number, max: number, k: number): ChoiceRound => ({ prompt: <p className="kgs-q">Find the number you hear 👂</p>, speak: `Find number ${n}`, options: withDistractors(n, range(1, max), k).map(numTile), answer: String(n), big: level === 1, textOptions: true });
    if (level === 1) {
      sample(range(1, 5), 3).forEach((n) => R.push(hear(n, 5, 3)));
      for (let k = 0; k < 2; k++) {
        const a = 1 + rand(4);
        let b = 1 + rand(5);
        if (b === a) b = a + 1;
        const e = pick(['🍓', '🐟', '🌟', '🐣']);
        R.push({
          prompt: <p className="kgs-q">Which group has MORE?</p>,
          speak: 'Which group has more?',
          options: shuffle([a, b]).map((n) => ({ id: String(n), view: <Many e={e} n={n} />, label: `${n}` })),
          answer: String(Math.max(a, b)),
          big: true,
        });
      }
    } else if (level === 2) {
      sample(range(1, 10), 2).forEach((n) => R.push(hear(n, 10, 4)));
      for (let k = 0; k < 2; k++) {
        const s = 1 + rand(6);
        R.push({ prompt: <p className="kgs-q kgs-seq">{[s, s + 1, s + 2].map((x) => <span key={x} className="kgs-num">{x}</span>)}<span className="kgs-num is-gap">?</span></p>, speak: 'What comes next?', options: withDistractors(s + 3, range(1, 12), 4).map(numTile), answer: String(s + 3), textOptions: true });
      }
      const a = 1 + rand(9);
      let b = 1 + rand(9);
      if (b === a) b = (a % 9) + 1;
      R.push({ prompt: <p className="kgs-q">Which number is BIGGER?</p>, speak: 'Which number is bigger?', options: [a, b].map(numTile), answer: String(Math.max(a, b)), big: true, textOptions: true });
      const c = 2 + rand(8);
      let d = 1 + rand(9);
      if (d === c) d = c - 1;
      R.push({ prompt: <p className="kgs-q">Which number is SMALLER?</p>, speak: 'Which number is smaller?', options: [c, d].map(numTile), answer: String(Math.min(c, d)), big: true, textOptions: true });
    } else {
      for (let k = 0; k < 2; k++) {
        const a = 1 + rand(5);
        const b = 1 + rand(4);
        const e = pick(['🍎', '🐤', '🎈', '🍪']);
        R.push({ prompt: <div className="kgs-q kgs-sum"><Many e={e} n={a} /> <b>+</b> <Many e={e} n={b} /><p className="kgs-word">{a} + {b} = ?</p></div>, speak: `${a} plus ${b} equals?`, options: withDistractors(a + b, range(1, 10), 4).map(numTile), answer: String(a + b), textOptions: true });
      }
      for (let k = 0; k < 2; k++) {
        const a = 4 + rand(6);
        const b = 1 + rand(a - 1);
        R.push({ prompt: <div className="kgs-q"><span className="kgs-many kgs-emoji-md">{Array.from({ length: a }, (_, j) => <span key={j} className={j >= a - b ? 'kgs-crossed' : ''}>🧁</span>)}</span><p className="kgs-word">{a} − {b} = ?</p></div>, speak: `${a} take away ${b} equals?`, options: withDistractors(a - b, range(0, 10), 4).map(numTile), answer: String(a - b), textOptions: true });
      }
      const x = 1 + rand(19);
      let y = 1 + rand(19);
      if (rand(4) === 0) y = x;
      const sign = x > y ? '>' : x < y ? '<' : '=';
      R.push({ prompt: <p className="kgs-q kgs-seq"><span className="kgs-num">{x}</span><span className="kgs-num is-gap">?</span><span className="kgs-num">{y}</span></p>, speak: `${x}, and ${y}. Greater than, less than, or equal?`, options: ['>', '<', '='].map((s) => ({ id: s, view: <span className="kgs-num">{s}</span>, label: s === '>' ? 'greater than' : s === '<' ? 'less than' : 'equal' })), answer: sign, textOptions: true });
      const n = 5 + rand(14);
      const before = rand(2) === 0;
      R.push({ prompt: <p className="kgs-q">What comes {before ? 'just BEFORE' : 'just AFTER'} <span className="kgs-num">{n}</span>?</p>, speak: `What number comes just ${before ? 'before' : 'after'} ${n}?`, options: withDistractors(before ? n - 1 : n + 1, range(1, 20), 4).map(numTile), answer: String(before ? n - 1 : n + 1), textOptions: true });
      sample(range(11, 20), 2).forEach((m) => R.push(hear(m, 20, 4)));
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}

// ---------------- 6 · Shape and Color Sorter ----------------
interface Item { id: string; kind: ShapeKind; color: string }
interface Bin { id: string; label: React.ReactNode; name: string; test: (i: Item) => boolean }

function Sort({ items, bins, done, api }: { items: Item[]; bins: Bin[]; done: (ok: boolean) => void; api: GameApi }) {
  const [left, setLeft] = useState(items);
  const [placed, setPlaced] = useState<Record<string, Item[]>>({});
  const [mistakes, setMistakes] = useState(0);
  function drop(itemId: string, binId: string) {
    const it = left.find((x) => x.id === itemId);
    const bin = bins.find((b) => b.id === binId);
    if (!it || !bin) return;
    if (bin.test(it)) {
      const rest = left.filter((x) => x.id !== itemId);
      setLeft(rest);
      setPlaced((p) => ({ ...p, [binId]: [...(p[binId] ?? []), it] }));
      api.say(bin.name);
      if (!rest.length) done(mistakes === 0);
    } else {
      setMistakes((m) => m + 1);
      api.wrong();
    }
  }
  const dd = useDragDrop<string>(drop);
  return (
    <div className="kgs-sort">
      <div className="kgs-sort-tray" aria-label="Things to sort">
        {left.map((it) => (
          <button key={it.id} type="button" className={`kgs-sort-item ${dd.held === it.id ? 'is-held' : ''}`}
            onPointerDown={(ev) => dd.start(it.id, <Shape kind={it.kind} fill={it.color} size={64} />, ev)}
            onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); dd.setHeld(dd.held === it.id ? null : it.id); } }}
            aria-pressed={dd.held === it.id}
            aria-label={`${COLORS.find((c) => c.hex === it.color)?.en ?? ''} ${SHAPE_NAMES[it.kind].en}`}>
            <Shape kind={it.kind} fill={it.color} size={64} />
          </button>
        ))}
      </div>
      <p className="kgs-hint-soft">{dd.held ? 'Now tap the right box!' : 'Drag each shape into its box — or tap a shape, then tap a box.'}</p>
      <div className={`kgs-bins n-${bins.length}`}>
        {bins.map((b) => (
          <button key={b.id} type="button" data-drop={b.id} onClick={() => dd.tapTarget(b.id)} className={`kgs-bin ${dd.over === b.id ? 'is-over' : ''} ${dd.held ? 'is-armed' : ''}`} aria-label={`Box: ${b.name}`}>
            <span className="kgs-bin-label">{b.label}</span>
            <span className="kgs-bin-items">{(placed[b.id] ?? []).map((it) => <Shape key={it.id} kind={it.kind} fill={it.color} size={28} />)}</span>
          </button>
        ))}
      </div>
      {dd.ghostEl}
    </div>
  );
}

export function ShapeColorSorter({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    const hex = (id: string) => COLORS.find((c) => c.id === id)!.hex;
    const shapeTile = (k: ShapeKind, fill = '#60a5fa') => ({ id: k, view: <Shape kind={k} fill={fill} size={72} />, label: SHAPE_NAMES[k].en });
    if (level === 1) {
      const [c1, c2] = sample(['red', 'blue', 'yellow', 'green'], 2);
      const kinds: ShapeKind[] = ['circle', 'square', 'triangle'];
      const items = shuffle([...range(0, 2).map((k) => ({ id: `a${k}`, kind: kinds[k], color: hex(c1) })), ...range(0, 2).map((k) => ({ id: `b${k}`, kind: kinds[(k + 1) % 3], color: hex(c2) }))]);
      R.push({ prompt: <p className="kgs-q">Sort by colour</p>, speak: `Put the ${c1} shapes and the ${c2} shapes in their boxes`, custom: (done, a) => <Sort items={items} bins={[c1, c2].map((c) => ({ id: c, name: c, label: <span className="kgs-swatch" style={{ background: hex(c) }} />, test: (i: Item) => i.color === hex(c) }))} done={done} api={a} /> });
      sample(kinds, 3).forEach((k) => R.push({ prompt: <p className="kgs-q">Find the {SHAPE_NAMES[k].en}</p>, speak: `Find the ${SHAPE_NAMES[k].en}`, options: shuffle(kinds).map((x) => shapeTile(x)), answer: k, big: true }));
      const c = pick(COLORS.slice(0, 4));
      R.push({ prompt: <p className="kgs-q">Which shape is {c.en}?</p>, speak: `Which shape is ${c.en}?`, options: shuffle(shuffle(COLORS.slice(0, 4).filter((x) => x.id !== c.id)).slice(0, 2).concat(c).map((x, j) => ({ id: x.id, view: <Shape kind={kinds[j]} fill={x.hex} size={72} />, label: x.en }))), answer: c.id, big: true });
    } else if (level === 2) {
      const kinds: ShapeKind[] = ['circle', 'square', 'triangle'];
      const items = shuffle(range(0, 8).map((k) => ({ id: `s${k}`, kind: kinds[k % 3], color: hex(pick(['red', 'blue', 'yellow', 'green', 'purple'])) })));
      R.push({ prompt: <p className="kgs-q">Sort by shape</p>, speak: 'Put every shape in the box with the same shape', custom: (done, a) => <Sort items={items} bins={kinds.map((k) => ({ id: k, name: SHAPE_NAMES[k].en, label: <Shape kind={k} fill="#e2e8f0" size={44} />, test: (i: Item) => i.kind === k }))} done={done} api={a} /> });
      const set: ShapeKind[] = ['circle', 'square', 'triangle', 'rectangle', 'star', 'heart'];
      sample(set, 3).forEach((k) => R.push({ prompt: <p className="kgs-q">Find the {SHAPE_NAMES[k].en}</p>, speak: `Find the ${SHAPE_NAMES[k].en}`, options: withDistractors(k, set, 4).map((x) => shapeTile(x, hex(pick(['orange', 'pink', 'green', 'blue'])))), answer: k }));
      const [c1, c2, c3] = sample(['red', 'blue', 'yellow', 'green', 'orange'], 3);
      const items2 = shuffle(range(0, 5).map((k) => ({ id: `c${k}`, kind: pick(set), color: hex([c1, c2, c3][k % 3]) })));
      R.push({ prompt: <p className="kgs-q">Sort by colour</p>, speak: 'Now sort them by colour', custom: (done, a) => <Sort items={items2} bins={[c1, c2, c3].map((c) => ({ id: c, name: c, label: <span className="kgs-swatch" style={{ background: hex(c) }} />, test: (i: Item) => i.color === hex(c) }))} done={done} api={a} /> });
    } else {
      // Sort by shape AND colour, with an "everything else" box.
      const targets: Array<[ShapeKind, string]> = [['triangle', 'red'], ['circle', 'blue'], ['square', 'yellow']];
      const items = shuffle([
        ...targets.flatMap(([k, c], j) => [{ id: `t${j}a`, kind: k, color: hex(c) }, { id: `t${j}b`, kind: k, color: hex(c) }]),
        { id: 'x1', kind: 'triangle' as ShapeKind, color: hex('blue') },
        { id: 'x2', kind: 'circle' as ShapeKind, color: hex('red') },
        { id: 'x3', kind: 'square' as ShapeKind, color: hex('green') },
      ]);
      const isTarget = (i: Item) => targets.some(([k, c]) => i.kind === k && i.color === hex(c));
      R.push({
        prompt: <p className="kgs-q">Shape AND colour must match!</p>,
        speak: 'Sort carefully. The shape and the colour must both match. Everything else goes in the last box.',
        custom: (done, a) => (
          <Sort items={items} done={done} api={a} bins={[
            ...targets.map(([k, c]) => ({ id: `${c}-${k}`, name: `${c} ${k}s`, label: <Shape kind={k} fill={hex(c)} size={44} />, test: (i: Item) => i.kind === k && i.color === hex(c) })),
            { id: 'other', name: 'everything else', label: <span className="kgs-bin-other">✳️ Others</span>, test: (i: Item) => !isTarget(i) },
          ]} />
        ),
      });
      const adv: ShapeKind[] = ['hexagon', 'pentagon', 'oval', 'diamond', 'star', 'rectangle'];
      sample(adv, 3).forEach((k) => R.push({ prompt: <p className="kgs-q">Find the {SHAPE_NAMES[k].en}</p>, speak: `Find the ${SHAPE_NAMES[k].en}`, options: withDistractors(k, adv, 4).map((x) => shapeTile(x, hex(pick(['purple', 'green', 'orange', 'pink'])))), answer: k }));
      const sided: ShapeKind[] = ['triangle', 'square', 'pentagon', 'hexagon'];
      sample(sided, 2).forEach((k) => R.push({ prompt: <div className="kgs-q"><Shape kind={k} fill={hex('blue')} size={110} /><p>How many sides?</p></div>, speak: 'How many sides does this shape have?', options: withDistractors(SHAPE_NAMES[k].sides!, [3, 4, 5, 6, 8], 4).map(numTile), answer: String(SHAPE_NAMES[k].sides), textOptions: true }));
      R.push({ prompt: <div className="kgs-q"><p className="kgs-seq">{(['circle', 'triangle', 'circle', 'triangle', 'circle'] as ShapeKind[]).map((k, j) => <Shape key={j} kind={k} fill={hex(j % 2 ? 'red' : 'blue')} size={46} />)}<span className="kgs-num is-gap">?</span></p><p>What comes next?</p></div>, speak: 'Look at the pattern. What comes next?', options: [shapeTile('triangle', hex('red')), shapeTile('circle', hex('blue')), shapeTile('square', hex('red'))], answer: 'triangle' });
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}
