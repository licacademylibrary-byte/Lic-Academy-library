// Grade leaderboard: each student's progress as one percentage, made of every part of the library their grade has.
// Each part is "how much of it you have done" from 0–100%, and the overall percentage is the average of the parts,
// so every part counts the same:
// (Watching no longer counts: a story could be skipped to the end. Its quiz shows what the student understood.)
//   quizzes    best score in each story quiz of the shelf and each Reading Stories quiz (a quiz never taken counts 0%)
//   retell     one approved retelling video completes it (counted by the marks sheet)
//   lab        each Science Lab experiment of the grade: finished, best lab-quiz score and challenges done
//   worksheets best score in each worksheet lesson of the grade (Grades 1–9)
//   daily      days the Every Day a New Challenge word was answered right, out of the days since it started (Grades 1–9)
//   kg         best stars in each KGS World activity of the child's KG level (3 stars = 100%)
// Progress is kept on each device, so after any change the device sends its summary to the marks sheet
// (tools/marks-sheet/Code.gs), which keeps one row per student and answers the grade's list.
import { loadActivity, onActivityChange } from './activity';
import { ACTIVITY_RESET_AT } from './activityReset';
import { localResults, onQuizChange } from './quizzes';
import { retellAuth, type RetellAuth } from './retell';
import { loadConfig } from './quizzes';
import { experimentsFor } from './science/experiments';
import { loadLabBook, onLabChange } from './science/labProgress';
import { loadWsBook, onWsChange } from './worksheets/wsProgress';
import { loadBook, onBookChange, type Level } from './kgs/progress';
import { isPlayable, loadCatalog, type LibraryVideo } from './videoLibrary';
import { loadReading } from './reading';
import { DAILY_GRADES, dailyScore, onDailyChange } from './daily/daily';
import type { UserAccount } from './types';

export type PartId = 'quizzes' | 'retell' | 'lab' | 'worksheets' | 'daily' | 'kg';
export interface Part {
  id: PartId;
  /** Amount done, in items (may be fractional: a 50% quiz is half a quiz). */
  done: number;
  /** Items the grade has. */
  total: number;
}

export const PART_LABEL: Record<PartId, string> = {
  quizzes: 'Video & reading story quizzes',
  retell: 'Story retelling',
  lab: 'Science Lab',
  worksheets: 'Worksheets',
  daily: 'Daily word challenge',
  kg: 'KGS World',
};

export const partPct = (p: Part) => (p.total > 0 ? Math.min(100, (p.done / p.total) * 100) : 0);
/** Overall progress: the average of the parts, so each counts equally. */
export const fmtPct = (n: number) => `${n > 0 && n < 10 ? n.toFixed(1).replace(/\.0$/, '') : Math.round(n)}%`;
export function overall(parts: Part[]): number {
  const list = parts.filter((p) => p.total > 0);
  if (!list.length) return 0;
  // Kept to one decimal so a first quiz or story shows (0.4%) instead of rounding down to 0%.
  return Math.round((list.reduce((s, p) => s + partPct(p), 0) / list.length) * 10) / 10;
}

const round2 = (n: number) => Math.round(n * 100) / 100;
const shelfOf = (catalog: LibraryVideo[], grade: number) => catalog.filter((v) => v.grade === grade && isPlayable(v));

