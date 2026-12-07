// Which subjects each grade has (Lebanese CRDP curriculum), and the units built so far.
import { g7Biology } from './content/g7-biology';
import { g7Chemistry } from './content/g7-chemistry';
import { g7English } from './content/g7-english';
import { g7Math } from './content/g7-math';
import { g7Physics } from './content/g7-physics';
import type { SubjectId, Unit } from './types';

export const WORKSHEET_GRADES = [6, 7, 8, 9] as const;

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  nameAr: string;
  /** Two colours for the subject's accent. */
  accent: [string, string];
  emoji: string;
}

export const SUBJECTS: Record<SubjectId, SubjectInfo> = {
  english: { id: 'english', name: 'English', nameAr: 'اللغة الإنكليزية', accent: ['#b4232c', '#e0565f'], emoji: '📘' },
  math: { id: 'math', name: 'Mathematics', nameAr: 'الرياضيات', accent: ['#1d4ed8', '#5b8cff'], emoji: '📐' },
  sciences: { id: 'sciences', name: 'Sciences', nameAr: 'العلوم', accent: ['#0f766e', '#2dd4bf'], emoji: '🔬' },
  biology: { id: 'biology', name: 'Biology', nameAr: 'علوم الحياة', accent: ['#15803d', '#4ade80'], emoji: '🌿' },
  physics: { id: 'physics', name: 'Physics', nameAr: 'الفيزياء', accent: ['#b45309', '#f59e0b'], emoji: '⚡' },
  chemistry: { id: 'chemistry', name: 'Chemistry', nameAr: 'الكيمياء', accent: ['#7e22ce', '#c084fc'], emoji: '⚗️' },
};

/** Grade 6 has one combined Sciences subject; Biology, Physics and Chemistry are separate from Grade 7. */
export function subjectsFor(grade: number): SubjectId[] {
  return grade === 6 ? ['english', 'math', 'sciences'] : ['english', 'math', 'biology', 'physics', 'chemistry'];
}

export const UNITS: Unit[] = [g7English, g7Math, g7Biology, g7Physics, g7Chemistry];

export function unitsFor(grade: number, subject: SubjectId): Unit[] {
  return UNITS.filter((u) => u.grade === grade && u.subject === subject);
}
