// KGS World progress for each signed-in child, saved on this device like the rest of the library
// (one record per account, nothing personal in public files): stars per activity and level, play history,
// daily challenges and the badges worked out from them.
import { today } from '../activity';

export type Level = 1 | 2 | 3; // KG1, KG2, KG3

export interface KgsRecord { best: number; plays: number; last: string }
export interface KgsBook {
  v: 1;
  games: Record<string, KgsRecord>; // key `${gameId}:${level}`
  history: Array<{ id: string; level: Level; stars: number; at: string }>;
  daily: { date: string; done: string[] };
  dailyWins: number;
}

const KEY = 'lic-kgs';
const keyFor = (u?: string | null) => `${KEY}:${(u || 'guest').toLowerCase()}`;
const empty = (): KgsBook => ({ v: 1, games: {}, history: [], daily: { date: today(), done: [] }, dailyWins: 0 });

export function loadBook(u?: string | null): KgsBook {
  try {
    const raw = JSON.parse(localStorage.getItem(keyFor(u)) || 'null');
    const b: KgsBook = raw && raw.v === 1 ? { ...empty(), ...raw } : empty();
    if (b.daily.date !== today()) b.daily = { date: today(), done: [] };
    return b;
  } catch {
    return empty();
  }
}

const listeners = new Set<() => void>();
export function onBookChange(f: () => void) {
  listeners.add(f);
  return () => {
    listeners.delete(f);
  };
}

function save(u: string | null | undefined, b: KgsBook) {
  try {
    localStorage.setItem(keyFor(u), JSON.stringify(b));
  } catch {
    /* storage blocked: the game still works, it just isn't remembered */
  }
  listeners.forEach((f) => f());
}

/** Records a finished activity. Returns what changed, for the celebration screen. */
export function recordPlay(u: string | null | undefined, id: string, level: Level, stars: number, dailyIds: string[]) {
  const b = loadBook(u);
  const k = `${id}:${level}`;
  const prev = b.games[k];
  const improved = !prev || stars > prev.best;
  b.games[k] = { best: Math.max(prev?.best ?? 0, stars), plays: (prev?.plays ?? 0) + 1, last: new Date().toISOString() };
  b.history = [{ id, level, stars, at: new Date().toISOString() }, ...b.history].slice(0, 60);
  let dailyNow = false;
  const base = id.replace(/-ar$/, ''); // the Arabic version of an activity counts for the daily challenge too
  if (dailyIds.includes(base) && !b.daily.done.includes(base)) {
    b.daily.done = [...b.daily.done, base];
    if (dailyIds.every((d) => b.daily.done.includes(d))) {
      b.dailyWins += 1;
      dailyNow = true;
    }
  }
  const before = badgesFor(loadBook(u)).filter((x) => x.earned).map((x) => x.id);
  save(u, b);
  const newBadges = badgesFor(b).filter((x) => x.earned && !before.includes(x.id));
  return { improved, dailyComplete: dailyNow, newBadges };
}

export function bestStars(b: KgsBook, id: string, level?: Level) {
  if (level) return b.games[`${id}:${level}`]?.best ?? 0;
  return Math.max(0, ...([1, 2, 3] as Level[]).map((l) => b.games[`${id}:${l}`]?.best ?? 0));
}
export const totalStars = (b: KgsBook) => Object.values(b.games).reduce((n, r) => n + r.best, 0);
export const playedIds = (b: KgsBook) => new Set(Object.keys(b.games).map((k) => k.split(':')[0].replace(/-ar$/, '')));

/** Three activities for today, the same for everyone on the same day. */
export function dailyChallenge(ids: string[], date = today()): string[] {
  let h = 0;
  for (const c of date) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const pool = [...ids];
  const out: string[] = [];
  while (out.length < 3 && pool.length) {
    h = (h * 1103515245 + 12345) >>> 0;
    out.push(pool.splice(h % pool.length, 1)[0]);
  }
  return out;
}

export interface KgsBadge { id: string; emoji: string; title: string; titleAr: string; detail: string; have: number; need: number; earned: boolean }