/** This student's parts, worked out from what this device remembers (retelling is added by the marks sheet). */
export async function myParts(user: UserAccount, catalog: LibraryVideo[]): Promise<Part[]> {
  const grade = user.grade as number;
  const u = user.username;
  const parts: Part[] = [];
  const shelf = shelfOf(catalog, grade);
  // Reading Stories quizzes count in the same "quizzes" part as the video quizzes, so the marks sheet needs no change.
  const reading = grade >= 1 ? await loadReading(grade) : [];
  const results = localResults(u);
  const best = (id: string) => {
    const r = results[id];
    return r && r.total > 0 ? Math.min(1, r.score / r.total) : 0;
  };
  const quizIds = [...shelf.filter((v) => v.hasQuiz).map((v) => v.id), ...reading.map((s) => s.id)];
  if (quizIds.length) parts.push({ id: 'quizzes', done: round2(quizIds.reduce((s, id) => s + best(id), 0)), total: quizIds.length });
  // One approved retelling video completes the part (the marks sheet fills in done, capped at total).
  if (shelf.length) parts.push({ id: 'retell', done: 0, total: 1 });
  const labs = grade > 0 ? experimentsFor(grade) : [];
  if (labs.length) {
    const book = loadLabBook(u);
    const got = labs.reduce((s, e) => {
      const r = book[e.id];
      if (!r) return s;
      const quiz = r.total > 0 ? r.bestScore / r.total : 0;
      const ch = e.challenges.length ? Math.min(1, r.challenges.length / e.challenges.length) : r.completed ? 1 : 0;
      return s + ((r.completed ? 1 : 0) + quiz + ch) / 3;
    }, 0);
    parts.push({ id: 'lab', done: round2(got), total: labs.length });
  }
  if (grade >= 1) {
    const { subjectsFor, unitsFor, RETIRED_UNITS } = await import('./worksheets/catalog');
    const keys = subjectsFor(grade).flatMap((s) => unitsFor(grade, s).flatMap((un) => un.lessons.map((l) => `${un.id}/${l.id}`)));
    if (keys.length) {
      const book = loadWsBook(u);
      // Lessons retired from the curriculum still count for students who solved them (never above the grade's total).
      const retired = RETIRED_UNITS.filter((un) => un.grade === grade).flatMap((un) => un.lessons.map((l) => `${un.id}/${l.id}`));
      const done = [...keys, ...retired].reduce((s, k) => s + (book[k] ?? 0) / 100, 0);
      parts.push({ id: 'worksheets', done: round2(Math.min(keys.length, done)), total: keys.length });
    }
  }
  if (DAILY_GRADES.includes(grade)) {
    const d = dailyScore(u, grade, ACTIVITY_RESET_AT.slice(0, 10));
    parts.push({ id: 'daily', done: d.done, total: d.total });
  }
  if (grade < 0) {
    const level = (grade + 4) as Level;
    const [{ levelSlots }, { GAMES }, { progressId }] = await Promise.all([import('./kgs/levels'), import('./kgs/games'), import('./kgs/types')]);
    const slots = levelSlots(level);
    const book = loadBook(u);
    const stars = (id: string) => book.games[`${id}:${level}`]?.best ?? 0;
    const got = slots.reduce((s, slot) => {
      const g = GAMES.find((x) => x.id === slot.id);
      if (!g) return s;
      const best = slot.lang ? stars(progressId(g, slot.lang)) : Math.max(stars(progressId(g, 'en')), stars(progressId(g, 'ar')));
      return s + Math.min(3, best) / 3;
    }, 0);
    if (slots.length) parts.push({ id: 'kg', done: round2(got), total: slots.length });
  }
  return parts;
}

// ---- talking to the marks sheet -------------------------------------------------------------------------------

export interface BoardRow {
  username: string;
  name: string;
  parts: Part[];
  percent: number;
  updated: string;
  /** School leaderboard only: the student's grade. */
  grade?: number;
}

