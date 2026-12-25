// Journey results live in the marks sheet's script (tab "Journey"), which is the judge: it refuses a second try at a
// level, a level whose previous level isn't finished, and a second level on the same day (Beirut time).
// A copy is kept on the device so the map shows at once and a result is never lost while offline.
import { loadConfig } from '../quizzes';
import type { UserAccount } from '../types';
import { beirutToday } from '../winners';

export interface LevelResult { level: number; key: string; score: number; day: string; pending?: boolean }
export interface JourneyRow { username: string; name: string; grade: number; percent: number; passed: number; done: number }

const g = globalThis as { __licRetellKey?: string; __licReadOnly?: boolean };

export const journeyAuth = (user: UserAccount) => auth(user);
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

/** While site-config.json has "journeyRestore" (the sheet was remade), nothing is forgotten because the sheet lacks
 *  it: every saved level and portal answer the sheet doesn't have goes back up, each with its own day. */
async function restoreMode(): Promise<boolean> {
  const c = (await loadConfig()) as { journeyRestore?: unknown };
  return typeof c.journeyRestore === 'string' && c.journeyRestore !== '';
}

async function postRestore(user: UserAccount, results: LevelResult[], bonus: BonusResult[]): Promise<void> {
  const a = auth(user);
  const { marksUrl } = await loadConfig();
  if (!a || !marksUrl || g.__licReadOnly || (!results.length && !bonus.length)) return;
  const body = JSON.stringify({
    action: 'journey-restore',
    ...a,
    name: user.fullName,
    results: results.map((x) => ({ level: x.level, key: x.key, score: x.score, day: x.day })),
    bonus: bonus.map((b) => ({ day: b.day, ok: b.ok })),
  });
  await fetch(marksUrl, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
}

export async function myResults(user: UserAccount): Promise<LevelResult[]> {
  const local = localResults(user);
  const a = auth(user);
  const { marksUrl } = await loadConfig();
  if (!a || !marksUrl) return local;
  const restoring = await restoreMode();
  try {
    const r = await fetch(`${marksUrl}?${new URLSearchParams({ action: 'journey-mine', ...a })}`);
    const d = await r.json();
    if (!d.ok || !Array.isArray(d.results)) return local;
    const bonusBack = Array.isArray(d.bonus) ? syncBonus(user, d.bonus as BonusResult[], restoring) : [];
    const server = (d.results as LevelResult[]).map((x) => ({ level: Number(x.level), key: String(x.key), score: Number(x.score), day: String(x.day) }));
    // Only a result the sheet hasn't confirmed yet (saved offline) goes up again. Any other result the sheet no longer
    // has was removed there on purpose (a reset by staff): this device forgets it too, with its leave count.
    const keep = local.filter((x) => {
      if (server.some((s) => s.level === x.level)) return false;
      if (x.pending || restoring) return true;
      try {
        localStorage.removeItem(leavesKey(user, x.level));
      } catch {
        /* ignore */
      }
      return false;
    });
    const all = merge(server, keep);
    keepLocal(user, all);
    if (restoring) void postRestore(user, keep, bonusBack).catch(() => {});
    else for (const x of keep) void sendResult(user, x);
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
  const res: LevelResult = { level, key, score: Math.round(score * 10) / 10, day: beirutToday(), pending: true };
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

// The secret portal: one snowy rock a day hides a bonus question. A right answer adds 1% to the season score,
// up to BONUS_MAX % in all. One try a day (opening the portal uses it).
export interface BonusResult { day: string; ok: boolean; answered?: boolean; pending?: boolean }
export const BONUS_MAX = 10;
const bonusKey = (u: UserAccount) => `lic-journey-bonus:${u.username.toLowerCase()}`;
export function localBonus(user: UserAccount): BonusResult[] {
  try {
    const v = JSON.parse(localStorage.getItem(bonusKey(user)) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
function keepBonus(user: UserAccount, list: BonusResult[]) {
  try {
    localStorage.setItem(bonusKey(user), JSON.stringify(list));
  } catch {
    /* private mode */
  }
}
/** Merge the sheet's bonus list into the device's; a right answer kept only here goes up again. */
function syncBonus(user: UserAccount, server: BonusResult[], restoring: boolean): BonusResult[] {
  const local = localBonus(user);
  const back: BonusResult[] = [];
  const by = new Map<string, BonusResult>();
  for (const b of server) by.set(String(b.day), { day: String(b.day), ok: !!b.ok, answered: true });
  for (const b of local) {
    // Only an answer the sheet hasn't confirmed yet (made offline) goes up again. Anything else that the sheet no
    // longer has was removed there on purpose (a reset by staff), so this device forgets it too.
    if (by.has(b.day) || !(b.pending || restoring)) continue;
    by.set(b.day, b);
    back.push(b);
    if (!restoring) void postBonus(user, b).catch(() => {});
  }
  keepBonus(user, [...by.values()]);
  return back;
}
export const bonusPoints = (list: BonusResult[]) => Math.min(BONUS_MAX, list.filter((b) => b.ok).length);

async function postBonus(user: UserAccount, b: BonusResult): Promise<void> {
  const a = auth(user);
  const { marksUrl } = await loadConfig();
  if (!a || !marksUrl || g.__licReadOnly) return;
  const body = JSON.stringify({ action: 'journey-bonus', ...a, name: user.fullName, day: b.day, ok: b.ok });
  await fetch(marksUrl, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
}

/** Records today's portal try on the device (and, once answered, in the sheet). */
export function saveBonus(user: UserAccount, ok: boolean, send: boolean): BonusResult[] {
  const day = beirutToday();
  const list = [...localBonus(user).filter((b) => b.day !== day), { day, ok, answered: true, pending: true }];
  keepBonus(user, list);
  if (send) void postBonus(user, { day, ok }).catch(() => {});
  return list;
}
