// Life skills: 14 Dress for the Weather · 15 Little Supermarket · 16 Emotions Detective
import { useState } from 'react';
import { sfx } from '../audio';
import { FRUITS, VEGGIES, pick, rand, sample, shuffle, withDistractors } from '../data';
import { ChoiceGame, useDragDrop, type ChoiceRound } from '../kit';
import type { GameApi, GameProps } from '../types';
import { WeatherScene } from './science';

// ---------------- 14 · Dress for the Weather ----------------
type W = 'sunny' | 'rainy' | 'snowy' | 'windy';
export const CLOTHES = [
  { id: 'tshirt', e: '👕', t: 'T-shirt', ok: ['sunny'] }, { id: 'shorts', e: '🩳', t: 'Shorts', ok: ['sunny'] },
  { id: 'glasses', e: '🕶️', t: 'Sunglasses', ok: ['sunny'] }, { id: 'sunhat', e: '👒', t: 'Sun hat', ok: ['sunny'] },
  { id: 'sandals', e: '🩴', t: 'Sandals', ok: ['sunny'] }, { id: 'umbrella', e: '☂️', t: 'Umbrella', ok: ['rainy'] },
  { id: 'boots', e: '🥾', t: 'Boots', ok: ['rainy', 'snowy'] }, { id: 'coat', e: '🧥', t: 'Warm coat', ok: ['rainy', 'snowy', 'windy'] },
  { id: 'scarf', e: '🧣', t: 'Scarf', ok: ['snowy', 'windy'] }, { id: 'gloves', e: '🧤', t: 'Gloves', ok: ['snowy'] },
  { id: 'swim', e: '🩱', t: 'Swimsuit', ok: ['sunny'] },
];
export const NEEDED: Record<W, string[]> = { sunny: ['sunhat', 'glasses', 'tshirt'], rainy: ['umbrella', 'boots', 'coat'], snowy: ['coat', 'gloves', 'scarf', 'boots'], windy: ['coat', 'scarf'] };
export const TEMP: Record<W, number> = { sunny: 32, rainy: 15, snowy: -3, windy: 12 };
export const WNAME: Record<W, string> = { sunny: 'hot and sunny', rainy: 'rainy', snowy: 'snowy and freezing', windy: 'cool and windy' };

