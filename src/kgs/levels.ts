// Which KGS World activities each KG level plays (shared by the World and the progress leaderboard).
import { GAMES } from './games';
import type { Level } from './progress';
import type { Lang } from './types';

// What each level plays, following the school's progression: KG1 = letters only (English A–Z and Arabic أ–ي,
// no words); KG2 = words and numbers; KG3 = every activity. KG1/KG2 cards each fix their language.
export interface Slot { id: string; lang?: Lang }
interface LevelSection { id: string; title: string; titleAr: string; emoji: string; games: Slot[] }
export const LEVEL_SECTIONS: Partial<Record<Level, LevelSection[]>> = {
  1: [
    { id: 'en-letters', title: 'English Letters (A–Z)', titleAr: 'الحروف الإنجليزية (A–Z)', emoji: '🔤', games: [{ id: 'alphabet', lang: 'en' }] },
    { id: 'ar-letters', title: 'Arabic Letters (أ–ي)', titleAr: 'الحروف العربية (أ–ي)', emoji: '🔤', games: [{ id: 'alphabet', lang: 'ar' }] },
  ],
  2: [
    { id: 'en-words', title: 'English Word Activities', titleAr: 'أنشطة الكلمات الإنجليزية', emoji: '🍎', games: [{ id: 'words', lang: 'en' }, { id: 'listen', lang: 'en' }] },
    { id: 'ar-words', title: 'Arabic Word Activities', titleAr: 'أنشطة الكلمات العربية', emoji: '🐫', games: [{ id: 'words', lang: 'ar' }, { id: 'listen', lang: 'ar' }] },
    { id: 'numbers', title: 'Number Activities', titleAr: 'أنشطة الأرقام', emoji: '🔢', games: [{ id: 'counting' }, { id: 'numbers' }] },
  ],
};
export const levelGameIds = (level: Level) => (LEVEL_SECTIONS[level] ? [...new Set(LEVEL_SECTIONS[level]!.flatMap((s) => s.games.map((g) => g.id)))] : GAMES.map((g) => g.id));

/** Every activity card a level shows: KG1/KG2 cards fix their language; KG3 plays each activity once (either language). */
export const levelSlots = (level: Level): Slot[] =>
  LEVEL_SECTIONS[level] ? LEVEL_SECTIONS[level]!.flatMap((s) => s.games) : GAMES.map((g) => ({ id: g.id }));
