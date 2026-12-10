// Each person's best worksheet score per lesson, saved on this device (separately for each signed-in person).
// It counts towards their progress on the grade leaderboard.
const KEY = 'lic-ws';
const keyFor = (u?: string | null) => `${KEY}:${(u || 'guest').toLowerCase()}`;

/** lesson key `${unitId}/${lessonId}` -> best percent (0–100). */
export type WsBook = Record<string, number>;

export function loadWsBook(u?: string | null): WsBook {
  try {
    const raw = JSON.parse(localStorage.getItem(keyFor(u)) || '{}');
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

const listeners = new Set<() => void>();
export function onWsChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function recordWorksheet(u: string | null | undefined, lessonKey: string, pct: number) {
  const book = loadWsBook(u);
  if ((book[lessonKey] ?? -1) >= pct) return;
  book[lessonKey] = Math.max(0, Math.min(100, Math.round(pct)));
  try {
    localStorage.setItem(keyFor(u), JSON.stringify(book));
  } catch {
    // storage blocked: the worksheet still works, the score just isn't remembered
  }
  listeners.forEach((fn) => fn());
}
