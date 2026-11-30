// Picture words for the KGS games: emoji pictures (no image downloads) with English and Arabic names.

export interface Pic { e: string; en: string; ar: string; cat: 'animal' | 'fruit' | 'veg' | 'object' | 'food' | 'nature' | 'vehicle' | 'clothes' }

export const ANIMALS: Pic[] = [
  { e: '🐱', en: 'cat', ar: 'قطة', cat: 'animal' }, { e: '🐶', en: 'dog', ar: 'كلب', cat: 'animal' },
  { e: '🐮', en: 'cow', ar: 'بقرة', cat: 'animal' }, { e: '🐷', en: 'pig', ar: 'خنزير', cat: 'animal' },
  { e: '🐔', en: 'hen', ar: 'دجاجة', cat: 'animal' }, { e: '🐟', en: 'fish', ar: 'سمكة', cat: 'animal' },
  { e: '🦁', en: 'lion', ar: 'أسد', cat: 'animal' }, { e: '🐘', en: 'elephant', ar: 'فيل', cat: 'animal' },
  { e: '🐸', en: 'frog', ar: 'ضفدع', cat: 'animal' }, { e: '🐰', en: 'rabbit', ar: 'أرنب', cat: 'animal' },
  { e: '🦆', en: 'duck', ar: 'بطة', cat: 'animal' }, { e: '🐻', en: 'bear', ar: 'دب', cat: 'animal' },
  { e: '🐵', en: 'monkey', ar: 'قرد', cat: 'animal' }, { e: '🐴', en: 'horse', ar: 'حصان', cat: 'animal' },
  { e: '🐑', en: 'sheep', ar: 'خروف', cat: 'animal' }, { e: '🦒', en: 'giraffe', ar: 'زرافة', cat: 'animal' },
  { e: '🐢', en: 'turtle', ar: 'سلحفاة', cat: 'animal' }, { e: '🐝', en: 'bee', ar: 'نحلة', cat: 'animal' },
];
export const FRUITS: Pic[] = [
  { e: '🍎', en: 'apple', ar: 'تفاحة', cat: 'fruit' }, { e: '🍌', en: 'banana', ar: 'موزة', cat: 'fruit' },
  { e: '🍊', en: 'orange', ar: 'برتقالة', cat: 'fruit' }, { e: '🍇', en: 'grapes', ar: 'عنب', cat: 'fruit' },
  { e: '🍓', en: 'strawberry', ar: 'فراولة', cat: 'fruit' }, { e: '🍉', en: 'watermelon', ar: 'بطيخ', cat: 'fruit' },
  { e: '🍐', en: 'pear', ar: 'إجاصة', cat: 'fruit' }, { e: '🍋', en: 'lemon', ar: 'ليمونة', cat: 'fruit' },
  { e: '🍒', en: 'cherries', ar: 'كرز', cat: 'fruit' }, { e: '🍍', en: 'pineapple', ar: 'أناناس', cat: 'fruit' },
];
export const VEGGIES: Pic[] = [
  { e: '🥕', en: 'carrot', ar: 'جزرة', cat: 'veg' }, { e: '🍅', en: 'tomato', ar: 'بندورة', cat: 'veg' },
  { e: '🥒', en: 'cucumber', ar: 'خيارة', cat: 'veg' }, { e: '🌽', en: 'corn', ar: 'ذرة', cat: 'veg' },
  { e: '🥔', en: 'potato', ar: 'بطاطا', cat: 'veg' }, { e: '🥦', en: 'broccoli', ar: 'بروكلي', cat: 'veg' },
  { e: '🧅', en: 'onion', ar: 'بصلة', cat: 'veg' }, { e: '🫑', en: 'pepper', ar: 'فليفلة', cat: 'veg' },
];
export const OBJECTS: Pic[] = [
  { e: '⚽', en: 'ball', ar: 'كرة', cat: 'object' }, { e: '🚗', en: 'car', ar: 'سيارة', cat: 'vehicle' },
  { e: '🚌', en: 'bus', ar: 'باص', cat: 'vehicle' }, { e: '✈️', en: 'plane', ar: 'طائرة', cat: 'vehicle' },
  { e: '🚲', en: 'bike', ar: 'دراجة', cat: 'vehicle' }, { e: '🏠', en: 'house', ar: 'بيت', cat: 'object' },
  { e: '📚', en: 'book', ar: 'كتاب', cat: 'object' }, { e: '✏️', en: 'pencil', ar: 'قلم', cat: 'object' },
  { e: '☀️', en: 'sun', ar: 'شمس', cat: 'nature' }, { e: '🌙', en: 'moon', ar: 'قمر', cat: 'nature' },
  { e: '⭐', en: 'star', ar: 'نجمة', cat: 'nature' }, { e: '🌳', en: 'tree', ar: 'شجرة', cat: 'nature' },
  { e: '🌸', en: 'flower', ar: 'زهرة', cat: 'nature' }, { e: '☂️', en: 'umbrella', ar: 'مظلة', cat: 'object' },
  { e: '🎈', en: 'balloon', ar: 'بالون', cat: 'object' }, { e: '🔑', en: 'key', ar: 'مفتاح', cat: 'object' },
  { e: '🛏️', en: 'bed', ar: 'سرير', cat: 'object' }, { e: '🥛', en: 'milk', ar: 'حليب', cat: 'food' },
  { e: '🍞', en: 'bread', ar: 'خبز', cat: 'food' }, { e: '🥚', en: 'egg', ar: 'بيضة', cat: 'food' },
  { e: '🎂', en: 'cake', ar: 'كعكة', cat: 'food' }, { e: '👟', en: 'shoe', ar: 'حذاء', cat: 'clothes' },
  { e: '🧢', en: 'cap', ar: 'قبعة', cat: 'clothes' }, { e: '⌚', en: 'watch', ar: 'ساعة', cat: 'object' },
];
export const ALL_PICS: Pic[] = [...ANIMALS, ...FRUITS, ...VEGGIES, ...OBJECTS];

