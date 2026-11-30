// Each person's real reading/watching activity, saved on this device (separately for each signed-in person):
// what they opened and where they stopped, watch time, favourites, the days they were active, and their daily goal.
// Nothing here is invented: every number on the dashboard is counted from these records.

export interface OpenedItem {
  id: string;
  at: string; // ISO time last opened
  pos: number; // seconds reached (videos)
}

export interface Activity {
  v: 1;
  opened: OpenedItem[]; // most recent first
  favorites: string[];
  seconds: Record<string, number>; // time spent watching each video
  days: string[]; // local dates (YYYY-MM-DD) with activity
  finishedOn: Record<string, string>; // video id -> local date it was finished
  dailyGoal: number; // stories to finish per day
}

const KEY = 'lic-activity';
const keyFor = (u?: string | null) => `${KEY}:${(u || 'guest').toLowerCase()}`;
const empty = (): Activity => ({ v: 1, opened: [], favorites: [], seconds: {}, days: [], finishedOn: {}, dailyGoal: 1 });

export function today(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function loadActivity(u?: string | null): Activity {
  try {
    const raw = JSON.parse(localStorage.getItem(keyFor(u)) || 'null');
    return raw && raw.v === 1 ? { ...empty(), ...raw } : empty();
  } catch {
    return empty();
  }
}

const listeners = new Set<() => void>();
/** Re-render on any activity change (used by favourite buttons that appear in several places). */
export function onActivityChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function update(u: string | null | undefined, change: (a: Activity) => void) {
  const a = loadActivity(u);
  change(a);
  try {
    localStorage.setItem(keyFor(u), JSON.stringify(a));
  } catch {
    // storage full or blocked: activity just isn't remembered
  }
  listeners.forEach((fn) => fn());
}

function markDay(a: Activity) {
  const t = today();
  if (!a.days.includes(t)) a.days = [...a.days, t].slice(-400);
}

export function recordOpen(u: string | null | undefined, id: string) {
  update(u, (a) => {
    const prev = a.opened.find((o) => o.id === id);
    a.opened = [{ id, at: new Date().toISOString(), pos: prev?.pos ?? 0 }, ...a.opened.filter((o) => o.id !== id)].slice(0, 40);
    markDay(a);
  });
}

/** Adds watch time and remembers how far into the video the person got. */
export function recordWatch(u: string | null | undefined, id: string, addSeconds: number, pos: number) {
  update(u, (a) => {
    if (addSeconds > 0) {
      a.seconds[id] = Math.round((a.seconds[id] ?? 0) + addSeconds);
      markDay(a);
    }
    const item = a.opened.find((o) => o.id === id);
    if (item) item.pos = Math.max(0, Math.round(pos));
  });
}

export function recordFinished(u: string | null | undefined, id: string) {
  update(u, (a) => {
    if (!a.finishedOn[id]) a.finishedOn[id] = today();
    markDay(a);
  });
}

export function recordQuizDay(u: string | null | undefined) {
  update(u, markDay);
}

export function isFavorite(u: string | null | undefined, id: string): boolean {
  return loadActivity(u).favorites.includes(id);
}

export function toggleFavorite(u: string | null | undefined, id: string): boolean {
  let now = false;
  update(u, (a) => {
    now = !a.favorites.includes(id);
    a.favorites = now ? [id, ...a.favorites] : a.favorites.filter((f) => f !== id);
  });
  return now;
}

export function setDailyGoal(u: string | null | undefined, n: number) {
  update(u, (a) => {
    a.dailyGoal = Math.min(5, Math.max(1, Math.round(n)));
  });
}

/** Consecutive active days ending today (or yesterday, so a streak isn't lost before today's story). */
export function streak(a: Activity): number {
  const set = new Set(a.days);
  const d = new Date();
  if (!set.has(today(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(today(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function totalSeconds(a: Activity): number {
  return Object.values(a.seconds).reduce((s, n) => s + n, 0);
}

export function finishedToday(a: Activity): number {
  const t = today();
  return Object.values(a.finishedOn).filter((d) => d === t).length;
}
