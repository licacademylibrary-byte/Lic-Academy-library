// The season journey: 30 levels per grade (Grades 1–9). Most levels are CRDP lessons from the worksheets
// (subjects taken in turn), and every fifth level is a short written story with its quiz.
// One level can be solved per day; each level opens once the one before it is finished (passed or failed);
// a quiz has one try only. Pass mark: 50%.
import { SUBJECTS, subjectsFor, unitsFor } from '../worksheets/catalog';
import type { Lesson, SubjectId } from '../worksheets/types';
import type { ReadingStory } from '../reading';

export const LEVELS = 30;
export const PASS = 50;
/** Levels that are a written story (1-based). */
const STORY_AT = new Set([5, 10, 15, 20, 25, 30]);

export type Level =
  | { n: number; kind: 'lesson'; key: string; subject: SubjectId; unitTitle: string; lesson: Lesson }
  | { n: number; kind: 'story'; key: string; story: ReadingStory };

export interface LevelInfo {
  n: number;
  key: string;
  title: string;
  label: string;
  labelAr: string;
  emoji: string;
  accent: [string, string];
}

export function levelInfo(l: Level): LevelInfo {
  if (l.kind === 'story') {
    return { n: l.n, key: l.key, title: l.story.title, label: 'Story', labelAr: 'قصة', emoji: '📖', accent: ['#b91c1c', '#f97316'] };
  }
  const s = SUBJECTS[l.subject];
  return { n: l.n, key: l.key, title: l.lesson.title, label: s.name, labelAr: s.nameAr, emoji: s.emoji, accent: s.accent };
}

/** The grade's 30 levels. Stories alternate English and Arabic. */
export function buildLevels(grade: number, stories: ReadingStory[]): Level[] {
  const queues = subjectsFor(grade).map((subject) => ({
    subject,
    items: unitsFor(grade, subject).flatMap((u) => u.lessons.filter((l) => l.questions.length >= 3).map((lesson) => ({ unit: u, lesson }))),
  }));
  const en = stories.filter((s) => s.lang === 'en' && s.quiz.length >= 3);
  const ar = stories.filter((s) => s.lang === 'ar' && s.quiz.length >= 3);
  const out: Level[] = [];
  let turn = 0;
  let story = 0;
  for (let n = 1; n <= LEVELS; n++) {
    if (STORY_AT.has(n)) {
      const pick = (story % 2 === 0 ? en : ar)[Math.floor(story / 2)] ?? en[story] ?? ar[story];
      story++;
      if (pick) {
        out.push({ n, kind: 'story', key: `story:${pick.id}`, story: pick });
        continue;
      }
    }
    // next subject in turn that still has a lesson
    let placed = false;
    for (let k = 0; k < queues.length && !placed; k++) {
      const q = queues[(turn + k) % queues.length];
      const next = q.items.shift();
      if (next) {
        out.push({ n, kind: 'lesson', key: `${next.unit.id}/${next.lesson.id}`, subject: q.subject, unitTitle: next.unit.title, lesson: next.lesson });
        turn = (turn + k + 1) % queues.length;
        placed = true;
      }
    }
    if (!placed) break;
  }
  return out;
}
