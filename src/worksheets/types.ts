// Interactive worksheets (Grades 1–9, Lebanese CRDP curriculum, English track).
// Each lesson = a short "rules" page (what to know, with examples) + an interactive sheet.

export type SubjectId = 'english' | 'math' | 'sciences' | 'biology' | 'physics' | 'chemistry';

export interface RuleBlock {
  title: string;
  /** Short paragraphs or bullet points. Text in *stars* is shown in bold. */
  points: string[];
  /** Worked examples, one per line. */
  examples?: string[];
  /** An optional "watch out" note. */
  tip?: string;
  /** An optional diagram shown with this rule (a FigureId). */
  figure?: string;
}

interface QBase {
  prompt: string;
  /** Shown after checking: why the answer is right. */
  explain?: string;
  /** A diagram shown with the question (any type). For 'label' questions this is the diagram to label. */
  figure?: string;
}

export type Question =
  | (QBase & { type: 'mcq'; options: string[]; answer: number })
  | (QBase & { type: 'tf'; answer: boolean })
  /** Type the missing word(s). The prompt contains ___ where the answer goes. Matching ignores case and extra spaces. */
  | (QBase & { type: 'fill'; answers: string[] })
  /** Type a number (fractions like -3/4 are accepted). */
  | (QBase & { type: 'num'; answer: number; unit?: string })
  /** Match each left item with its right item. */
  | (QBase & { type: 'match'; pairs: [string, string][] })
  /** Put the items in the correct order (given here in the correct order; shown shuffled). */
  | (QBase & { type: 'order'; items: string[] })
  /** Put each item in the right group. */
  | (QBase & { type: 'sort'; groups: string[]; items: [string, number][] })
  /** Name the numbered parts of a figure. */
  | (QBase & { type: 'label'; figure: FigureId; labels: string[]; extra?: string[] });

/** A diagram id from FIGURES in figures.tsx (built-in) or a file in figures/ (registered in figures/index.ts). */
export type FigureId = string;

export interface Lesson {
  id: string;
  title: string;
  rules: RuleBlock[];
  questions: Question[];
}

export interface Unit {
  id: string;
  grade: number;
  subject: SubjectId;
  title: string;
  /** One line on what the unit covers. */
  summary: string;
  lessons: Lesson[];
}
