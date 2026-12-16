// New lessons written for the 2026–2027 curriculum, keyed `unitId/lessonId` (see ../../curriculum.ts).
import type { Lesson } from '../../types';
import { MATH_1_3 } from './math-1-3';
import { MATH_4_5 } from './math-4-5';
import { MATH_6_7 } from './math-6-7';
import { MATH_8_9 } from './math-8-9';
import { SCIENCES_1_3 } from './sciences-1-3';
import { SCIENCES_4 } from './sciences-4';
import { SCIENCES_5 } from './sciences-5';
import { SCIENCES_6 } from './sciences-6';
import { BIOLOGY } from './biology';
import { PHYSICS, CHEMISTRY } from './physics-chemistry';
import { ENGLISH_1_5 } from './english-1-5';
import { ENGLISH_6_9 } from './english-6-9';

export type NewLessons = Record<string, Omit<Lesson, 'id'>>;

const withIds = (...sets: NewLessons[]): Record<string, Lesson> =>
  Object.fromEntries(sets.flatMap((set) => Object.entries(set).map(([key, l]) => [key, { id: key.split('/')[1], ...l }])));

export const NEW_LESSONS: Record<string, Lesson> = withIds(MATH_1_3, MATH_4_5, MATH_6_7, MATH_8_9, SCIENCES_1_3, SCIENCES_4, SCIENCES_5, SCIENCES_6, BIOLOGY, PHYSICS, CHEMISTRY, ENGLISH_1_5, ENGLISH_6_9);
