// Story quizzes (public/videos/quizzes/<video id>.json) and sending marks to the school's marks sheet.
import type { UserAccount } from './types';

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number; // index of the correct option
}
export interface Quiz {
  language: 'en' | 'ar';
  questions: QuizQuestion[];
}
export interface QuizResult {
  videoId: string;
  title: string;
  grade: number;
  score: number;
  total: number;
  answers: number[];
  at: string;
}

const base = () => `${import.meta.env.BASE_URL}`;

const quizCache = new Map<string, Promise<Quiz | null | undefined>>();

/** Cached, so a quiz preloaded before a story opens is ready at once. */
export function loadQuiz(videoId: string): Promise<Quiz | null> {
  let p = quizCache.get(videoId);
  if (!p) {
    p = fetchQuiz(videoId).then((q) => {
      if (q === undefined) quizCache.delete(videoId); // network trouble: try again next time
      return q;
    });
    quizCache.set(videoId, p);
  }
  return p.then((q) => q ?? null);
}

async function fetchQuiz(videoId: string): Promise<Quiz | null | undefined> {
  try {
    const r = await fetch(`${base()}videos/quizzes/${videoId}.json`);
    if (!r.ok) return null;
    const q = (await r.json()) as Quiz;
    return Array.isArray(q.questions) && q.questions.length ? q : null;
  } catch {
    return undefined;
  }
}

let configPromise: Promise<{ marksUrl?: string }> | null = null;
export function loadConfig(): Promise<{ marksUrl?: string }> {
  if (!configPromise) {
    configPromise = fetch(`${base()}site-config.json`, { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : {}))
      .catch(() => ({}));
  }
  return configPromise;
}

const LOCAL_KEY = 'lic-quiz-results';
/** Best quiz results saved on this device, kept separately for each signed-in person. */
export function localResults(username?: string | null): Record<string, QuizResult> {
  try {
    return JSON.parse(localStorage.getItem(username ? `${LOCAL_KEY}:${username.toLowerCase()}` : LOCAL_KEY) || '{}');
  } catch {
    return {};
  }
}

/** A passed quiz: at least 60% right. */
export const passed = (r: QuizResult | undefined) => Boolean(r && r.total > 0 && r.score / r.total >= 0.6);

export interface MarkRow {
  at: string;
  username: string;
  name: string;
  studentGrade: number | null;
  videoId: string;
  title: string;
  grade: number | null;
  score: number;
  total: number;
  answers: string;
}
export type MarksLoad =
  | { status: 'ok'; rows: MarkRow[] }
  | { status: 'not-set-up' | 'no-access' | 'error'; rows: MarkRow[] };

/** Reads every mark back from the marks sheet. Only teacher/admin accounts hold the key that allows it. */
export async function loadAllMarks(): Promise<MarksLoad> {
  const { marksUrl } = await loadConfig();
  if (!marksUrl) return { status: 'not-set-up', rows: [] };
  const key = (globalThis as { __licMarksKey?: string }).__licMarksKey;
  if (!key) return { status: 'no-access', rows: [] };
  try {
    const r = await fetch(`${marksUrl}?action=marks&key=${encodeURIComponent(key)}`);
    const d = (await r.json()) as { ok?: boolean; error?: string; rows?: MarkRow[] };
    if (!d.ok) return { status: d.error === 'not allowed' ? 'no-access' : 'error', rows: [] };
    return { status: 'ok', rows: Array.isArray(d.rows) ? d.rows : [] };
  } catch {
    return { status: 'error', rows: [] };
  }
}

/**
 * Saves the result on this device and sends it to the marks sheet (a Google Apps Script web app that writes
 * the row to a Google Sheet and to grades.csv in the school's private GitHub repository).
 * Resolves to true when the marks sheet received it.
 */
const QUIZ_EVENT = 'lic-quiz-change';
/** Runs fn whenever a quiz result is saved on this device (so the leaderboard summary is sent again). */
export function onQuizChange(fn: () => void): () => void {
  window.addEventListener(QUIZ_EVENT, fn);
  return () => window.removeEventListener(QUIZ_EVENT, fn);
}

export async function submitResult(user: UserAccount | null, result: QuizResult): Promise<boolean> {
  try {
    const all = localResults(user?.username);
    const prev = all[result.videoId];
    if (!prev || result.score >= prev.score) all[result.videoId] = result;
    localStorage.setItem(user ? `${LOCAL_KEY}:${user.username.toLowerCase()}` : LOCAL_KEY, JSON.stringify(all));
  } catch {
    // storage unavailable: the marks sheet still gets it
  }
  window.dispatchEvent(new Event(QUIZ_EVENT));
  const { marksUrl } = await loadConfig();
  if (!marksUrl || !user) return false;
  try {
    await fetch(marksUrl, {
      method: 'POST',
      mode: 'no-cors', // Apps Script web apps do not send CORS headers; the request still arrives
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        username: user.username,
        studentName: user.fullName,
        studentGrade: user.grade,
        role: user.role,
        ...result,
      }),
    });
    return true;
  } catch {
    return false;
  }
}

/** Registers a quiz that came with other content (a Reading Story), so StoryQuiz finds it without a fetch. */
export function primeQuiz(id: string, quiz: Quiz) {
  quizCache.set(id, Promise.resolve(quiz));
}
