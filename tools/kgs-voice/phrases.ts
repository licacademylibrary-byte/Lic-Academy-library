// Lists every sentence the KGS World narrator can say, built from the games' own data, so a fixed voice can be
// recorded for each one. Run: npx tsx tools/kgs-voice/phrases.ts  (writes tools/kgs-voice/phrases.json + .txt lists)
import fs from 'node:fs';
import path from 'node:path';
import { FIRST_LETTERS, LETTERS, LETTER_PICS, ANIMALS, FRUITS, VEGGIES, OBJECTS, COLORS, WORDS, NUMBER_WORDS } from '../../src/kgs/data';
import { SHAPE_NAMES } from '../../src/kgs/kit';
import { GAMES } from '../../src/kgs/games';
import { MEALS } from '../../src/kgs/games/math';
import { SCENES, STORIES, HUNT_ITEMS } from '../../src/kgs/games/brain';
import { FLOATERS, WEATHER, SENSE_Q, MIXES, PAINTS } from '../../src/kgs/games/science';
import { AR_LETTERS } from '../../src/kgs/games/arabic';
import { tashkeel } from './arTashkeel';
import { CLOTHES, TEMP, WNAME, SHOP, COINS, FEEL, SITUATIONS, RESPONSES } from '../../src/kgs/games/life';

type Line = { key: string; say: string; section: string };
const out: Line[] = [];
const seen = new Set<string>();
let section = '';
const sec = (s: string) => (section = s);
/** key = the exact text the code speaks; say = what the narrator should read (usually the same). */
const add = (key: string, say = key) => {
  if (seen.has(key)) return;
  seen.add(key);
  out.push({ key, say, section });
};
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, k) => a + k);
const read = (f: string) => fs.readFileSync(path.join('src/kgs/games', f), 'utf8');

// ---------- General ----------
sec('General');
GAMES.forEach((g) => ([1, 2, 3] as const).forEach((l) => add(g.howTo[l].en)));
[1, 2, 3].forEach((s) => add(`Hooray! You won ${s} star${s > 1 ? 's' : ''}!`));
add("Let's play!");
range(0, 20).forEach((n) => add(String(n)));

// ---------- 1 Alphabet ----------
sec('1 · Alphabet Adventure');
LETTERS.forEach((L) => add(L.toLowerCase(), `${L}.`)); // letter names (also said by Word Builder tiles)
LETTERS.slice(0, 12).forEach((L) => add(`Find the letter ${L}`));
FIRST_LETTERS.slice(0, 10).forEach((L) => add(`${L} is for… which picture?`, `${L} is for... which picture?`)); // (no longer used: KG1 is letters only)
add('Find the same letter');
['L', 'T', 'O', 'C', 'I', 'V'].forEach((T) => add(`Trace the letter ${T} with your finger`));
LETTERS.forEach((L) => add(`Find the small letter for big ${L}`));
FIRST_LETTERS.forEach((L) => { const w = LETTER_PICS[L].w; add(`${w}. ${w} starts with which letter?`); add(`${w} starts with…`, `${w} starts with...`); add(w); });
['a', 'b', 'c', 'd', 'e', 'm', 'n', 's'].forEach((T) => add(`Trace the small letter ${T}`, `Trace the small letter ${T.toUpperCase()}`));
['b', 'd', 'p', 'q', 'm', 'n', 'w', 'u', 'i', 'l', 'j', 't'].forEach((t) => add(`Find small ${t}`, `Find small ${t.toUpperCase()}`));
add('Which letter is missing?');
add('What is the first letter of this picture?');
['cat', 'sun', 'dog', 'bus', 'pen', 'hat'].forEach((W) => add(`Trace the word ${W}`));
LETTERS.forEach((L) => add(`Find big ${L}`));

// ---------- 2 Word Builder ----------
sec('2 · Word Builder');
WORDS.forEach((w) => { add(w.w); add(`${w.w}. Which letter is missing?`); add(`Build the word ${w.w}`); add(`Which spelling of ${w.w} is right?`); });
add('Read the word. Which picture is it?');
add('Read the word by yourself. Which picture is it?');

