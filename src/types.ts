export type UserRole = 'student' | 'teacher' | 'admin';
export type StoryLanguage = 'en' | 'ar';

export interface UserAccount {
  id: number;
  username: string;
  fullName: string;
  role: UserRole;
  grade: number | null;
  isActive: boolean;
  hasPassword: boolean;
  createdAt: string;
  /** Admins only: grades they manage, e.g. "1,2,3" or "-3,-2,-1" (KG). Empty = every grade. */
  scope?: string | null;
}

export interface QuizQuestion {
  id: number;
  storyId: number;
  questionOrder: number;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StorySceneMeta {
  stage: 1 | 2 | 3 | 4 | 5 | 6;
  motif: string;
  timeOfDay: 'morning' | 'noon' | 'afternoon' | 'golden' | 'dusk' | 'starlight';
  mood: string;
  protagonistColor: string;
  companionType: 'rabbit' | 'sparrow' | 'squirrel' | 'owl' | 'butterfly' | 'friend';
  propType:
    | 'key'
    | 'book'
    | 'lantern'
    | 'compass'
    | 'palette'
    | 'plant'
    | 'bridge'
    | 'boat'
    | 'stars';
  accentColor: string;
}

export interface StoryPage {
  id?: number;
  storyId?: number;
  pageNumber: number;
  textEn: string;
  textAr: string;
  scenePrompt: string;
  imageUrl: string | null;
  sceneMeta?: StorySceneMeta | null;
}

export interface Story {
  id: number;
  title: string;
  titleEn: string;
  titleAr: string;
  language: StoryLanguage;
  grade: number;
  theme: string;
  readingMinutes: number;
  summary: string;
  summaryEn: string;
  summaryAr: string;
  moral: string;
  moralEn: string;
  moralAr: string;
  coverMotif: string;
  coverImageUrl: string | null;
  characterGuide: string;
  paragraphs: string[];
  pagesCount: number;
  questionsCount: number;
  createdAt: string;
}

export interface StoryWithQuiz extends Story {
  pages: StoryPage[];
  questions: QuizQuestion[];
}

export interface ReadingProgressItem {
  id: number;
  storyId: number;
  storyTitle: string;
  language: StoryLanguage;
  grade: number;
  theme: string;
  quizScore: number;
  quizTotal: number;
  percentage: number;
  completedAt: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  earnedDetail?: string;
}

export interface StudentProfileData {
  user: UserAccount;
  stats: {
    storiesCompleted: number;
    englishCompleted: number;
    arabicCompleted: number;
    averageScore: number;
    bestScore: number;
    totalCorrectAnswers: number;
  };
  history: ReadingProgressItem[];
  achievements: AchievementBadge[];
}

export interface TeacherStudentRow {
  id: number;
  username: string;
  fullName: string;
  grade: number;
  isActive: boolean;
  storiesCompleted: number;
  englishCount: number;
  arabicCount: number;
  averageScore: number;
  lastActiveAt: string | null;
}

export interface TeacherDashboardData {
  summary: {
    totalStudents: number;
    activeReaders: number;
    totalCompletions: number;
    schoolAverageScore: number;
  };
  gradeBreakdown: Array<{
    grade: number;
    studentCount: number;
    completions: number;
    averageScore: number;
  }>;
  students: TeacherStudentRow[];
  recentActivity: Array<{
    id: number;
    studentName: string;
    studentGrade: number;
    storyTitle: string;
    language: StoryLanguage;
    quizScore: number;
    quizTotal: number;
    percentage: number;
    completedAt: string;
  }>;
}