function DressUp({ w, need, wardrobe, thermo, done, api }: { w: W; need: string[]; wardrobe: typeof CLOTHES; thermo: boolean; done: (ok: boolean) => void; api: GameApi }) {
  const [on, setOn] = useState<string[]>([]);
  const [miss, setMiss] = useState(0);
  function toggle(id: string) {
    sfx.pop();
    setOn((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  }
  function ready() {
    const wrong = on.filter((id) => !CLOTHES.find((c) => c.id === id)!.ok.includes(w));
    const missing = need.filter((id) => !on.includes(id));
    if (!wrong.length && !missing.length) {
      api.say(`Perfect! You are ready for ${WNAME[w]} weather.`);
      done(miss === 0);
    } else {
      setMiss((m) => m + 1);
      api.wrong();
      api.say(wrong.length ? `Hmm, you don't need ${CLOTHES.find((c) => c.id === wrong[0])!.t.toLowerCase()} today.` : 'Something is still missing!');
    }
  }
  return (
    <div className="kgs-dress">
      <div className="kgs-dress-top">
        <WeatherScene w={w} small />
        <div className="kgs-kid" aria-label={`The child is wearing: ${on.map((id) => CLOTHES.find((c) => c.id === id)!.t).join(', ') || 'nothing yet'}`}>
          <span className="kgs-kid-e" aria-hidden="true">🧒</span>
          <span className="kgs-kid-wear" aria-hidden="true">{on.map((id) => <span key={id}>{CLOTHES.find((c) => c.id === id)!.e}</span>)}</span>
        </div>
      </div>
      {thermo && <p className="kgs-thermo">🌡️ {TEMP[w]}°C</p>}
      <div className="kgs-wardrobe" role="group" aria-label="Wardrobe">
        {wardrobe.map((c) => (
          <button key={c.id} type="button" className={`kgs-tile kgs-mini-tile ${on.includes(c.id) ? 'is-on' : ''}`} aria-pressed={on.includes(c.id)} onClick={() => toggle(c.id)} aria-label={c.t}>
            <span className="kgs-emoji kgs-emoji-md">{c.e}</span><span className="kgs-seq-t">{c.t}</span>
          </button>
        ))}
      </div>
      <button type="button" className="kgs-big-btn" onClick={ready}>✅ Ready!</button>
    </div>
  );
}

export function DressForWeather({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    const ws = shuffle(['sunny', 'rainy', 'snowy', 'windy'] as W[]);
    if (level === 1) {
      ws.forEach((w) => {
        const needId = pick(NEEDED[w]);
        const good = CLOTHES.find((c) => c.id === needId)!;
        const bad = pick(CLOTHES.filter((c) => !c.ok.includes(w)));
        R.push({
          prompt: <div className="kgs-q"><WeatherScene w={w} small /><p>It is {w}. What should you wear?</p></div>,
          speak: `It is ${w}. What should you wear?`,
          options: shuffle([good, bad]).map((c) => ({ id: c.id, view: <span className="grid justify-items-center"><span className="kgs-emoji kgs-emoji-lg">{c.e}</span><span className="kgs-seq-t">{c.t}</span></span>, label: c.t })),
          answer: good.id,
          big: true,
        });
      });
    } else if (level === 2) {
      ws.forEach((w) => {
        const need = sample(NEEDED[w], 2);
        const wardrobe = shuffle([...CLOTHES.filter((c) => need.includes(c.id)), ...sample(CLOTHES.filter((c) => !c.ok.includes(w)), 4)]);
        R.push({ speak: `It is ${w}. Put on the right clothes, then press ready.`, custom: (done, a) => <DressUp w={w} need={need} wardrobe={wardrobe} thermo={false} done={done} api={a} /> });
      });
    } else {
      [...ws, pick(ws)].forEach((w) => {
        const need = NEEDED[w];
        const wardrobe = shuffle([...CLOTHES.filter((c) => need.includes(c.id)), ...sample(CLOTHES.filter((c) => !need.includes(c.id)), 10 - need.length)]);
        R.push({ speak: `Look at the weather and the thermometer: ${TEMP[w]} degrees. Wear everything you need, and nothing you don't.`, custom: (done, a) => <DressUp w={w} need={need} wardrobe={wardrobe} thermo done={done} api={a} /> });
      });
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}

// ---------------- 15 · Little Supermarket ----------------
interface Product { e: string; en: string; kind: 'fruit' | 'veg'; price: number }
export const SHOP: Product[] = [...FRUITS.slice(0, 8), ...VEGGIES.slice(0, 6)].map((p, k) => ({ e: p.e, en: p.en, kind: p.cat === 'fruit' ? 'fruit' : 'veg', price: 1 + ((k * 3) % 5) }));
export const COINS = [1, 2, 5, 10];

function Shop({ list, shelf, prices, done, api }: { list: Array<{ p: Product; n: number }>; shelf: Product[]; prices: boolean; done: (ok: boolean) => void; api: GameApi }) {
  const [basket, setBasket] = useState<Product[]>([]);
  const [miss, setMiss] = useState(0);
  const count = (e: string) => basket.filter((b) => b.e === e).length;
  const add = (e: string) => {
    const p = shelf.find((x) => x.e === e)!;
    if (basket.length >= 14) return;
    setBasket((b) => [...b, p]);
    sfx.pop();
    api.say(`${count(e) + 1}`);
  };
  const dd = useDragDrop<string>((item, target) => target === 'basket' && add(item), add);
  function checkout() {
    const ok = list.every((l) => count(l.p.e) === l.n) && basket.every((b) => list.some((l) => l.p.e === b.e));
    if (ok) {
      api.say('Thank you for shopping!');
      done(miss === 0);
    } else {
      setMiss((m) => m + 1);
      api.wrong();
      api.say('Check your list again!');
    }
  }
  return (
    <div className="kgs-shop">
      <div className="kgs-list" aria-label="Shopping list">
        <p className="kgs-list-title">📝 Shopping list</p>
        {list.map((l) => (
          <p key={l.p.e} className={count(l.p.e) === l.n ? 'is-done' : ''}>
            <span className="kgs-list-n">{l.n}</span> <span className="text-3xl" aria-hidden="true">{l.p.e}</span> {l.p.en}
            {count(l.p.e) === l.n && ' ✅'}
          </p>
        ))}
      </div>
      <div className="kgs-shelf" role="group" aria-label="Shelf">
        {shelf.map((p) => (
          <button key={p.e} type="button" className="kgs-product" onPointerDown={(ev) => dd.start(p.e, <span className="kgs-product">{p.e}</span>, ev)}
            onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); add(p.e); } }} aria-label={`${p.en}${prices ? `, ${p.price} coins` : ''}`}>
            <span className="kgs-emoji kgs-emoji-md">{p.e}</span>
            {prices && <span className="kgs-price">{p.price} 🪙</span>}
          </button>
        ))}
      </div>
      <button type="button" data-drop="basket" className={`kgs-basket ${dd.over === 'basket' ? 'is-over' : ''}`} onClick={() => basket.length && setBasket(basket.slice(0, -1))} aria-label={`Basket with ${basket.length} things. Tap to take the last one out.`}>
        <span className="kgs-basket-items">{basket.map((b, k) => <span key={k}>{b.e}</span>)}</span>
        <span className="kgs-basket-e" aria-hidden="true">🧺</span>
      </button>
      <p className="kgs-hint-soft">Tap or drag food into the basket. Tap the basket to take the last one out.</p>
      <button type="button" className="kgs-big-btn" onClick={checkout}>🛒 Check out</button>
      {dd.ghostEl}
    </div>
  );
}

