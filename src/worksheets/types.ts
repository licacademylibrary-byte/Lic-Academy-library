// Interactive worksheets (Grades 6–9, Lebanese CRDP curriculum, English track).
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
}

interface QBase {
  prompt: string;
  /** Shown after checking: why the answer is right. */
  explain?: string;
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

export type FigureId =
  | 'digestive'
  | 'circuit-series'
  | 'circuit-parallel'
  | 'filtration'
  | 'water-cycle'
  | 'respiratory'
  | 'reflection'
  | 'neuron'
  | 'circuit-meters'
  | 'atom';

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
