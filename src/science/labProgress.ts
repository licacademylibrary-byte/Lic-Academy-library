// Each person's Science Lab record, saved on this device (separately for each signed-in person):
// which experiments they finished, their best lab-quiz score, the challenges they achieved and every attempt.

export interface LabAttempt {
  at: string; // ISO time the attempt finished
  predicted: boolean; // was the prediction right?
  challenges: number; // challenges achieved in this attempt
  score: number;
  total: number;
}

export interface LabRecord {
  completed: boolean;
  bestScore: number;
  total: number;
  challenges: string[]; // every challenge ever achieved
  attempts: LabAttempt[]; // newest last
  lastOpened: string;
}

export type LabBook = Record<string, LabRecord>;

const KEY = 'lic-lab';
const keyFor = (u?: string | null) => `${KEY}:${(u || 'guest').toLowerCase()}`;
const blank = (): LabRecord => ({ completed: false, bestScore: 0, total: 0, challenges: [], attempts: [], lastOpened: '' });

export function loadLabBook(u?: string | null): LabBook {
  try {
    const raw = JSON.parse(localStorage.getItem(keyFor(u)) || '{}');
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

const listeners = new Set<() => void>();
export function onLabChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function update(u: string | null | undefined, id: string, change: (r: LabRecord) => void) {
  const book = loadLabBook(u);
  const rec = { ...blank(), ...book[id] };
  change(rec);
  book[id] = rec;
  try {
    localStorage.setItem(keyFor(u), JSON.stringify(book));
  } catch {
    // storage full or blocked: the lab still works, it just isn't remembered
  }
  listeners.forEach((fn) => fn());
}

export function markLabOpened(u: string | null | undefined, id: string) {
  update(u, id, (r) => (r.lastOpened = new Date().toISOString()));
}

export function recordChallenge(u: string | null | undefined, id: string, challenge: string) {
  update(u, id, (r) => {
    if (!r.challenges.includes(challenge)) r.challenges = [...r.challenges, challenge];
  });
}

export function recordAttempt(u: string | null | undefined, id: string, a: LabAttempt) {
  update(u, id, (r) => {
    r.completed = true;
    if (a.score >= r.bestScore || !r.total) {
      r.bestScore = a.score;
      r.total = a.total;
    }
    r.attempts = [...r.attempts, a].slice(-30);
  });
}

/** Totals for dashboards and badges. */
export function labStats(book: LabBook) {
  const recs = Object.values(book);
  const done = recs.filter((r) => r.completed);
  return {
    completed: done.length,
    perfect: done.filter((r) => r.total > 0 && r.bestScore === r.total).length,
    attempts: recs.reduce((n, r) => n + r.attempts.length, 0),
    challenges: recs.reduce((n, r) => n + r.challenges.length, 0),
  };
}
