// Kindergarten video categories. Each KG grade has its own educational focus, in strict order:
//   KG1 = letters only · KG2 = words + numbers · KG3 = letters, words, three-word sentences, numbers.
// Every KG grade also has a Bedtime Stories section (its calm story videos, kept apart from the lessons).
// A KG video's `category` in public/videos/catalog.json must be one of its grade's category ids below.

export interface KgCategory {
  id: string;
  /** English title, then the Arabic title (both shown). */
  title: string;
  titleAr: string;
  emoji: string;
  /** Reading direction of the section: Arabic sections are right-to-left. */
  lang: 'en' | 'ar' | 'both';
  /** Optional group heading the category sits under (KG1 groups by language). */
  group?: string;
}

export const KG_CATEGORIES: Record<number, KgCategory[]> = {
  // KG1: letters only (no words, sentences or numbers)
  [-3]: [
    { id: 'en-songs', title: 'English Alphabet Songs', titleAr: 'أناشيد الحروف الإنجليزية', emoji: '🎵', lang: 'en', group: 'English Letters · الحروف الإنجليزية' },
    { id: 'en-recognition', title: 'English Letter Recognition', titleAr: 'التعرّف على الحروف الإنجليزية', emoji: '🔤', lang: 'en', group: 'English Letters · الحروف الإنجليزية' },
    { id: 'en-sounds', title: 'English Letter Sounds', titleAr: 'نطق الحروف الإنجليزية', emoji: '🗣️', lang: 'en', group: 'English Letters · الحروف الإنجليزية' },
    { id: 'ar-songs', title: 'Arabic Alphabet Songs', titleAr: 'أناشيد الحروف العربية', emoji: '🎵', lang: 'ar', group: 'Arabic Letters · الحروف العربية' },
    { id: 'ar-recognition', title: 'Arabic Letter Recognition', titleAr: 'التعرّف على الحروف العربية', emoji: '🔤', lang: 'ar', group: 'Arabic Letters · الحروف العربية' },
    { id: 'ar-sounds', title: 'Arabic Letter Sounds', titleAr: 'نطق الحروف العربية', emoji: '🗣️', lang: 'ar', group: 'Arabic Letters · الحروف العربية' },
    { id: 'bedtime', title: 'Bedtime Stories', titleAr: 'قصص قبل النوم', emoji: '🌙', lang: 'both', group: 'Stories · القصص' },
  ],
  // KG2: words and numbers (no sentences)
  [-2]: [
    { id: 'en-words', title: 'English Words', titleAr: 'الكلمات الإنجليزية', emoji: '🍎', lang: 'en' },
    { id: 'ar-words', title: 'Arabic Words', titleAr: 'الكلمات العربية', emoji: '🐫', lang: 'ar' },
    { id: 'numbers', title: 'Numbers', titleAr: 'الأرقام', emoji: '🔢', lang: 'both' },
    { id: 'bedtime', title: 'Bedtime Stories', titleAr: 'قصص قبل النوم', emoji: '🌙', lang: 'both' },
  ],
  // KG3: getting ready for Grade 1
  [-1]: [
    { id: 'en-letters', title: 'English Letters', titleAr: 'الحروف الإنجليزية', emoji: '🔤', lang: 'en' },
    { id: 'ar-letters', title: 'Arabic Letters', titleAr: 'الحروف العربية', emoji: '🔤', lang: 'ar' },
    { id: 'en-words', title: 'English Words', titleAr: 'الكلمات الإنجليزية', emoji: '📖', lang: 'en' },
    { id: 'ar-words', title: 'Arabic Words', titleAr: 'الكلمات العربية', emoji: '📖', lang: 'ar' },
    { id: 'en-sentences', title: 'English Three-Word Sentences', titleAr: 'جمل إنجليزية من ثلاث كلمات', emoji: '💬', lang: 'en' },
    { id: 'ar-sentences', title: 'Arabic Three-Word Sentences', titleAr: 'جمل عربية من ثلاث كلمات', emoji: '💬', lang: 'ar' },
    { id: 'numbers', title: 'Numbers and Counting', titleAr: 'الأرقام والعدّ', emoji: '🔢', lang: 'both' },
    { id: 'bedtime', title: 'Bedtime Stories', titleAr: 'قصص قبل النوم', emoji: '🌙', lang: 'both' },
  ],
};

export const kgCategoriesFor = (grade: number): KgCategory[] => KG_CATEGORIES[grade] ?? [];
