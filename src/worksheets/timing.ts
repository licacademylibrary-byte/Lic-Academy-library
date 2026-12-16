// How long a pupil of a given grade reasonably needs for one worksheet question:
// time to read it (words ÷ reading speed for the age) + time to do it (type of task, how many parts,
// calculation for maths and sciences, typing speed for the age), with a comfortable margin.
import type { Question, SubjectId } from './types';

/** Silent reading speed (words per minute) by grade, for pupils reading in a second language. */
const WPM = [40, 45, 60, 75, 90, 105, 120, 130, 140, 150];
/** Younger pupils click, choose and write more slowly. */
const PACE = [1.9, 1.8, 1.6, 1.4, 1.25, 1.15, 1.05, 1.0, 0.95, 0.9];
/** Seconds per typed character. */
const TYPE = [1.3, 1.2, 1.0, 0.8, 0.6, 0.5, 0.45, 0.4, 0.4, 0.35];

const words = (...parts: (string | undefined)[]) =>
  parts.join(' ').replace(/\*/g, '').split(/\s+/).filter(Boolean).length;

function readingWords(q: Question): number {
  switch (q.type) {
    case 'mcq':
      return words(q.prompt, ...q.options);
    case 'tf':
    case 'fill':
    case 'num':
      return words(q.prompt);
    case 'match':
      return words(q.prompt, ...q.pairs.flat());
    case 'order':
      return words(q.prompt, ...q.items);
    case 'sort':
      return words(q.prompt, ...q.groups, ...q.items.map((i) => i[0]));
    case 'label':
      return words(q.prompt, ...q.labels, ...(q.extra ?? []));
  }
}

/** Calculation time for maths and sciences: more numbers in the question means more steps; older pupils meet harder steps. */
function calcSeconds(q: Question, subject: SubjectId, g: number): number {
  if (subject !== 'math' && subject !== 'physics' && subject !== 'chemistry') return 0;
  const nums = (q.prompt.match(/\d+(?:[.,]\d+)?/g) ?? []).length;
  return Math.min(50, 4 + g + 6 * nums);
}

/** Seconds of thinking and answering, before the grade's pace is applied. */
function workSeconds(q: Question, subject: SubjectId, g: number): number {
  const calc = calcSeconds(q, subject, g);
  switch (q.type) {
    case 'mcq':
      return 4 + 1.5 * q.options.length + 0.6 * calc;
    case 'tf':
      return 5 + 0.4 * calc;
    case 'fill': {
      const longest = Math.max(...q.answers.map((a) => a.length));
      return 6 + longest * TYPE[g] + 0.6 * calc;
    }
    case 'num':
      return 4 + String(q.answer).length * TYPE[g] * 2 + (calc || 6);
    case 'match':
      return 4 + 7 * q.pairs.length;
    case 'order':
      return 4 + 6 * q.items.length;
    case 'sort':
      return 4 + 4 * q.items.length;
    case 'label':
      return 6 + 8 * q.labels.length;
  }
}

/** Time allowed for one question, in whole seconds (rounded up to 5 s). */
export function questionSeconds(q: Question, grade: number, subject: SubjectId): number {
  const g = Math.min(9, Math.max(1, Math.round(grade || 5)));
  const read = (readingWords(q) / WPM[g]) * 60;
  const figure = q.figure ? 10 : 0;
  const raw = (read + figure + workSeconds(q, subject, g) * PACE[g]) * 1.15; // comfortable margin
  const min = g <= 3 ? 20 : 15;
  return Math.min(300, Math.max(min, Math.ceil(raw / 5) * 5));
}

export const formatClock = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;