function Pay({ items, done, api }: { items: Product[]; done: (ok: boolean) => void; api: GameApi }) {
  const total = items.reduce((n, p) => n + p.price, 0);
  const [paid, setPaid] = useState<number[]>([]);
  const [miss, setMiss] = useState(0);
  const sum = paid.reduce((a, b) => a + b, 0);
  function pay() {
    if (sum === total) {
      api.say('Exactly right!');
      done(miss === 0);
    } else {
      setMiss((m) => m + 1);
      api.wrong();
      api.say(sum < total ? 'Not enough coins yet!' : 'That is too many coins!');
    }
  }
  return (
    <div className="kgs-pay">
      <div className="kgs-receipt">
        {items.map((p, k) => <p key={k}><span className="text-3xl">{p.e}</span> {p.en} <b>{p.price} 🪙</b></p>)}
        <p className="kgs-total">Total: <b>{total}</b> 🪙</p>
      </div>
      <div className="kgs-coins" role="group" aria-label="Your coins">
        {COINS.map((c) => (
          <button key={c} type="button" className={`kgs-coin is-${c}`} onClick={() => { setPaid((p) => [...p, c]); sfx.tap(); }} aria-label={`${c} coin`}>{c}</button>
        ))}
      </div>
      <button type="button" className="kgs-tray" onClick={() => paid.length && setPaid(paid.slice(0, -1))} aria-label={`You are paying ${sum}. Tap to take back the last coin.`}>
        {paid.length ? paid.map((c, k) => <span key={k} className={`kgs-coin is-${c} is-small`}>{c}</span>) : <span className="kgs-hint-soft">Tap coins to pay</span>}
        <span className="kgs-tray-sum">= {sum}</span>
      </button>
      <button type="button" className="kgs-big-btn" onClick={pay}>💳 Pay</button>
    </div>
  );
}