// ---------- 3 Listen and Choose ----------
sec('3 · Listen and Choose');
[...ANIMALS, ...FRUITS, ...VEGGIES, ...OBJECTS].forEach((p) => add(`Find the ${p.en}`));
COLORS.forEach((c) => add(`Find ${c.en}`));
[...read('english.tsx').matchAll(/\{ say: '([^']+)'/g)].forEach((m) => add(m[1]));

// ---------- 4 Counting Mission ----------
sec('4 · Counting Mission');
add('How many can you count?');
add('Which number is missing?');
MEALS.forEach((m) => range(1, 12).forEach((n) => { add(`Give the ${m.name} ${NUMBER_WORDS[n] ?? n} ${m.foods}`); add(`Yum! ${n} ${m.foods}. Thank you!`); }));
range(1, 12).forEach((n) => { add(`I want ${n}. That is not enough!`); add(`Too many! I want ${n}.`); });
[2, 5, 10].forEach((b) => add(`Count by ${b}s. Which number is missing?`));
add('Count backwards. Which number is missing?');

// ---------- 5 Number Adventure ----------
sec('5 · Number Adventure');
range(1, 20).forEach((n) => add(`Find number ${n}`));
add('Which group has more?');
add('What comes next?');
add('Which number is bigger?');
add('Which number is smaller?');
range(1, 5).forEach((a) => range(1, 4).forEach((b) => add(`${a} plus ${b} equals?`)));
range(4, 9).forEach((a) => range(1, a - 1).forEach((b) => add(`${a} take away ${b} equals?`)));
add('Greater than, less than, or equal?');
range(5, 18).forEach((n) => { add(`What number comes just before ${n}?`); add(`What number comes just after ${n}?`); });

// ---------- 6 Shapes ----------
sec('6 · Shape and Color Sorter');
const four = ['red', 'blue', 'yellow', 'green'];
four.forEach((a) => four.forEach((b) => a !== b && add(`Put the ${a} shapes and the ${b} shapes in their boxes`)));
Object.values(SHAPE_NAMES).forEach((s) => add(`Find the ${s.en}`));
COLORS.slice(0, 4).forEach((c) => add(`Which shape is ${c.en}?`));
add('Put every shape in the box with the same shape');
add('Now sort them by colour');
add('Sort carefully. The shape and the colour must both match. Everything else goes in the last box.');
add('How many sides does this shape have?');
add('Look at the pattern. What comes next?');
// said when a shape lands in its box
COLORS.forEach((c) => add(c.id));
Object.values(SHAPE_NAMES).forEach((s) => add(s.en));
['red triangles', 'blue circles', 'yellow squares', 'everything else'].forEach((x) => add(x));

// ---------- 7 Memory ----------
sec('7 · Memory Challenge');
[2, 3, 4, 6, 8, 10].forEach((n) => add(`Find ${n} pairs`));

// ---------- 8 Puzzle ----------
sec('8 · Puzzle World');
Object.values(SCENES).forEach((s) => { add(`Put ${s.name} back together`); add(`You finished ${s.name}!`); });

// ---------- 9 What Happens Next ----------
sec('9 · What Happens Next?');
STORIES.forEach((st) => {
  ['Put the pictures in order.', 'Put all the steps in order.', 'Put the steps in order.'].forEach((t) => add(`${st.name}. ${t}`));
  const s = st.steps;
  const sets = [s.length <= 3 ? s : [s[0], s[Math.floor(s.length / 2)], s[s.length - 1]], s.length <= 4 ? s : s.slice(0, 4), s];
  sets.forEach((x) => add(x.map((y) => y.t).join(', then ')));
  range(1, s.length - 1).forEach((k) => add(`${s.slice(0, k).map((x) => x.t).join(', then ')}. What happens next?`));
});

// ---------- 10 Treasure Hunt ----------
sec('10 · Treasure Hunt');
HUNT_ITEMS.forEach((h) => add(`Find the ${h.n}`));
[...read('brain.tsx').matchAll(/text: '([^']+)'/g)].forEach((m) => m[1] !== 'Find this!' && add(m[1]));
range(1, 4).forEach((a) => range(1, 4).forEach((b) => add(`Find the number that is ${a} + ${b}`, `Find the number that is ${a} plus ${b}`)));
range(5, 8).forEach((n) => add(`Find the number that comes after ${n}`));

// ---------- 11 Little Scientists ----------
sec('11 · Little Scientists');
['Float or sink? Make a guess!', 'Help the seed grow. Give it water and sun.', 'Grow a flower. Give it only what plants need.', 'Move the sun across the sky. See what happens.', 'Mix two paints to make a new colour.'].forEach((x) => add(x));
FLOATERS.forEach((f) => { add(`Look! The ${f.n} ${f.f ? 'floats' : 'sinks'}.`); add(`Yes! The ${f.n} ${f.f ? 'floats' : 'sinks'}.`); });
['candy', 'television', 'darkness'].forEach((x) => add(`Plants don't need ${x}!`));
add('Your flower is blooming! Plants need water, sunlight and soil.');
['Glug glug!', 'Warm sunshine!', 'Good soil!', "It's daytime. The sun is up!", "It's night time. Look at the moon and stars!"].forEach((x) => add(x));
const wl = (id: string) => WEATHER.find((x) => x.id === id)!.t.toLowerCase();
const temps: Record<string, number> = { snowy: -2, sunny: 30, rainy: 14, windy: 18 };
['sunny', 'rainy', 'snowy', 'windy'].forEach((g) => {
  add(`Make it ${wl(g)}!`);
  add(`The thermometer says ${temps[g]}°C${g === 'windy' ? ' and the trees are bending' : ''}. Make that weather!`, `The thermometer says ${temps[g]} degrees${g === 'windy' ? ' and the trees are bending' : ''}. Make that weather!`);
});
['Make the weather that needs an umbrella!', 'Make weather for building a snowman!', 'Make weather for the beach!', 'Make weather for flying a kite!'].forEach((x) => add(x));
WEATHER.forEach((w) => add(`${w.t}!`));
const paints = Object.keys(PAINTS);
const mixName = (a: string, b: string) => (a === b ? a : MIXES[[a, b].sort().join('+')]?.name);
paints.forEach((a) => paints.forEach((b) => { const n = mixName(a, b); if (n) add(`${a} and ${b} make ${n}!`); }));
['orange', 'green', 'purple', 'pink'].forEach((g) => add(`Now make ${g}`));
SENSE_Q.forEach((q) => add(`Which sense do you use for ${q.q}?`));

// ---------- 12 Artist ----------
sec('12 · Little Artists Studio');
range(1, 5).forEach((n) => add(`This part is number ${n}`));

// ---------- 13 Music ----------
sec('13 · Music Playground');
['Play the xylophone. Tap the coloured bars!', 'Watch the lights, then copy me!', 'Play the song. Tap the shining bar each time.', 'Play the whole first part of the song.', 'You played Twinkle Twinkle Little Star!'].forEach((x) => add(x));

// ---------- 14 Dress ----------
sec('14 · Dress for the Weather');
(['sunny', 'rainy', 'snowy', 'windy'] as const).forEach((w) => {
  add(`It is ${w}. What should you wear?`);
  add(`It is ${w}. Put on the right clothes, then press ready.`);
  add(`Look at the weather and the thermometer: ${TEMP[w]} degrees. Wear everything you need, and nothing you don't.`);
  add(`Perfect! You are ready for ${WNAME[w]} weather.`);
});
CLOTHES.forEach((c) => add(`Hmm, you don't need ${c.t.toLowerCase()} today.`));
add('Something is still missing!');

// ---------- 15 Supermarket ----------
sec('15 · Little Supermarket');
['Here is your shopping list. Put everything in the basket.', 'Thank you for shopping!', 'Check your list again!', 'How many are in the basket?', 'Pay for your shopping. Give exactly the right coins.', 'Exactly right!', 'Not enough coins yet!', 'That is too many coins!', 'Which one costs more?'].forEach((x) => add(x));
SHOP.forEach((p) => add(`${p.en}. Is it a fruit or a vegetable?`));
COINS.forEach((c) => add(`Which coin is worth ${c}?`));

// ---------- 16 Emotions ----------
sec('16 · Emotions Detective');
FEEL.forEach((f) => add(`Find the ${f.id} face`));
add('Find the face that feels the same');
SITUATIONS.forEach((s) => { add(`${s.t} How do you feel?`); add(`${s.t} How would you feel?`); });
RESPONSES.forEach((r) => add(r.q));
add('Read the words. How does this face feel?');

// ---------- Arabic ----------
const ar: Line[] = [];
GAMES.forEach((g) => ([1, 2, 3] as const).forEach((l) => ar.push({ key: g.howTo[l].ar, say: g.howTo[l].ar, section: `${g.n} · ${g.title}` })));
['نجمة واحدة', 'نجمتين', 'ثلاث نجوم'].forEach((s) => ar.push({ key: `أحسنت! ربحت ${s}`, say: `أحسنت! ربحت ${s}`, section: 'عام' }));
ar.push({ key: 'هيا نلعب!', say: 'هيا نلعب!', section: 'عام' });
const arSeen = new Set(ar.map((x) => x.key));
const addAr = (key: string, section: string) => { if (!arSeen.has(key)) { arSeen.add(key); ar.push({ key, say: key, section }); } };
// Arabic letters game
const A1 = 'مغامرة الحروف';
addAr('جد الحرف نفسه', A1);
AR_LETTERS.forEach((x) => { addAr(x.name, A1); addAr(`أين حرف ${x.name}؟`, A1); addAr(`أين حرف ${x.name}؟ انتبه إلى النقاط`, A1); addAr(`حرف ${x.name}. أيّ صورة تبدأ بحرف ${x.name}؟`, A1); addAr(`${x.w}. بأيّ حرف تبدأ؟`, A1); addAr(`${x.w}. ما الحرف الأول الناقص؟`, A1); addAr(`أيّ كلمة تبدأ بحرف ${x.name}؟`, A1); addAr(`تتبّع حرف ${x.name} بإصبعك`, A1); });
addAr('تاء مربوطة', A1);
addAr('ما الحرف الناقص؟', A1);
['باب', 'قلم', 'دب', 'يد', 'بيت'].forEach((w) => addAr(`تتبّع كلمة ${w} بإصبعك`, A1));
// Arabic words game
const A2 = 'بنّاء الكلمات';

const arWords = [...fs.readFileSync('src/kgs/games/arabic.tsx', 'utf8').matchAll(/\{ w: '([^']+)', e: '[^']+' \}/g)].map((m) => m[1]).filter((w) => !AR_LETTERS.some((x) => x.w === w && false));
const builderWords = arWords.slice(0, arWords.length);
builderWords.forEach((w) => { addAr(w, A2); addAr(`ركّب كلمة ${w}`, A2); addAr(`${w}. ما الحرف الناقص؟`, A2); addAr(`أيّ كتابة لكلمة ${w} صحيحة؟`, A2); });
['اقرأ الكلمة. أيّ صورة هي؟', 'اقرأ الكلمة وحدك. أيّ صورة هي؟'].forEach((x) => addAr(x, A2));
// Arabic listening game
const A3 = 'استمع واختر';
[...ANIMALS, ...FRUITS, ...VEGGIES, ...OBJECTS].forEach((p) => addAr(`أين ${p.ar}؟`, A3));
COLORS.forEach((c) => addAr(`أين اللون ${c.ar}؟`, A3));
[...fs.readFileSync('src/kgs/games/arabic.tsx', 'utf8').matchAll(/\{ say: '([^']+)'/g)].forEach((m) => addAr(m[1], A3));

// ---------- write ----------
const dir = 'tools/kgs-voice';
// Ids stay tied to the recordings: a sentence that already has a clip keeps that clip's file name as its id (so
// install_clips.py can never pair a sentence with another sentence's audio); new sentences get the next free number.
const manifestPath = path.join(dir, '..', '..', 'public', 'kgs-voice', 'manifest.json');
const recorded: Record<'en' | 'ar', Record<string, string>> = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : { en: {}, ar: {} };
function stableIds<T extends { key: string }>(lang: 'en' | 'ar', lines: T[], width: number) {
  const have = recorded[lang] ?? {};
  const used = new Set(Object.values(have).map((f) => f.replace(/\.[a-z0-9]+$/, '')));
  let n = Math.max(0, ...[...used].map((id) => Number(id.slice(3).replace(/\D.*$/, '')) || 0));
  return lines.map((l) => {
    const f = have[l.key];
    const id = f ? f.replace(/\.[a-z0-9]+$/, '') : `${lang}-${String(++n).padStart(width, '0')}`;
    return { id, ...l };
  });
}
const en = stableIds('en', out, 4);
// The narrator reads fully vowelled Arabic (تشكيل); keys stay as the games show them.
const arx = stableIds('ar', ar.map((l) => ({ ...l, say: tashkeel(l.key) })), 3);
fs.writeFileSync(path.join(dir, 'phrases.json'), JSON.stringify({ en, ar: arx }, null, 1));
const txt = (list: typeof en) => {
  let cur = '';
  const lines: string[] = [];
  list.forEach((l) => {
    if (l.section !== cur) { cur = l.section; lines.push('', `### ${cur}`); }
    lines.push(`${l.id}\t${l.say}`);
  });
  return lines.join('\n').trim() + '\n';
};
fs.writeFileSync(path.join(dir, 'KGS_Narrator_English.txt'), txt(en));
fs.writeFileSync(path.join(dir, 'KGS_Narrator_Arabic.txt'), txt(arx));
console.log(`${en.length} English lines, ${arx.length} Arabic lines`);
