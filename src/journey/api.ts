// Journey results live in the marks sheet's script (tab "Journey"), which is the judge: it refuses a second try at a
// level, a level whose previous level isn't finished, and a second level on the same day (Beirut time).
// A copy is kept on the device so the map shows at once and a result is never lost while offline.
import { loadConfig } from '../quizzes';
import type { UserAccount } from '../types';
import { beirutToday } from '../winners';

export interface LevelResult { level: number; key: string; score: number; day: string }
export interface JourneyRow { username: string; name: string; grade: number; percent: number; passed: number; done: number }

const g = globalThis as { __licRetellKey?: string; __licReadOnly?: boolean };

function auth(user: UserAccount): Record<string, string> | null {
  const key = g.__licRetellKey;
  if (!key || user.grade === null || user.grade === undefined) return null;
  return { username: user.username.toLowerCase(), grade: String(user.grade), key };
}

const localKey = (u: UserAccount) => `lic-journey:${u.username.toLowerCase()}`;
export function localResults(user: UserAccount): LevelResult[] {
  try {
    const v = JSON.parse(localStorage.getItem(localKey(user)) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
function keepLocal(user: UserAccount, list: LevelResult[]) {
  try {
    localStorage.setItem(localKey(user), JSON.stringify(list));
  } catch {
    /* private mode */
  }
}
/** Merge two lists: the first result saved for a level wins (a level is never re-done). */
function merge(a: LevelResult[], b: LevelResult[]): LevelResult[] {
  const by = new Map<number, LevelResult>();
  for (const r of [...a, ...b]) if (!by.has(r.level)) by.set(r.level, r);
  return [...by.values()].sort((x, y) => x.level - y.level);
}

export async function myResults(user: UserAccount): Promise<LevelResult[]> {
  const local = localResults(user);
  const a = auth(user);
  const { marksUrl } = await loadConfig();
  if (!a || !marksUrl) return local;
  try {
    const r = await fetch(`${marksUrl}?${new URLSearchParams({ action: 'journey-mine', ...a })}`);
    const d = await r.json();
    if (!d.ok || !Array.isArray(d.results)) return local;
    const all = merge(d.results as LevelResult[], local);
    keepLocal(user, all);
    // a result kept only on this device (sent while offline) goes up again
    for (const x of local) if (!(d.results as LevelResult[]).some((s) => s.level === x.level)) void sendResult(user, x);
    return all;
  } catch {
    return local;
  }
}

async function sendResult(user: UserAccount, res: LevelResult): Promise<void> {
  const a = auth(user);
  const { marksUrl } = await loadConfig();
  if (!a || !marksUrl || g.__licReadOnly) return;
  const body = JSON.stringify({ action: 'journey-save', ...a, name: user.fullName, level: res.level, lesson: res.key, score: res.score, day: res.day });
  await fetch(marksUrl, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
}

/** Saves a finished level (on the device at once, then to the sheet). */
export function saveResult(user: UserAccount, level: number, key: string, score: number): LevelResult {
  const res: LevelResult = { level, key, score: Math.round(score * 10) / 10, day: beirutToday() };
  keepLocal(user, merge(localResults(user), [res]));
  void sendResult(user, res).catch(() => {});
  return res;
}

/** Marks a quiz as started on this device, so leaving and coming back can't give a fresh try. */
const startedKey = (u: UserAccount) => `lic-journey-started:${u.username.toLowerCase()}`;
export function markStarted(user: UserAccount, level: number | null) {
  try {
    if (level === null) localStorage.removeItem(startedKey(user));
    else localStorage.setItem(startedKey(user), String(level));
  } catch {
    /* ignore */
  }
}
export function startedLevel(user: UserAccount): number | null {
  try {
    const v = localStorage.getItem(startedKey(user));
    return v ? Number(v) : null;
  } catch {
    return null;
  }
}

export async function journeyBoard(user: UserAccount): Promise<JourneyRow[]> {
  const a = auth(user);
  const { marksUrl } = await loadConfig();
  if (!a || !marksUrl) return [];
  const r = await fetch(`${marksUrl}?${new URLSearchParams({ action: 'journey-board', ...a })}`);
  const d = await r.json();
  return d.ok && Array.isArray(d.rows) ? d.rows : [];
}

// How many times the student left the page during a level's quiz (the third time fails the level with 0%).
export const LEAVE_LIMIT = 3;
const leavesKey = (u: UserAccount, level: number) => `lic-journey-leaves:${u.username.toLowerCase()}:${level}`;
export function leaveCount(user: UserAccount, level: number): number {
  try {
    return Number(localStorage.getItem(leavesKey(user, level)) || 0);
  } catch {
    return 0;
  }
}
export function addLeave(user: UserAccount, level: number): number {
  const n = leaveCount(user, level) + 1;
  try {
    localStorage.setItem(leavesKey(user, level), String(n));
  } catch {
    /* ignore */
  }
  return n;
}