/** Categories are filled in by the world (which games belong to which group). */
export let CATEGORY_GAMES: Record<string, string[]> = {};
export function setCategories(c: Record<string, string[]>) {
  CATEGORY_GAMES = c;
}

export function badgesFor(b: KgsBook): KgsBadge[] {
  const stars = totalStars(b);
  const played = playedIds(b);
  const perfectGames = new Set(Object.entries(b.games).filter(([, r]) => r.best >= 3).map(([k]) => k.split(':')[0].replace(/-ar$/, '')));
  const cat = (c: string) => (CATEGORY_GAMES[c] ?? []).filter((g) => played.has(g)).length;
  const catNeed = (c: string) => Math.max(1, (CATEGORY_GAMES[c] ?? []).length);
  const list: Array<Omit<KgsBadge, 'earned'>> = [
    { id: 'first', emoji: '🚀', title: 'First Steps', titleAr: 'الخطوة الأولى', detail: 'Play your first activity', have: played.size, need: 1 },
    { id: 'stars10', emoji: '⭐', title: 'Star Collector', titleAr: 'جامع النجوم', detail: 'Collect 10 stars', have: stars, need: 10 },
    { id: 'stars30', emoji: '🌟', title: 'Super Star', titleAr: 'نجم خارق', detail: 'Collect 30 stars', have: stars, need: 30 },
    { id: 'stars75', emoji: '💫', title: 'Star Champion', titleAr: 'بطل النجوم', detail: 'Collect 75 stars', have: stars, need: 75 },
    { id: 'perfect', emoji: '🏅', title: 'Perfect!', titleAr: 'ممتاز!', detail: 'Win 3 stars in an activity', have: perfectGames.size, need: 1 },
    { id: 'perfect5', emoji: '🥇', title: 'Shining Five', titleAr: 'الخمسة اللامعة', detail: 'Win 3 stars in 5 activities', have: perfectGames.size, need: 5 },
    { id: 'explorer', emoji: '🧭', title: 'Explorer', titleAr: 'المستكشف', detail: 'Play 8 different activities', have: played.size, need: 8 },
    { id: 'world', emoji: '🌈', title: 'World Traveller', titleAr: 'رحّالة العالم', detail: 'Play all 16 activities', have: played.size, need: 16 },
    { id: 'english', emoji: '🔤', title: 'Word Wizard', titleAr: 'ساحر الكلمات', detail: 'Play every English activity', have: cat('english'), need: catNeed('english') },
    { id: 'math', emoji: '🔢', title: 'Math Hero', titleAr: 'بطل الرياضيات', detail: 'Play every Math activity', have: cat('math'), need: catNeed('math') },
    { id: 'brain', emoji: '🧠', title: 'Brain Boss', titleAr: 'العقل الذكي', detail: 'Play every Brain activity', have: cat('brain'), need: catNeed('brain') },
    { id: 'science', emoji: '🔬', title: 'Young Scientist', titleAr: 'العالِم الصغير', detail: 'Play Little Scientists', have: cat('science'), need: catNeed('science') },
    { id: 'creative', emoji: '🎨', title: 'Little Artist', titleAr: 'الفنان الصغير', detail: 'Play every Creativity activity', have: cat('creative'), need: catNeed('creative') },
    { id: 'life', emoji: '🦸', title: 'Life Hero', titleAr: 'بطل الحياة', detail: 'Play every Life Skills activity', have: cat('life'), need: catNeed('life') },
    { id: 'daily', emoji: '📅', title: 'Daily Champion', titleAr: 'بطل اليوم', detail: 'Finish a daily challenge', have: b.dailyWins, need: 1 },
    { id: 'daily3', emoji: '🏆', title: 'Super Week', titleAr: 'أسبوع رائع', detail: 'Finish 3 daily challenges', have: b.dailyWins, need: 3 },
  ];
  return list.map((x) => ({ ...x, have: Math.min(x.have, x.need), earned: x.have >= x.need }));
}
