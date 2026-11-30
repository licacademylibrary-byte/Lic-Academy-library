// Arabic versions of the English activities, shown when KGS World is switched to عربي:
// 1 مغامرة الحروف (Arabic letters) · 2 بنّاء الكلمات (Arabic words) · 3 استمع واختر (Arabic listening)
import { ANIMALS, COLORS, FRUITS, OBJECTS, VEGGIES, pick, rand, sample, shuffle, withDistractors, type Pic } from '../data';
import { Big, ChoiceGame, TracePad, type ChoiceRound } from '../kit';
import type { GameProps } from '../types';
import { BuildWord } from './english';

/** The 28 letters in alphabet order, each with its name and a picture word that starts with it. */
export const AR_LETTERS: Array<{ l: string; name: string; e: string; w: string }> = [
  { l: 'أ', name: 'ألف', e: '🐰', w: 'أرنب' }, { l: 'ب', name: 'باء', e: '🦆', w: 'بطة' }, { l: 'ت', name: 'تاء', e: '🍎', w: 'تفاحة' },
  { l: 'ث', name: 'ثاء', e: '🦊', w: 'ثعلب' }, { l: 'ج', name: 'جيم', e: '🐫', w: 'جمل' }, { l: 'ح', name: 'حاء', e: '🐴', w: 'حصان' },
  { l: 'خ', name: 'خاء', e: '🐑', w: 'خروف' }, { l: 'د', name: 'دال', e: '🐻', w: 'دب' }, { l: 'ذ', name: 'ذال', e: '🌽', w: 'ذرة' },
  { l: 'ر', name: 'راء', e: '🪶', w: 'ريشة' }, { l: 'ز', name: 'زاي', e: '🦒', w: 'زرافة' }, { l: 'س', name: 'سين', e: '🐟', w: 'سمكة' },
  { l: 'ش', name: 'شين', e: '☀️', w: 'شمس' }, { l: 'ص', name: 'صاد', e: '🚀', w: 'صاروخ' }, { l: 'ض', name: 'ضاد', e: '🐸', w: 'ضفدع' },
  { l: 'ط', name: 'طاء', e: '✈️', w: 'طائرة' }, { l: 'ظ', name: 'ظاء', e: '✉️', w: 'ظرف' }, { l: 'ع', name: 'عين', e: '🍇', w: 'عنب' },
  { l: 'غ', name: 'غين', e: '☁️', w: 'غيمة' }, { l: 'ف', name: 'فاء', e: '🐘', w: 'فيل' }, { l: 'ق', name: 'قاف', e: '🐱', w: 'قطة' },
  { l: 'ك', name: 'كاف', e: '📚', w: 'كتاب' }, { l: 'ل', name: 'لام', e: '🍋', w: 'ليمون' }, { l: 'م', name: 'ميم', e: '🍌', w: 'موزة' },
  { l: 'ن', name: 'نون', e: '🐝', w: 'نحلة' }, { l: 'ه', name: 'هاء', e: '🎁', w: 'هدية' }, { l: 'و', name: 'واو', e: '🌹', w: 'وردة' },
  { l: 'ي', name: 'ياء', e: '✋', w: 'يد' },
];
export const AR_ABC = AR_LETTERS.map((x) => x.l);
const EXTRA_NAMES: Record<string, string> = { 'ا': 'ألف', 'ة': 'تاء مربوطة', 'ى': 'ألف مقصورة', 'ء': 'همزة' };
const nameOf = (l: string) => AR_LETTERS.find((x) => x.l === l)?.name ?? EXTRA_NAMES[l] ?? l;
/** Letters that look alike and differ only by their dots. */
const LOOKALIKES = [['ب', 'ت', 'ث', 'ن'], ['ج', 'ح', 'خ'], ['د', 'ذ'], ['ر', 'ز'], ['س', 'ش'], ['ص', 'ض'], ['ط', 'ظ'], ['ع', 'غ'], ['ف', 'ق']];

const arTile = (l: string) => ({ id: l, view: <span className="kgs-letter is-ar">{l}</span>, label: nameOf(l) });
const picTile = (x: { e: string; w: string }) => ({ id: x.e, view: <Big>{x.e}</Big>, label: x.w });