export const COLORS = [
  { id: 'red', en: 'red', ar: 'أحمر', hex: '#ef4444' },
  { id: 'blue', en: 'blue', ar: 'أزرق', hex: '#3b82f6' },
  { id: 'yellow', en: 'yellow', ar: 'أصفر', hex: '#facc15' },
  { id: 'green', en: 'green', ar: 'أخضر', hex: '#22c55e' },
  { id: 'orange', en: 'orange', ar: 'برتقالي', hex: '#f97316' },
  { id: 'purple', en: 'purple', ar: 'بنفسجي', hex: '#a855f7' },
  { id: 'pink', en: 'pink', ar: 'زهري', hex: '#ec4899' },
  { id: 'brown', en: 'brown', ar: 'بني', hex: '#92400e' },
] as const;
export type ColorId = (typeof COLORS)[number]['id'];
export const color = (id: string) => COLORS.find((c) => c.id === id)!;

/** A letter and a picture that starts with it (English). */
export const LETTER_PICS: Record<string, { e: string; w: string }> = {
  A: { e: '🍎', w: 'apple' }, B: { e: '⚽', w: 'ball' }, C: { e: '🐱', w: 'cat' }, D: { e: '🐶', w: 'dog' },
  E: { e: '🥚', w: 'egg' }, F: { e: '🐟', w: 'fish' }, G: { e: '🍇', w: 'grapes' }, H: { e: '🏠', w: 'house' },
  I: { e: '🍦', w: 'ice cream' }, J: { e: '🧃', w: 'juice' }, K: { e: '🔑', w: 'key' }, L: { e: '🦁', w: 'lion' },
  M: { e: '🐵', w: 'monkey' }, N: { e: '🪺', w: 'nest' }, O: { e: '🍊', w: 'orange' }, P: { e: '🐷', w: 'pig' },
  Q: { e: '👑', w: 'queen' }, R: { e: '🐰', w: 'rabbit' }, S: { e: '☀️', w: 'sun' }, T: { e: '🌳', w: 'tree' },
  U: { e: '☂️', w: 'umbrella' }, V: { e: '🎻', w: 'violin' }, W: { e: '🍉', w: 'watermelon' }, X: { e: '🦊', w: 'fox' },
  Y: { e: '🪀', w: 'yo-yo' }, Z: { e: '🦓', w: 'zebra' },
};
export const LETTERS = Object.keys(LETTER_PICS);
// X has no easy first-letter picture; "fox" ends in x. Skip it in first-letter rounds.
export const FIRST_LETTERS = LETTERS.filter((l) => l !== 'X');

/** Simple words for spelling, by length. */
export const WORDS: Array<{ w: string; e: string; ar: string }> = [
  { w: 'cat', e: '🐱', ar: 'قطة' }, { w: 'dog', e: '🐶', ar: 'كلب' }, { w: 'sun', e: '☀️', ar: 'شمس' },
  { w: 'bus', e: '🚌', ar: 'باص' }, { w: 'pig', e: '🐷', ar: 'خنزير' }, { w: 'hen', e: '🐔', ar: 'دجاجة' },
  { w: 'cup', e: '🥤', ar: 'كوب' }, { w: 'bed', e: '🛏️', ar: 'سرير' }, { w: 'egg', e: '🥚', ar: 'بيضة' },
  { w: 'car', e: '🚗', ar: 'سيارة' }, { w: 'cow', e: '🐮', ar: 'بقرة' }, { w: 'bee', e: '🐝', ar: 'نحلة' },
  { w: 'fish', e: '🐟', ar: 'سمكة' }, { w: 'frog', e: '🐸', ar: 'ضفدع' }, { w: 'duck', e: '🦆', ar: 'بطة' },
  { w: 'cake', e: '🎂', ar: 'كعكة' }, { w: 'star', e: '⭐', ar: 'نجمة' }, { w: 'tree', e: '🌳', ar: 'شجرة' },
  { w: 'book', e: '📚', ar: 'كتاب' }, { w: 'moon', e: '🌙', ar: 'قمر' }, { w: 'ball', e: '⚽', ar: 'كرة' },
  { w: 'lion', e: '🦁', ar: 'أسد' }, { w: 'apple', e: '🍎', ar: 'تفاحة' }, { w: 'house', e: '🏠', ar: 'بيت' },
  { w: 'horse', e: '🐴', ar: 'حصان' }, { w: 'bread', e: '🍞', ar: 'خبز' }, { w: 'sheep', e: '🐑', ar: 'خروف' },
  { w: 'grapes', e: '🍇', ar: 'عنب' }, { w: 'flower', e: '🌸', ar: 'زهرة' }, { w: 'banana', e: '🍌', ar: 'موزة' },
];

export const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
export const AR_NUMBERS = ['صفر', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'];

// ---------- small helpers ----------
export const rand = (n: number) => Math.floor(Math.random() * n);
export const pick = <T,>(a: readonly T[]): T => a[rand(a.length)];
export function shuffle<T>(a: readonly T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
export const sample = <T,>(a: readonly T[], n: number): T[] => shuffle(a).slice(0, n);
/** n options: the answer plus distinct distractors, shuffled. */
export function withDistractors<T>(answer: T, pool: readonly T[], n: number, same: (a: T, b: T) => boolean = (a, b) => a === b): T[] {
  const others = shuffle(pool.filter((x) => !same(x, answer))).slice(0, n - 1);
  return shuffle([answer, ...others]);
}
