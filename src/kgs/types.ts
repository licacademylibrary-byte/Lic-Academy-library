import type { ComponentType } from 'react';
import type { Level } from './progress';

export type Category = 'english' | 'math' | 'brain' | 'science' | 'creative' | 'life';
export type Lang = 'en' | 'ar';
export interface Bi { en: string; ar: string }

/** What every game can ask of the shell around it. */
export interface GameApi {
  /** A right answer: sound, sparkle and +1 score (only the first try of a round counts, the game decides). */
  correct: (praise?: string) => void;
  /** A wrong try: gentle sound and shake (no penalty beyond the score the game keeps). */
  wrong: () => void;
  /** Speak a line (respects the voice switch). */
  /** `queue`: an automatic prompt that waits for the sentence being spoken to finish instead of cutting it off. */
  say: (text: string, lang?: Lang, opts?: { queue?: boolean }) => void;
  /** Rounds done / total, for the progress track. */
  progress: (done: number, total: number) => void;
  /** The activity is complete: score out of total decides the stars. */
  finish: (score: number, total: number) => void;
}

export interface GameProps {
  level: Level;
  lang: Lang;
  api: GameApi;
}

export interface GameDef {
  id: string;
  n: number; // 1..16, display order
  title: string;
  titleAr: string;
  cat: Category;
  emoji: string;
  colors: [string, string];
  /** Instructions for each level (shown and spoken). */
  howTo: Record<Level, Bi>;
  /** What this level practises, shown on the card. */
  skills: Record<Level, string>;
  /** Arabic description of the level, when the activity has an Arabic version. */
  skillsAr?: Record<Level, string>;
  Component: ComponentType<GameProps>;
}

/** Progress key: Arabic versions of language games keep their own stars. */
export const progressId = (g: { id: string; skillsAr?: unknown }, lang: Lang) => (lang === 'ar' && g.skillsAr ? `${g.id}-ar` : g.id);

export const CATEGORIES: Array<{ id: Category; title: string; titleAr: string; emoji: string }> = [
  { id: 'english', title: 'English', titleAr: 'اللغة العربية', emoji: '🔤' },
  { id: 'math', title: 'Mathematics', titleAr: 'الرياضيات', emoji: '🔢' },
  { id: 'brain', title: 'Brain Development', titleAr: 'تنمية الذكاء', emoji: '🧠' },
  { id: 'science', title: 'Science and Discovery', titleAr: 'العلوم والاكتشاف', emoji: '🔬' },
  { id: 'creative', title: 'Creativity', titleAr: 'الإبداع', emoji: '🎨' },
  { id: 'life', title: 'Life Skills', titleAr: 'مهارات الحياة', emoji: '🦸' },
];