// ---------------- 1 · مغامرة الحروف ----------------
export function ArabicAlphabet({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    const trace = (t: string, word = false): ChoiceRound => ({
      prompt: <p className="kgs-q" dir="rtl">{word ? `تتبّع كلمة «${t}»` : `تتبّع حرف ${nameOf(t)}`}</p>,
      speak: word ? `تتبّع كلمة ${t} بإصبعك` : `تتبّع حرف ${nameOf(t)} بإصبعك`,
      speakLang: 'ar',
      custom: (done, a) => <TracePad text={t} onDone={done} api={a} />,
    });
    if (level === 1) {
      const pool = AR_ABC.slice(0, 10);
      sample(pool, 2).forEach((l) => R.push({ prompt: <p className="kgs-q" dir="rtl">اضغط على الحرف الذي تسمعه 👂</p>, speak: `أين حرف ${nameOf(l)}؟`, speakLang: 'ar', options: withDistractors(l, pool, 3).map(arTile), answer: l, big: true, textOptions: true }));
      sample(AR_LETTERS.slice(0, 12), 2).forEach((x) => R.push({
        prompt: <p className="kgs-q" dir="rtl"><span className="kgs-letter is-ar is-big">{x.l}</span> أيّ صورة تبدأ بهذا الحرف؟</p>,
        speak: `حرف ${x.name}. أيّ صورة تبدأ بحرف ${x.name}؟`, speakLang: 'ar',
        options: withDistractors(x, AR_LETTERS.slice(0, 14), 3, (a, b) => a.l === b.l).map(picTile), answer: x.e, big: true,
      }));
      R.push(trace(pick(['ا', 'ب', 'د', 'ر', 'س', 'و'])));
    } else if (level === 2) {
      sample(AR_LETTERS, 2).forEach((x) => R.push({ prompt: <p className="kgs-q" dir="rtl"><Big>{x.e}</Big> بأيّ حرف تبدأ كلمة «{x.w}»؟</p>, speak: `${x.w}. بأيّ حرف تبدأ؟`, speakLang: 'ar', options: withDistractors(x.l, AR_ABC, 4).map(arTile), answer: x.l, textOptions: true }));
      // Letters that look alike: count the dots!
      sample(LOOKALIKES.filter((g) => g.length >= 2), 2).forEach((g) => { const l = pick(g); R.push({ prompt: <p className="kgs-q" dir="rtl">أين حرف {nameOf(l)}؟ انتبه إلى النقاط!</p>, speak: `أين حرف ${nameOf(l)}؟ انتبه إلى النقاط`, speakLang: 'ar', options: shuffle(g).map(arTile), answer: l, textOptions: true }); });
      sample(AR_ABC, 1).forEach((l) => R.push({ prompt: <p className="kgs-q" dir="rtl">اضغط على الحرف الذي تسمعه 👂</p>, speak: `أين حرف ${nameOf(l)}؟`, speakLang: 'ar', options: withDistractors(l, AR_ABC, 4).map(arTile), answer: l, textOptions: true }));
      R.push(trace(pick(['ج', 'ح', 'ص', 'ع', 'ق', 'م', 'ن', 'ه'])));
    } else {
      // Missing letter in alphabet order (read right to left).
      for (let k = 0; k < 2; k++) {
        const s = rand(AR_ABC.length - 4);
        const run = AR_ABC.slice(s, s + 4);
        const gap = 1 + rand(3);
        R.push({ prompt: <p className="kgs-q kgs-seq" dir="rtl">{run.map((x, j) => <span key={j} className={`kgs-letter is-ar ${j === gap ? 'is-gap' : ''}`}>{j === gap ? '؟' : x}</span>)}</p>, speak: 'ما الحرف الناقص؟', speakLang: 'ar', options: withDistractors(run[gap], AR_ABC, 4).map(arTile), answer: run[gap], textOptions: true });
      }
      // First letter missing from a word.
      sample(AR_LETTERS.filter((x) => x.w.length >= 3), 2).forEach((x) => R.push({
        prompt: <div className="kgs-q" dir="rtl"><Big>{x.e}</Big><p className="kgs-word kgs-ar-word"><span className="kgs-gap">ـ</span>{x.w.slice(1)}</p></div>,
        speak: `${x.w}. ما الحرف الأول الناقص؟`, speakLang: 'ar', options: withDistractors(x.l, AR_ABC, 4).map(arTile), answer: x.l, textOptions: true,
      }));
      // Read: which word starts with this letter?
      sample(AR_LETTERS, 2).forEach((x) => R.push({
        prompt: <p className="kgs-q" dir="rtl">أيّ كلمة تبدأ بحرف <span className="kgs-letter is-ar">{x.l}</span>؟</p>,
        speak: `أيّ كلمة تبدأ بحرف ${x.name}؟`, speakLang: 'ar',
        options: withDistractors(x, AR_LETTERS, 4, (a, b) => a.l === b.l).map((y) => ({ id: y.l, view: <span className="kgs-word kgs-ar-word">{y.w}</span>, label: y.w })), answer: x.l, textOptions: true,
      }));
      const g = pick(LOOKALIKES.filter((y) => y.length >= 3));
      const l = pick(g);
      R.push({ prompt: <p className="kgs-q" dir="rtl">أين حرف {nameOf(l)}؟ انتبه إلى النقاط!</p>, speak: `أين حرف ${nameOf(l)}؟`, speakLang: 'ar', options: shuffle(g).map(arTile), answer: l, textOptions: true });
      R.push(trace(pick(['باب', 'قلم', 'دب', 'يد', 'بيت']), true));
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}

// ---------------- 2 · بنّاء الكلمات ----------------
const AR_WORDS: Array<{ w: string; e: string }> = [
  { w: 'دب', e: '🐻' }, { w: 'يد', e: '✋' }, { w: 'فم', e: '👄' },
  { w: 'باب', e: '🚪' }, { w: 'بيت', e: '🏠' }, { w: 'قلم', e: '✏️' }, { w: 'قمر', e: '🌙' }, { w: 'نمر', e: '🐯' }, { w: 'أسد', e: '🦁' },
  { w: 'فيل', e: '🐘' }, { w: 'عنب', e: '🍇' }, { w: 'ديك', e: '🐓' }, { w: 'كلب', e: '🐶' }, { w: 'شمس', e: '☀️' }, { w: 'موز', e: '🍌' }, { w: 'بطة', e: '🦆' }, { w: 'قطة', e: '🐱' },
  { w: 'سمكة', e: '🐟' }, { w: 'نحلة', e: '🐝' }, { w: 'وردة', e: '🌹' }, { w: 'كتاب', e: '📚' }, { w: 'شجرة', e: '🌳' }, { w: 'زهرة', e: '🌸' }, { w: 'جمل', e: '🐫' },
];
const sayName = (api: GameProps['api']) => (c: string) => api.say(nameOf(c) || c, 'ar');
const HINT = 'اضغط على الحروف بالترتيب من اليمين، أو اسحبها إلى المربعات. اضغط على المربع لإخراج الحرف.';

export function ArabicWordBuilder({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    const len = (n: number) => AR_WORDS.filter((x) => Array.from(x.w).length === n);
    const build = (x: { w: string; e: string }, guide: boolean, extra: number): ChoiceRound => ({
      prompt: <p className="kgs-q" dir="rtl">ركّب الكلمة</p>,
      speak: `ركّب كلمة ${x.w}`, speakLang: 'ar',
      custom: (done, a) => <BuildWord word={x.w} e={x.e} guide={guide} extra={extra} done={done} api={a} pool={AR_ABC.filter((c) => c !== 'أ')} rtl sayLetter={sayName(a)} hint={HINT} />,
    });
    const missing = (x: { w: string; e: string }, at: number, n: number): ChoiceRound => {
      const ch = Array.from(x.w);
      return {
        prompt: <div className="kgs-q" dir="rtl"><Big>{x.e}</Big><p className="kgs-word kgs-ar-spaced">{ch.map((c, k) => <span key={k} className={k === at ? 'kgs-gap' : ''}>{k === at ? '؟' : c}</span>)}</p></div>,
        speak: `${x.w}. ما الحرف الناقص؟`, speakLang: 'ar',
        options: withDistractors(ch[at], AR_ABC.filter((c) => c !== 'أ'), n).map(arTile), answer: ch[at], textOptions: true,
      };
    };
    const read = (x: { w: string; e: string }, pool: typeof AR_WORDS, n: number, speak: string): ChoiceRound => ({
      prompt: <p className="kgs-q kgs-read kgs-ar-word" dir="rtl">{x.w}</p>, speak, speakLang: 'ar',
      options: withDistractors(x, pool, n, (a, b) => a.w === b.w).map((y) => ({ id: y.w, view: <Big>{y.e}</Big>, label: y.w })), answer: x.w,
    });
    if (level === 1) {
      sample([...len(2), ...len(3)], 3).forEach((x) => R.push(build(x, true, 0)));
      sample(len(3), 2).forEach((x) => R.push(missing(x, 0, 3)));
    } else if (level === 2) {
      sample(len(3), 3).forEach((x) => R.push(build(x, false, 0)));
      sample(len(3), 2).forEach((x) => R.push(missing(x, 1, 4)));
      R.push(read(pick(len(3)), len(3), 3, 'اقرأ الكلمة. أيّ صورة هي؟'));
    } else {
      sample(len(4), 3).forEach((x) => R.push(build(x, false, 2)));
      sample(len(4), 2).forEach((x) => R.push(missing(x, 1 + rand(2), 4)));
      sample([...len(3), ...len(4)], 2).forEach((x) => R.push(read(x, [...len(3), ...len(4)], 4, 'اقرأ الكلمة وحدك. أيّ صورة هي؟')));
      const x = pick(len(4));
      const ch = Array.from(x.w);
      const wrong1 = [ch[1], ch[0], ...ch.slice(2)].join('');
      const wrong2 = [...ch.slice(0, -2), ch[ch.length - 1], ch[ch.length - 2]].join('');
      R.push({ prompt: <div className="kgs-q" dir="rtl"><Big>{x.e}</Big><p>أيّ كتابة صحيحة؟</p></div>, speak: `أيّ كتابة لكلمة ${x.w} صحيحة؟`, speakLang: 'ar', options: shuffle([...new Set([x.w, wrong1, wrong2])]).map((s) => ({ id: s, view: <span className="kgs-word kgs-ar-word">{s}</span>, label: s })), answer: x.w, textOptions: true });
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}

// ---------------- 3 · استمع واختر ----------------
export function ArabicListen({ level, api }: GameProps) {
  const make = (): ChoiceRound[] => {
    const R: ChoiceRound[] = [];
    const pic = (p: Pic) => ({ id: p.e, view: <Big>{p.e}</Big>, label: p.ar });
    const colourTile = (c: (typeof COLORS)[number]) => ({ id: c.id, view: <span className="kgs-swatch" style={{ background: c.hex }} />, label: c.ar });
    const ask = (p: Pic, pool: Pic[], n: number, big = false): ChoiceRound => ({ prompt: <p className="kgs-q" dir="rtl">استمع واضغط 👂</p>, speak: `أين ${p.ar}؟`, speakLang: 'ar', options: withDistractors(p, pool, n, (a, b) => a.e === b.e).map(pic), answer: p.e, big });
    const colour = (c: (typeof COLORS)[number], pool: readonly (typeof COLORS)[number][], n: number): ChoiceRound => ({ prompt: <p className="kgs-q" dir="rtl">استمع: أيّ لون؟</p>, speak: `أين اللون ${c.ar}؟`, speakLang: 'ar', options: withDistractors(c, pool, n, (a, b) => a.id === b.id).map(colourTile), answer: c.id });
    if (level === 1) {
      const pool: Pic[] = [...ANIMALS.slice(0, 8), ...FRUITS.slice(0, 6)];
      sample(pool, 4).forEach((p) => R.push(ask(p, pool, 3, true)));
      R.push(colour(pick(COLORS.slice(0, 4)), COLORS.slice(0, 4), 3));
    } else if (level === 2) {
      const pool: Pic[] = [...ANIMALS, ...FRUITS, ...VEGGIES, ...OBJECTS];
      sample(pool, 4).forEach((p) => R.push(ask(p, pool, 4)));
      sample(COLORS, 2).forEach((c) => R.push(colour(c, COLORS, 4)));
    } else {
      const by = (en: string, list: Pic[]) => list.find((x) => x.en === en)!;
      const Qs: Array<{ say: string; ans: Pic; pool: Pic[] }> = [
        { say: 'أين الحيوان الذي يطير؟', ans: by('duck', ANIMALS), pool: ANIMALS.filter((a) => a.en !== 'bee') },
        { say: 'أين الفاكهة الصفراء؟', ans: FRUITS[1], pool: FRUITS.filter((f) => f.en !== 'lemon') },
        { say: 'أين الشيء الذي نلبسه في أقدامنا؟', ans: by('shoe', OBJECTS), pool: OBJECTS },
        { say: 'أين الحيوان الذي يعيش في الماء؟', ans: by('fish', ANIMALS), pool: ANIMALS.filter((a) => !['frog', 'duck', 'turtle'].includes(a.en)) },
        { say: 'أين الشيء الذي يضيء في الليل؟', ans: by('moon', OBJECTS), pool: OBJECTS.filter((o) => o.en !== 'star') },
        { say: 'أين الخضار البرتقالية؟', ans: VEGGIES[0], pool: VEGGIES },
        { say: 'أين أكبر حيوان؟', ans: by('elephant', ANIMALS), pool: ANIMALS.filter((a) => ['cat', 'bee', 'frog', 'duck', 'rabbit', 'hen', 'elephant'].includes(a.en)) },
        { say: 'أين الشيء الذي نقرؤه؟', ans: by('book', OBJECTS), pool: OBJECTS },
        { say: 'أين الشيء الذي يطير في السماء؟', ans: by('plane', OBJECTS), pool: OBJECTS.filter((o) => o.en !== 'balloon') },
        { say: 'أين الشراب الذي يأتي من البقرة؟', ans: by('milk', OBJECTS), pool: OBJECTS.filter((o) => o.cat !== 'nature') },
      ];
      sample(Qs, 6).forEach((q) => R.push({ prompt: <p className="kgs-q" dir="rtl">استمع جيداً 👂</p>, speak: q.say, speakLang: 'ar', options: withDistractors(q.ans, q.pool, 6, (a, b) => a.e === b.e).map(pic), answer: q.ans.e }));
      sample(COLORS, 2).forEach((c) => R.push(colour(c, COLORS, 6)));
    }
    return R;
  };
  return <ChoiceGame make={make} api={api} />;
}
