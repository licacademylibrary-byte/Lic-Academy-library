// "Every Day a New Challenge": picks the grade's word of the day and remembers each user's answers on this device.
// A new day starts at midnight Beirut time, so every student in a grade gets the same word on the same day.
import { DAILY_WORDS } from './words';

export const DAILY_GRADES = Object.keys(DAILY_WORDS).map(Number).sort((a, b) => a - b);

export interface DailyChallenge {
  day: string; // YYYY-MM-DD in Beirut
  grade: number;
  word: string;
  arabic: string;
  example: string;
  options: string[];
  answer: number;
}

/** Today's date in Beirut as YYYY-MM-DD. */
export function beirutDay(d = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Beirut', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}

/** Milliseconds until the next Beirut midnight. */
export function msToNextDay(now = new Date()): number {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Beirut', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' })
    .formatToParts(now)
    .reduce<Record<string, number>>((o, p) => (p.type === 'literal' ? o : { ...o, [p.type]: Number(p.value) }), {});
  const passed = ((parts.hour ?? 0) * 3600 + (parts.minute ?? 0) * 60 + (parts.second ?? 0)) * 1000;
  return Math.max(1000, 86_400_000 - passed);
}

const dayNumber = (day: string) => Math.floor(Date.parse(`${day}T00:00:00Z`) / 86_400_000);

/** Small deterministic shuffle so the right answer moves around but is the same for everyone that day. */
function order(seed: number): number[] {
  const a = [0, 1, 2, 3];
  let s = seed >>> 0;
  const rnd = () => {
    // mulberry32
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function challengeFor(grade: number, day = beirutDay()): DailyChallenge | null {
  const list = DAILY_WORDS[grade];
  if (!list?.length) return null;
  const n = dayNumber(day);
  const [word, arabic, right, w1, w2, w3, example] = list[((n % list.length) + list.length) % list.length];
  const meanings = [right, w1, w2, w3];
  const o = order(n * 31 + grade);
  return { day, grade, word, arabic, example, options: o.map((i) => meanings[i]), answer: o.indexOf(0) };
}

// ---- this device's answers -------------------------------------------------------------------------------

export interface DailyAnswer {
  word: string;
  choice: number;
  correct: boolean;
}
type Book = Record<string, DailyAnswer>; // key: `${day}:${grade}`

const keyOf = (u: string) => `lic-daily:${u.toLowerCase()}`;

export function loadDaily(u: string): Book {
  try {
    const raw = JSON.parse(localStorage.getItem(keyOf(u)) || '{}');
    return raw && typeof raw === 'object' ? (raw as Book) : {};
  } catch {
    return {};
  }
}

export function saveAnswer(u: string, c: DailyChallenge, choice: number): DailyAnswer {
  const book = loadDaily(u);
  const a: DailyAnswer = { word: c.word, choice, correct: choice === c.answer };
  book[`${c.day}:${c.grade}`] = a;
  try {
    localStorage.setItem(keyOf(u), JSON.stringify(book));
  } catch {
    // storage full or blocked: the answer still shows for now
  }
  window.dispatchEvent(new Event(DAILY_EVENT));
  return a;
}

export const DAILY_EVENT = 'lic-daily-change';
export function onDailyChange(fn: () => void): () => void {
  window.addEventListener(DAILY_EVENT, fn);
  return () => window.removeEventListener(DAILY_EVENT, fn);
}

/** The first day that counts in the leaderboard: the day the challenge started, or the last activity reset if later. */
export const DAILY_START = '2026-12-11';

/** For the leaderboard: right answers for this grade since the start day, out of the days since then (today included). */
export function dailyScore(u: string, grade: number, start: string, today = beirutDay()): { done: number; total: number } {
  const from = start > DAILY_START ? start : DAILY_START;
  const total = Math.max(1, dayNumber(today) - dayNumber(from) + 1);
  const done = Object.entries(loadDaily(u)).filter(([k, a]) => {
    const [d, g] = k.split(':');
    return a.correct && Number(g) === grade && d >= from && d <= today;
  }).length;
  return { done: Math.min(done, total), total };
}

/** Days in a row (ending today, or yesterday if today isn't answered yet) with the right answer for this grade. */
export function dailyStreak(u: string, grade: number, today = beirutDay()): { streak: number; correct: number; answered: number } {
  const book = loadDaily(u);
  const mine = Object.entries(book).filter(([k]) => k.endsWith(`:${grade}`));
  const correctDays = new Set(mine.filter(([, a]) => a.correct).map(([k]) => k.split(':')[0]));
  let n = dayNumber(today);
  if (!correctDays.has(today)) n -= 1;
  let streak = 0;
  for (;;) {
    const d = new Date(n * 86_400_000).toISOString().slice(0, 10);
    if (!correctDays.has(d)) break;
    streak++;
    n--;
  }
  return { streak, correct: correctDays.size, answered: mine.length };
}