/** Sends this student's summary. Quietly does nothing when the marks sheet isn't set up or the key is missing. */
export async function pushMyProgress(user: UserAccount): Promise<void> {
  if (user.role !== 'student' || user.grade === null || user.grade === undefined) return;
  const auth = retellAuth(user, user.grade);
  const { marksUrl } = await loadConfig();
  if (!auth || !marksUrl) return;
  const catalog = await loadCatalog();
  const local = (await myParts(user, catalog)).filter((p) => p.id !== 'retell' || p.total > 0);
  // Progress lives on each device (and on iPhone, Safari and the home-screen app are separate), so a device that
  // has seen less must not wipe what another device sent: each part keeps the higher of this device and the sheet.
  const saved = await savedRow(auth);
  const parts = local.map((p) => {
    const s = p.id === 'retell' ? undefined : saved?.find((x) => x.id === p.id);
    return s && s.done > p.done ? { ...p, done: Math.min(p.total, s.done) } : p;
  });
  const body = JSON.stringify({ action: 'progress-save', ...auth, name: user.fullName, parts });
  if (body === lastSent) return;
  try {
    // keepalive: the send still finishes when the student closes the page right after a quiz.
    await fetch(marksUrl, { method: 'POST', mode: 'no-cors', keepalive: body.length < 60000, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
    lastSent = body;
    window.dispatchEvent(new Event(SENT_EVENT));
  } catch {
    // offline: the next change sends it again
  }
}
let lastSent = '';
const SENT_EVENT = 'lic-progress-sent';
/** Runs after this device's progress reached the marks sheet (so an open leaderboard can refresh). */
export function onProgressSent(fn: () => void): () => void {
  window.addEventListener(SENT_EVENT, fn);
  return () => window.removeEventListener(SENT_EVENT, fn);
}
// This student's row as the marks sheet last had it, read once per page load (null: none yet or unreachable).
let savedPromise: Promise<Part[] | null> | null = null;
function savedRow(auth: RetellAuth): Promise<Part[] | null> {
  if (!savedPromise) {
    savedPromise = loadBoard(auth)
      .then((rows) => rows.find((r) => r.username.toLowerCase() === auth.username)?.parts ?? null)
      .catch(() => {
        savedPromise = null; // try again on the next send
        return null;
      });
  }
  return savedPromise;
}

/** Keeps the marks sheet up to date while a student is signed in: sends straight after any progress changes. */
export function startProgressSync(user: UserAccount | null): () => void {
  if (!user || user.role !== 'student') return () => {};
  let timer: number | undefined;
  const soon = (ms = 400) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => void pushMyProgress(user), ms);
  };
  soon(800);
  const offs = [onActivityChange(() => soon()), onLabChange(() => soon()), onWsChange(() => soon()), onBookChange(() => soon()), onDailyChange(() => soon()), onQuizChange(() => soon(0))];
  // Leaving the page or switching apps: send anything still waiting.
  const flush = () => {
    if (document.visibilityState === 'hidden' && timer !== undefined) {
      window.clearTimeout(timer);
      void pushMyProgress(user);
    }
  };
  document.addEventListener('visibilitychange', flush);
  return () => {
    document.removeEventListener('visibilitychange', flush);
    window.clearTimeout(timer);
    offs.forEach((off) => off());
  };
}

const PART_IDS = Object.keys(PART_LABEL) as PartId[];
function cleanParts(raw: unknown): Part[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((p): p is Part => Boolean(p) && PART_IDS.includes((p as Part).id) && Number((p as Part).total) > 0)
    .map((p) => ({ id: p.id, done: Math.max(0, Number(p.done) || 0), total: Number(p.total) }))
    .sort((a, b) => PART_IDS.indexOf(a.id) - PART_IDS.indexOf(b.id));
}

/** The grade's leaderboard, best first. Students see their own grade; teachers and admins any grade. */
export async function loadBoard(auth: RetellAuth, school = false): Promise<BoardRow[]> {
  const { marksUrl } = await loadConfig();
  if (!marksUrl) throw new Error('not set up');
  const q = new URLSearchParams({ action: school ? 'school-board' : 'progress-board', username: auth.username, grade: String(auth.grade), key: auth.key, since: ACTIVITY_RESET_AT });
  const r = await fetch(`${marksUrl}?${q.toString()}`);
  const d = (await r.json()) as { ok?: boolean; error?: string; rows?: unknown };
  if (!d.ok) throw new Error(d.error || 'failed');
  // An older copy of the script answers without rows: treat it as "not connected yet".
  if (!Array.isArray(d.rows)) throw new Error('not set up');
  return (d.rows as Array<Record<string, unknown>>)
    .map((x) => {
      // Rows saved before "one video is enough" still say one retelling per story: one approved video completes it.
      const parts = cleanParts(x.parts).map((p) => (p.id === 'retell' ? { ...p, done: Math.min(1, p.done), total: 1 } : p));
      return { username: String(x.username ?? ''), name: String(x.name ?? ''), parts, percent: overall(parts), updated: String(x.updated ?? ''), ...(school ? { grade: Number(x.grade) } : {}) };
    })
    .filter((x) => x.username)
    .sort((a, b) => b.percent - a.percent || a.name.localeCompare(b.name));
}

export { retellAuth };
