// Science and Discovery: 11 Little Scientists (floating & sinking, plant growth, day & night, weather,
// mixing colours, five senses), each a small hands-on experiment adapted to KG1, KG2 and KG3.
import { useEffect, useState } from 'react';
import { sfx } from '../audio';
import { pick, sample, shuffle } from '../data';
import { ChoiceGame, useDragDrop, type ChoiceRound } from '../kit';
import type { GameApi } from '../types';
import type { GameProps } from '../types';

// ---------- Floating and sinking ----------
export const FLOATERS = [
  { e: '🦆', n: 'rubber duck', f: true }, { e: '🍎', n: 'apple', f: true }, { e: '🪵', n: 'piece of wood', f: true }, { e: '🍃', n: 'leaf', f: true }, { e: '🏐', n: 'ball', f: true },
  { e: '🪨', n: 'stone', f: false }, { e: '🔑', n: 'key', f: false }, { e: '🪙', n: 'coin', f: false }, { e: '⚓', n: 'anchor', f: false }, { e: '🔩', n: 'bolt', f: false },
];
function FloatTest({ items, done, api, why }: { items: typeof FLOATERS; done: (ok: boolean) => void; api: GameApi; why: boolean }) {
  const [i, setI] = useState(0);
  const [drop, setDrop] = useState<null | boolean>(null); // the guess, while the object falls
  const [miss, setMiss] = useState(0);
  const [asking, setAsking] = useState(false);
  const it = items[i];
  function guess(f: boolean) {
    if (drop !== null) return;
    setDrop(f);
    sfx.pop();
    window.setTimeout(() => {
      if (f !== it.f) { setMiss((m) => m + 1); api.wrong(); api.say(`Look! The ${it.n} ${it.f ? 'floats' : 'sinks'}.`); }
      else api.say(`Yes! The ${it.n} ${it.f ? 'floats' : 'sinks'}.`);
      window.setTimeout(() => {
        setDrop(null);
        if (i + 1 < items.length) setI(i + 1);
        else if (why) setAsking(true);
        else done(miss === 0 && f === it.f);
      }, 1500);
    }, 900);
  }
  if (asking) {
    return (
      <div className="kgs-choice">
        <p className="kgs-q">Why does a stone sink but a big log floats?</p>
        <div className="kgs-options is-text">
          {shuffle([
            { id: 'ok', t: 'The stone is heavy for its size' },
            { id: 'a', t: 'The stone is very small' },
            { id: 'b', t: 'The log is very long' },
          ]).map((o) => (
            <button key={o.id} type="button" className="kgs-tile kgs-text-tile" onClick={() => (o.id === 'ok' ? done(miss === 0) : (setMiss((m) => m + 1), api.wrong()))}>{o.t}</button>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="kgs-float">
      <p className="kgs-q">Will the {it.n} float or sink?</p>
      <div className="kgs-tank">
        <span className={`kgs-tank-obj ${drop === null ? '' : it.f ? 'is-float' : 'is-sink'}`} aria-hidden="true">{it.e}</span>
        <span className="kgs-tank-water" aria-hidden="true" />
      </div>
      <div className="kgs-row">
        <button type="button" className="kgs-big-btn" onClick={() => guess(true)} disabled={drop !== null}>🛟 Float</button>
        <button type="button" className="kgs-big-btn is-alt" onClick={() => guess(false)} disabled={drop !== null}>⚓ Sink</button>
      </div>
      <p className="kgs-hint-soft">{i + 1} of {items.length}</p>
    </div>
  );
}

// ---------- Plant growth ----------
const STAGES = ['🌰', '🌱', '🌿', '🪴', '🌷'];
function GrowPlant({ level, done, api }: { level: number; done: (ok: boolean) => void; api: GameApi }) {
  const [stage, setStage] = useState(0);
  const [gave, setGave] = useState<string[]>([]);
  const [miss, setMiss] = useState(0);
  const NEEDS = level === 1 ? ['water', 'sun'] : ['water', 'sun', 'soil'];
  const OPTIONS = level === 1
    ? [{ id: 'water', e: '💧', t: 'Water' }, { id: 'sun', e: '☀️', t: 'Sunlight' }]
    : shuffle([{ id: 'water', e: '💧', t: 'Water' }, { id: 'sun', e: '☀️', t: 'Sunlight' }, { id: 'soil', e: '🟫', t: 'Soil' }, { id: 'candy', e: '🍬', t: 'Candy' }, { id: 'tv', e: '📺', t: 'Television' }, { id: 'dark', e: '🌑', t: 'Darkness' }]);
  function give(id: string) {
    if (stage >= STAGES.length - 1) return;
    if (!NEEDS.includes(id)) {
      setMiss((m) => m + 1);
      api.wrong();
      api.say(`Plants don't need ${id === 'tv' ? 'television' : id === 'dark' ? 'darkness' : id}!`);
      return;
    }
    const g = [...gave, id];
    setGave(g);
    sfx.pop();
    // Each need counts up to twice: the flower only blooms when the plant got everything it needs.
    const got = NEEDS.reduce((n, need) => n + Math.min(2, g.filter((x) => x === need).length), 0);
    const s = got >= NEEDS.length * 2 ? STAGES.length - 1 : Math.min(STAGES.length - 2, Math.floor((got / (NEEDS.length * 2)) * (STAGES.length - 1)));
    setStage(s);
    if (s >= STAGES.length - 1) {
      api.say('Your flower is blooming! Plants need water, sunlight and soil.');
      window.setTimeout(() => done(miss === 0), 500);
    } else api.say(id === 'water' ? 'Glug glug!' : id === 'sun' ? 'Warm sunshine!' : 'Good soil!');
  }
  return (
    <div className="kgs-plant">
      <p className="kgs-q">{level === 1 ? 'Give the seed water and sun!' : 'What does a plant need? Give it only what it needs.'}</p>
      <div className="kgs-pot" aria-label={`Plant stage ${stage + 1} of 5`}>
        <span key={stage} className="kgs-plant-e">{STAGES[stage]}</span>
        <span className="kgs-pot-base" aria-hidden="true" />
      </div>
      <div className="kgs-row">
        {OPTIONS.map((o) => (
          <button key={o.id} type="button" className="kgs-tile kgs-mini-tile" onClick={() => give(o.id)} aria-label={o.t}>
            <span className="kgs-emoji kgs-emoji-md">{o.e}</span><span className="kgs-seq-t">{o.t}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------- Day and night ----------
function DayNight({ level, done, api }: { level: number; done: (ok: boolean) => void; api: GameApi }) {
  const [t, setT] = useState(0); // 0..100 across the day
  const [visited, setVisited] = useState({ day: false, night: false });
  const sunUp = t < 60;
  const sky = t < 10 ? '#fdba74' : t < 50 ? '#7dd3fc' : t < 62 ? '#fb923c' : '#1e1b4b';
  useEffect(() => {
    if (t > 20 && t < 50 && !visited.day) { setVisited((v) => ({ ...v, day: true })); api.say("It's daytime. The sun is up!"); }
    if (t > 70 && !visited.night) { setVisited((v) => ({ ...v, night: true })); api.say("It's night time. Look at the moon and stars!"); }
    if (visited.day && visited.night && level === 1) done(true);
  }, [t, visited]); // eslint-disable-line react-hooks/exhaustive-deps
  const [sorted, setSorted] = useState<Record<string, 'day' | 'night'>>({});
  const [miss, setMiss] = useState(0);
  const ACTS = [{ e: '🏫', t: 'Go to school', w: 'day' }, { e: '😴', t: 'Sleep in bed', w: 'night' }, { e: '🏖️', t: 'Play on the beach', w: 'day' }, { e: '⭐', t: 'See the stars', w: 'night' }, { e: '🌻', t: 'Sunflowers open', w: 'day' }, { e: '🦉', t: 'Owls wake up', w: 'night' }];
  const [acts] = useState(() => shuffle(ACTS).slice(0, level === 2 ? 4 : 6));
  const dd = useDragDrop<string>((item, target) => place(item, target as 'day' | 'night'));
  function place(item: string, w: 'day' | 'night') {
    const a = acts.find((x) => x.t === item)!;
    if (a.w !== w) { setMiss((m) => m + 1); api.wrong(); return; }
    const next = { ...sorted, [item]: w };
    setSorted(next);
    sfx.pop();
    if (Object.keys(next).length === acts.length) {
      if (level === 3) setStage3(true);
      else done(miss === 0);
    }
  }
  const [stage3, setStage3] = useState(false);
  if (level >= 2 && visited.day && visited.night) {
    if (stage3) {
      return (
        <div className="kgs-choice">
          <p className="kgs-q">Why do we have day and night?</p>
          <div className="kgs-options is-text">
            {shuffle([{ id: 'ok', t: '🌍 The Earth spins around' }, { id: 'a', t: '☀️ The sun switches off' }, { id: 'b', t: '☁️ Clouds hide the sun' }]).map((o) => (
              <button key={o.id} type="button" className="kgs-tile kgs-text-tile" onClick={() => (o.id === 'ok' ? done(miss === 0) : (setMiss((m) => m + 1), api.wrong()))}>{o.t}</button>
            ))}
          </div>
        </div>
      );
    }
    return (
      <div className="kgs-sort">
        <p className="kgs-q">Day or night? Sort them!</p>
        <div className="kgs-sort-tray">
          {acts.filter((a) => !sorted[a.t]).map((a) => (
            <button key={a.t} type="button" className={`kgs-seq-card ${dd.held === a.t ? 'is-held' : ''}`} onPointerDown={(ev) => dd.start(a.t, <span className="kgs-seq-card"><span className="kgs-emoji kgs-emoji-md">{a.e}</span></span>, ev)}
              onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); dd.setHeld(dd.held === a.t ? null : a.t); } }} aria-pressed={dd.held === a.t} aria-label={a.t}>
              <span className="kgs-emoji kgs-emoji-md">{a.e}</span><span className="kgs-seq-t">{a.t}</span>
            </button>
          ))}
        </div>
        <div className="kgs-bins n-2">
          {(['day', 'night'] as const).map((w) => (
            <button key={w} type="button" data-drop={w} onClick={() => dd.tapTarget(w)} className={`kgs-bin ${w === 'night' ? 'is-night' : 'is-day'} ${dd.over === w ? 'is-over' : ''}`} aria-label={w}>
              <span className="kgs-bin-label kgs-emoji kgs-emoji-md">{w === 'day' ? '☀️' : '🌙'}</span>
              <span className="kgs-bin-items">{acts.filter((a) => sorted[a.t] === w).map((a) => <span key={a.t} className="text-2xl">{a.e}</span>)}</span>
            </button>
          ))}
        </div>
        {dd.ghostEl}
      </div>
    );
  }
  return (
    <div className="kgs-daynight">
      <p className="kgs-q">Move the sun across the sky!</p>
      <div className="kgs-sky" style={{ background: sky }}>
        <span className="kgs-sun" style={{ left: `${8 + t * 0.84}%`, bottom: `${sunUp ? 20 + Math.sin((t / 60) * Math.PI) * 55 : -30}%` }} aria-hidden="true">☀️</span>
        {!sunUp && (<><span className="kgs-moon" aria-hidden="true">🌙</span><span className="kgs-stars" aria-hidden="true">✨ ⭐ ✨ ⭐</span></>)}
        <span className="kgs-house" aria-hidden="true">{sunUp ? '🏡' : '🏠'}</span>
      </div>
      <input type="range" min={0} max={100} value={t} onChange={(e) => setT(Number(e.target.value))} className="kgs-range" aria-label="Time of day" />
      <p className="kgs-hint-soft">{sunUp ? '☀️ Day: the sun lights our side of the Earth.' : '🌙 Night: our side of the Earth turned away from the sun.'}</p>
    </div>
  );
}

// ---------- Weather ----------
export const WEATHER = [
  { id: 'sunny', e: '☀️', t: 'Sunny' }, { id: 'rainy', e: '🌧️', t: 'Rainy' }, { id: 'snowy', e: '❄️', t: 'Snowy' }, { id: 'windy', e: '🌬️', t: 'Windy' }, { id: 'cloudy', e: '☁️', t: 'Cloudy' },
] as const;
type WeatherId = (typeof WEATHER)[number]['id'];
export function WeatherScene({ w, small = false }: { w: WeatherId; small?: boolean }) {
  return (
    <div className={`kgs-weather is-${w} ${small ? 'is-small' : ''}`} aria-label={`${w} weather`} role="img">
      {w === 'sunny' && <span className="kgs-w-sun">☀️</span>}
      {w !== 'sunny' && <span className="kgs-w-cloud">☁️</span>}
      {w === 'rainy' && Array.from({ length: 14 }, (_, i) => <i key={i} className="kgs-drop" style={{ left: `${(i * 7) % 100}%`, animationDelay: `${(i % 5) * 0.18}s` }} />)}
      {w === 'snowy' && Array.from({ length: 14 }, (_, i) => <i key={i} className="kgs-flake" style={{ left: `${(i * 7) % 100}%`, animationDelay: `${(i % 6) * 0.3}s` }}>❄</i>)}
      {w === 'windy' && Array.from({ length: 5 }, (_, i) => <i key={i} className="kgs-leaf" style={{ top: `${20 + i * 14}%`, animationDelay: `${i * 0.3}s` }}>🍃</i>)}
      <span className="kgs-w-ground" />
    </div>
  );
}
function WeatherMachine({ level, done, api }: { level: number; done: (ok: boolean) => void; api: GameApi }) {
  const [w, setW] = useState<WeatherId>('cloudy');
  const [goal] = useState<WeatherId>(() => pick(['sunny', 'rainy', 'snowy', 'windy'] as WeatherId[]));
  const [temp] = useState(() => (goal === 'snowy' ? -2 : goal === 'sunny' ? 30 : goal === 'rainy' ? 14 : 18));
  const [miss, setMiss] = useState(0);
  const label = WEATHER.find((x) => x.id === goal)!.t.toLowerCase();
  const ask = level === 1 ? `Make it ${label}!` : level === 2 ? (goal === 'rainy' ? 'Make the weather that needs an umbrella!' : goal === 'snowy' ? 'Make weather for building a snowman!' : goal === 'sunny' ? 'Make weather for the beach!' : 'Make weather for flying a kite!') : `The thermometer says ${temp}°C${goal === 'windy' ? ' and the trees are bending' : ''}. Make that weather!`;
  useEffect(() => api.say(ask, 'en', { queue: true }), []); // eslint-disable-line react-hooks/exhaustive-deps
  function choose(id: WeatherId) {
    setW(id);
    sfx.tap();
    if (id === goal) {
      api.say(`${WEATHER.find((x) => x.id === id)!.t}!`);
      window.setTimeout(() => done(miss === 0), 900);
    } else {
      setMiss((m) => m + 1);
      api.wrong();
    }
  }
  return (
    <div className="kgs-weather-machine">
      <p className="kgs-q">{ask}</p>
      {level === 3 && <p className="kgs-thermo" aria-label={`${temp} degrees`}>🌡️ {temp}°C</p>}
      <WeatherScene w={w} />
      <div className="kgs-row">
        {WEATHER.map((x) => (
          <button key={x.id} type="button" className={`kgs-tile kgs-mini-tile ${w === x.id ? 'is-on' : ''}`} onClick={() => choose(x.id)} aria-label={x.t}>
            <span className="kgs-emoji kgs-emoji-md">{x.e}</span><span className="kgs-seq-t">{x.t}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------- Mixing colours ----------
export const PAINTS = { red: '#ef4444', yellow: '#facc15', blue: '#3b82f6', white: '#ffffff' } as const;
type Paint = keyof typeof PAINTS;
export const MIXES: Record<string, { name: string; hex: string }> = {
  'red+yellow': { name: 'orange', hex: '#f97316' }, 'blue+yellow': { name: 'green', hex: '#22c55e' }, 'blue+red': { name: 'purple', hex: '#9333ea' },
  'red+white': { name: 'pink', hex: '#f9a8d4' }, 'blue+white': { name: 'light blue', hex: '#93c5fd' }, 'white+yellow': { name: 'light yellow', hex: '#fef08a' },
};
export const mixOf = (a: Paint, b: Paint) => (a === b ? { name: a, hex: PAINTS[a] } : MIXES[[a, b].sort().join('+')]);
function MixColours({ level, done, api }: { level: number; done: (ok: boolean) => void; api: GameApi }) {
  const targets = level === 1 ? ['orange'] : level === 2 ? ['green', 'purple'] : ['pink', 'purple', 'green'];
  const [goals] = useState(() => sample(targets, level === 1 ? 1 : 2));
  const [gi, setGi] = useState(0);
  const [cup, setCup] = useState<Paint[]>([]);
  const [miss, setMiss] = useState(0);
  const palette: Paint[] = level === 3 ? ['red', 'yellow', 'blue', 'white'] : ['red', 'yellow', 'blue'];
  const goal = goals[gi];
  const result = cup.length === 2 ? mixOf(cup[0], cup[1]) : null;
  function add(p: Paint) {
    if (cup.length >= 2) return;
    const c = [...cup, p];
    setCup(c);
    sfx.pop();
    if (c.length === 2) {
      const r = mixOf(c[0], c[1]);
      api.say(`${c[0]} and ${c[1]} make ${r.name}!`);
      window.setTimeout(() => {
        if (r.name === goal) {
          if (gi + 1 < goals.length) { setGi(gi + 1); setCup([]); api.say(`Now make ${goals[gi + 1]}`); }
          else done(miss === 0);
        } else {
          setMiss((m) => m + 1);
          api.wrong();
          setCup([]);
        }
      }, 1300);
    }
  }
  const hex = MIXES[Object.keys(MIXES).find((k) => MIXES[k].name === goal)!].hex;
  return (
    <div className="kgs-mix">
      <p className="kgs-q">Make <span className="kgs-mix-goal" style={{ background: hex }} /> {goal}! Pour two paints.</p>
      <div className="kgs-mix-bowl" style={{ background: result ? result.hex : cup[0] ? PAINTS[cup[0]] : 'transparent' }} aria-label={result ? `It made ${result.name}` : 'Mixing bowl'}>
        {result ? <span className="kgs-mix-label">{result.name}</span> : <span className="kgs-mix-label">{cup.length}/2</span>}
      </div>
      <div className="kgs-row">
        {palette.map((p) => (
          <button key={p} type="button" className="kgs-paint" style={{ '--paint': PAINTS[p] } as React.CSSProperties} onClick={() => add(p)} aria-label={`${p} paint`}>
            <span className="kgs-paint-pot" />
            <span className="kgs-seq-t">{p}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export const MixColoursTask = MixColours;

// ---------- Five senses ----------
const SENSES = [
  { id: 'see', e: '👁️', t: 'see' }, { id: 'hear', e: '👂', t: 'hear' }, { id: 'smell', e: '👃', t: 'smell' }, { id: 'taste', e: '👅', t: 'taste' }, { id: 'touch', e: '✋', t: 'touch' },
];
export const SENSE_Q = [
  { e: '🔔', q: 'a ringing bell', s: 'hear' }, { e: '🌈', q: 'a rainbow', s: 'see' }, { e: '🌸', q: 'a flower', s: 'smell' }, { e: '🍋', q: 'a sour lemon', s: 'taste' },
  { e: '🧸', q: 'a soft teddy', s: 'touch' }, { e: '🥁', q: 'a loud drum', s: 'hear' }, { e: '🍦', q: 'sweet ice cream', s: 'taste' }, { e: '🌵', q: 'a prickly cactus', s: 'touch' }, { e: '🎆', q: 'fireworks in the sky', s: 'see' },
];

export function LittleScientists({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    const nFloat = level === 1 ? 2 : level === 2 ? 4 : 4;
    R.push({ speak: 'Float or sink? Make a guess!', custom: (done, a) => <FloatTest items={shuffle([...sample(FLOATERS.filter((x) => x.f), nFloat / 2), ...sample(FLOATERS.filter((x) => !x.f), nFloat / 2)])} why={level === 3} done={done} api={a} /> });
    R.push({ speak: level === 1 ? 'Help the seed grow. Give it water and sun.' : 'Grow a flower. Give it only what plants need.', custom: (done, a) => <GrowPlant level={level} done={done} api={a} /> });
    R.push({ speak: 'Move the sun across the sky. See what happens.', custom: (done, a) => <DayNight level={level} done={done} api={a} /> });
    R.push({ custom: (done, a) => <WeatherMachine level={level} done={done} api={a} /> });
    R.push({ speak: 'Mix two paints to make a new colour.', custom: (done, a) => <MixColours level={level} done={done} api={a} /> });
    const qs = sample(SENSE_Q, level === 1 ? 1 : level === 2 ? 2 : 3);
    qs.forEach((q) => R.push({
      prompt: <div className="kgs-q"><span className="kgs-emoji kgs-emoji-lg">{q.e}</span><p>Which sense do you use for {q.q}?</p></div>,
      speak: `Which sense do you use for ${q.q}?`,
      options: (level === 1 ? shuffle([SENSES.find((s) => s.id === q.s)!, ...sample(SENSES.filter((s) => s.id !== q.s), 2)]) : shuffle(SENSES)).map((s) => ({ id: s.id, view: <span className="grid justify-items-center"><span className="kgs-emoji kgs-emoji-lg">{s.e}</span><span className="kgs-seq-t">{s.t}</span></span>, label: s.t })),
      answer: q.s,
    }));
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}
