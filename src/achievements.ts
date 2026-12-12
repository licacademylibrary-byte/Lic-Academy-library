// Achievement badges, each worked out from the person's real activity (never awarded by hand).
import { streak, totalSeconds, type Activity } from './activity';
import { passed, type QuizResult } from './quizzes';
import { isPlayable, type LibraryVideo } from './videoLibrary';
import { gradeLabel } from './grades';

export interface Badge {
  id: string;
  title: string;
  detail: string;
  icon: 'book' | 'books' | 'library' | 'star' | 'crown' | 'target' | 'flame' | 'clock' | 'globe' | 'trophy' | 'flask';
  have: number;
  need: number;
  earned: boolean;
}

export interface StatsInput {
  activity: Activity;
  watched: Set<string>;
  results: Record<string, QuizResult>;
  catalog: LibraryVideo[];
  grade: number | null;
  /** Science Lab totals (completed experiments, perfect lab quizzes, experiments with every challenge done). */
  labs?: { completed: number; perfect: number; allChallenges: number };
}

export function readingStats({ activity, watched, results }: StatsInput) {
  const quizList = Object.values(results);
  const passedCount = quizList.filter(passed).length;
  const avg = quizList.length
    ? Math.round(quizList.reduce((a, r) => a + (r.total ? r.score / r.total : 0), 0) / quizList.length * 100)
    : null;
  return {
    finished: watched.size,
    minutes: Math.round(totalSeconds(activity) / 60),
    quizzesTaken: quizList.length,
    quizzesPassed: passedCount,
    averageQuiz: avg,
    streak: streak(activity),
    perfect: quizList.filter((r) => r.total > 0 && r.score === r.total).length,
  };
}

export function badges(input: StatsInput): Badge[] {
  const s = readingStats(input);
  const byId = new Map(input.catalog.map((v) => [v.id, v]));
  const langs = new Set([...input.watched].map((id) => byId.get(id)?.language).filter(Boolean));
  const shelf = input.grade !== null ? input.catalog.filter((v) => v.grade === input.grade && isPlayable(v)) : [];
  const shelfDone = shelf.filter((v) => input.watched.has(v.id)).length;
  const list: Array<Omit<Badge, 'earned'>> = [
    { id: 'first', title: 'First story', detail: 'Finish your first story', icon: 'book', have: s.finished, need: 1 },
    { id: 'five', title: 'Story explorer', detail: 'Finish 5 stories', icon: 'books', have: s.finished, need: 5 },
    { id: 'ten', title: 'Bookworm', detail: 'Finish 10 stories', icon: 'books', have: s.finished, need: 10 },
    { id: 'twentyfive', title: 'Story master', detail: 'Finish 25 stories', icon: 'library', have: s.finished, need: 25 },
    { id: 'quiz', title: 'Quiz star', detail: 'Pass your first quiz (60% or more)', icon: 'star', have: s.quizzesPassed, need: 1 },
    { id: 'quiz5', title: 'Quiz champion', detail: 'Pass 5 quizzes', icon: 'trophy', have: s.quizzesPassed, need: 5 },
    { id: 'perfect', title: 'Perfect score', detail: 'Get every answer right in a quiz', icon: 'crown', have: s.perfect, need: 1 },
    { id: 'streak3', title: '3-day streak', detail: 'Read or watch 3 days in a row', icon: 'flame', have: s.streak, need: 3 },
    { id: 'streak7', title: 'Week streak', detail: 'Read or watch 7 days in a row', icon: 'flame', have: s.streak, need: 7 },
    { id: 'hour', title: 'One hour of stories', detail: 'Spend 60 minutes with stories', icon: 'clock', have: s.minutes, need: 60 },
    { id: 'bilingual', title: 'Bilingual reader', detail: 'Finish an Arabic and an English story', icon: 'globe', have: langs.size, need: 2 },
  ];
  const labs = input.labs ?? { completed: 0, perfect: 0, allChallenges: 0 };
  list.push(
    { id: 'lab1', title: 'Young scientist', detail: 'Complete a Science Lab experiment', icon: 'flask', have: labs.completed, need: 1 },
    { id: 'labchallenges', title: 'Challenge master', detail: 'Finish every challenge in a Science Lab experiment', icon: 'target', have: labs.allChallenges, need: 1 },
    { id: 'labperfect', title: 'Lab genius', detail: 'Get every answer right in a lab quiz', icon: 'crown', have: labs.perfect, need: 1 },
  );
  if (shelf.length) {
    list.push({
      id: 'shelf',
      title: `${gradeLabel(input.grade)} complete`,
      detail: `Finish every story in ${gradeLabel(input.grade)}`,
      icon: 'target',
      have: shelfDone,
      need: shelf.length,
    });
  }
  return list.map((b) => ({ ...b, have: Math.min(b.have, b.need), earned: b.have >= b.need }));
}
