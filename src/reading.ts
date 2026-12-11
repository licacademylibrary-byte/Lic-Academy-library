// Reading Stories: short stories written for each grade (public/reading/g<grade>.json), each with a quiz.
// Grades 1–3 about 100 words, Grades 4–6 about 120, Grades 7–9 150–200.
import { primeQuiz, type QuizQuestion } from './quizzes';

export interface ReadingStory {
  id: string;
  lang: 'en' | 'ar';
  emoji: string;
  title: string;
  paragraphs: string[];
  quiz: QuizQuestion[];
}

const cache = new Map<number, Promise<ReadingStory[]>>();

/** The grade's Reading Stories (empty when the grade has none yet). Their quizzes are registered for StoryQuiz. */
export function loadReading(grade: number): Promise<ReadingStory[]> {
  let p = cache.get(grade);
  if (!p) {
    p = fetch(`${import.meta.env.BASE_URL}reading/g${grade}.json`)
      .then((r) => (r.ok ? r.json() : { stories: [] }))
      .then((d: { stories?: ReadingStory[] }) => {
        const list = Array.isArray(d.stories) ? d.stories : [];
        for (const s of list) primeQuiz(s.id, { language: s.lang, questions: s.quiz });
        return list;
      })
      .catch(() => {
        cache.delete(grade); // network trouble: try again next time
        return [];
      });
    cache.set(grade, p);
  }
  return p;
}

export const wordCount = (s: ReadingStory) => s.paragraphs.join(' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