export function LittleSupermarket({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    const shopRound = (items: number, maxN: number, shelfSize: number, prices: boolean): ChoiceRound => {
      const want = sample(SHOP, items);
      const list = want.map((p) => ({ p, n: 1 + rand(maxN) }));
      const shelf = shuffle([...want, ...sample(SHOP.filter((p) => !want.includes(p)), shelfSize - items)]);
      return { speak: 'Here is your shopping list. Put everything in the basket.', custom: (done, a) => <Shop list={list} shelf={shelf} prices={prices} done={done} api={a} /> };
    };
    const fruitOrVeg = (): ChoiceRound => {
      const p = pick(SHOP);
      return {
        prompt: <div className="kgs-q"><span className="kgs-emoji kgs-emoji-xl">{p.e}</span><p>Is it a fruit or a vegetable?</p></div>,
        speak: `${p.en}. Is it a fruit or a vegetable?`,
        options: [{ id: 'fruit', view: <span className="grid justify-items-center"><span className="kgs-emoji kgs-emoji-md">🍎🍌</span><span className="kgs-seq-t">Fruit</span></span>, label: 'Fruit' }, { id: 'veg', view: <span className="grid justify-items-center"><span className="kgs-emoji kgs-emoji-md">🥕🥦</span><span className="kgs-seq-t">Vegetable</span></span>, label: 'Vegetable' }],
        answer: p.kind,
        big: true,
      };
    };
    if (level === 1) {
      for (let k = 0; k < 3; k++) R.push(shopRound(1, 3, 4, false));
      R.push(fruitOrVeg(), fruitOrVeg());
    } else if (level === 2) {
      for (let k = 0; k < 3; k++) R.push(shopRound(2, 4, 6, false));
      R.push(fruitOrVeg());
      const n = 3 + rand(6);
      const e = pick(SHOP).e;
      R.push({ prompt: <div className="kgs-q"><span className="kgs-basket-show">{Array.from({ length: n }, (_, k) => <span key={k}>{e}</span>)}🧺</span><p>How many are in the basket?</p></div>, speak: 'How many are in the basket?', options: withDistractors(n, [2, 3, 4, 5, 6, 7, 8, 9, 10], 4).map((x) => ({ id: String(x), view: <span className="kgs-num">{x}</span>, label: String(x) })), answer: String(n), textOptions: true });
    } else {
      R.push(shopRound(3, 3, 8, true), shopRound(3, 4, 8, true));
      for (let k = 0; k < 2; k++) {
        const items = sample(SHOP, 2 + rand(2));
        R.push({ speak: 'Pay for your shopping. Give exactly the right coins.', custom: (done, a) => <Pay items={items} done={done} api={a} /> });
      }
      const c = pick(COINS);
      R.push({ prompt: <p className="kgs-q">Which coin is worth {c}?</p>, speak: `Which coin is worth ${c}?`, options: shuffle(COINS).map((x) => ({ id: String(x), view: <span className={`kgs-coin is-${x}`}>{x}</span>, label: `${x} coin` })), answer: String(c), textOptions: true });
      const [p1, p2] = sample(SHOP.filter((p, k, arr) => arr.findIndex((q) => q.price === p.price) === k), 2);
      R.push({ prompt: <p className="kgs-q">Which costs MORE?</p>, speak: 'Which one costs more?', options: [p1, p2].map((p) => ({ id: p.e, view: <span className="grid justify-items-center"><span className="kgs-emoji kgs-emoji-lg">{p.e}</span><span className="kgs-price">{p.price} 🪙</span></span>, label: `${p.en}, ${p.price} coins` })), answer: (p1.price > p2.price ? p1 : p2).e, big: true });
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}

// ---------------- 16 · Emotions Detective ----------------
export const FEEL = [
  { id: 'happy', faces: ['😄', '😊', '🙂'], ar: 'سعيد' }, { id: 'sad', faces: ['😢', '😭', '☹️'], ar: 'حزين' },
  { id: 'angry', faces: ['😠', '😡'], ar: 'غاضب' }, { id: 'scared', faces: ['😨', '😱'], ar: 'خائف' },
  { id: 'surprised', faces: ['😲', '😮'], ar: 'متفاجئ' }, { id: 'tired', faces: ['😴', '🥱'], ar: 'متعب' },
  { id: 'excited', faces: ['🤩', '🥳'], ar: 'متحمس' }, { id: 'worried', faces: ['😟', '😧'], ar: 'قلق' },
];
export const SITUATIONS = [
  { e: '🎁', t: 'You got a birthday present!', f: 'happy' }, { e: '🍦', t: 'Your ice cream fell on the floor.', f: 'sad' },
  { e: '⛈️', t: 'There is loud thunder at night.', f: 'scared' }, { e: '🧱', t: 'Someone knocked down your tower on purpose.', f: 'angry' },
  { e: '🌙', t: 'You played all day and it is bedtime.', f: 'tired' }, { e: '🎢', t: 'Tomorrow you are going to the fun park!', f: 'excited' },
  { e: '🎉', t: 'Your friends jump out and shout “Surprise!”', f: 'surprised' }, { e: '🐶', t: 'Your puppy is lost.', f: 'worried' },
];
export const RESPONSES = [
  { q: 'Your friend fell down and is crying. What should you do?', e: '🧒😢', ok: { e: '🤗', t: 'Help and comfort them' }, bad: [{ e: '😂', t: 'Laugh at them' }, { e: '🚶', t: 'Walk away' }] },
  { q: 'You feel very angry. What can help you?', e: '😠', ok: { e: '🌬️', t: 'Take slow deep breaths' }, bad: [{ e: '👊', t: 'Hit someone' }, { e: '📢', t: 'Scream at everyone' }] },
  { q: 'A friend shares a toy with you. What do you say?', e: '🧸', ok: { e: '🙏', t: 'Thank you!' }, bad: [{ e: '🙄', t: 'Nothing' }, { e: '😤', t: 'Give me more!' }] },
  { q: 'A new child sits alone at lunch. What can you do?', e: '🍱', ok: { e: '👋', t: 'Invite them to sit with you' }, bad: [{ e: '🙈', t: 'Ignore them' }, { e: '🤭', t: 'Whisper about them' }] },
  { q: 'You broke your sister’s crayon by mistake. What do you do?', e: '🖍️', ok: { e: '💬', t: 'Say sorry' }, bad: [{ e: '🫣', t: 'Hide it' }, { e: '👉', t: 'Blame the cat' }] },
  { q: 'You feel scared of the dark. What can help?', e: '🌑', ok: { e: '🧸', t: 'Hug a teddy and tell a grown-up' }, bad: [{ e: '🏃', t: 'Run outside' }, { e: '😶', t: 'Keep it a secret' }] },
];
const faceTile = (f: (typeof FEEL)[number], k = 0, name = false) => ({ id: f.id, view: <span className="grid justify-items-center"><span className="kgs-emoji kgs-emoji-lg">{f.faces[k % f.faces.length]}</span>{name && <span className="kgs-seq-t">{f.id}</span>}</span>, label: f.id });

export function EmotionsDetective({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    const basic = FEEL.slice(0, 4);
    if (level === 1) {
      sample(basic, 3).forEach((f) => R.push({ prompt: <p className="kgs-q">Find the {f.id} face 🔍</p>, speak: `Find the ${f.id} face`, options: withDistractors(f, basic, 3, (a, b) => a.id === b.id).map((x) => faceTile(x)), answer: f.id, big: true }));
      sample(basic, 2).forEach((f) => R.push({ prompt: <div className="kgs-q"><span className="kgs-emoji kgs-emoji-xl">{f.faces[0]}</span><p>Find the face that feels the SAME</p></div>, speak: 'Find the face that feels the same', options: withDistractors(f, basic, 3, (a, b) => a.id === b.id).map((x) => faceTile(x, 1)), answer: f.id, big: true }));
    } else if (level === 2) {
      sample(SITUATIONS.filter((s) => ['happy', 'sad', 'scared', 'angry', 'tired', 'excited'].includes(s.f)), 4).forEach((s) => {
        const f = FEEL.find((x) => x.id === s.f)!;
        R.push({ prompt: <div className="kgs-q"><span className="kgs-emoji kgs-emoji-xl">{s.e}</span><p>{s.t} How do you feel?</p></div>, speak: `${s.t} How do you feel?`, options: withDistractors(f, FEEL.slice(0, 6), 4, (a, b) => a.id === b.id).map((x) => faceTile(x, 0, true)), answer: f.id });
      });
      sample(FEEL.slice(4, 6), 2).forEach((f) => R.push({ prompt: <p className="kgs-q">Find the {f.id} face</p>, speak: `Find the ${f.id} face`, options: withDistractors(f, FEEL.slice(0, 6), 4, (a, b) => a.id === b.id).map((x) => faceTile(x)), answer: f.id }));
    } else {
      sample(SITUATIONS, 3).forEach((s) => {
        const f = FEEL.find((x) => x.id === s.f)!;
        R.push({ prompt: <div className="kgs-q"><span className="kgs-emoji kgs-emoji-xl">{s.e}</span><p>{s.t}</p><p>How would you feel?</p></div>, speak: `${s.t} How would you feel?`, options: withDistractors(f, FEEL, 4, (a, b) => a.id === b.id).map((x) => faceTile(x, 0, true)), answer: f.id });
      });
      sample(RESPONSES, 4).forEach((r) => R.push({
        prompt: <div className="kgs-q"><span className="kgs-emoji kgs-emoji-lg">{r.e}</span><p>{r.q}</p></div>,
        speak: r.q,
        options: shuffle([r.ok, ...r.bad]).map((o) => ({ id: o.t, view: <span className="grid justify-items-center gap-1"><span className="kgs-emoji kgs-emoji-md">{o.e}</span><span className="kgs-opt-t">{o.t}</span></span>, label: o.t })),
        answer: r.ok.t,
      }));
      const f = pick(FEEL.slice(4));
      R.push({ prompt: <div className="kgs-q"><span className="kgs-emoji kgs-emoji-xl">{f.faces[0]}</span><p>Read: how does this face feel?</p></div>, speak: 'Read the words. How does this face feel?', options: withDistractors(f, FEEL, 4, (a, b) => a.id === b.id).map((x) => ({ id: x.id, view: <span className="kgs-word">{x.id}</span>, label: x.id })), answer: f.id, textOptions: true });
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}
