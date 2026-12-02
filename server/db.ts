import Database from 'better-sqlite3';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { rebuildRepeatedPages } from './rebuildRepeatedPages.ts';
import { SEED_SAMPLE_STUDENTS } from './seedData.ts';
import { buildFullCurriculumCatalog } from './storyCatalog.ts';
import {
  buildSixPagesFromStoryData,
  pickCoverImageForStory,
  type RichBookStory,
} from './storyPageBuilder.ts';

const dataDir = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'academy.db');
export const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string | null | undefined): boolean {
  if (!storedHash || !storedHash.includes(':')) {
    return false;
  }
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) {
    return false;
  }
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

export function timingSafeSecretCompare(input: string, secret: string): boolean {
  const h1 = crypto.createHmac('sha256', SESSION_SECRET).update(input).digest();
  const h2 = crypto.createHmac('sha256', SESSION_SECRET).update(secret).digest();
  return crypto.timingSafeEqual(h1, h2);
}

export interface SessionPayload {
  uid: number;
  role: 'student' | 'teacher' | 'admin';
  exp: number;
}

export function signSessionToken(uid: number, role: 'student' | 'teacher' | 'admin'): string {
  const payload: SessionPayload = {
    uid,
    role,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) {
    return null;
  }
  const [encoded, sig] = parts;
  if (!encoded || !sig) {
    return null;
  }
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload;
    if (
      typeof parsed.uid !== 'number' ||
      !['student', 'teacher', 'admin'].includes(parsed.role) ||
      typeof parsed.exp !== 'number' ||
      parsed.exp < Date.now()
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function initDatabase(): void {
  try {
    const cols = db.prepare('PRAGMA table_info(users)').all() as Array<{ name: string }>;
    if (cols.length && !cols.some((c) => c.name === 'scope')) db.exec('ALTER TABLE users ADD COLUMN scope TEXT');
  } catch {
    /* table not created yet */
  }
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      full_name TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('student', 'teacher', 'admin')),
      grade INTEGER CHECK(grade IS NULL OR (grade >= -3 AND grade <= 9)), -- KG1..KG3 = -3..-1
      password_hash TEXT,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      scope TEXT -- admins: grades they manage; teachers: grades they teach. e.g. "1,2,3" or "-3,-2,-1" (KG); NULL = every grade
    );

    CREATE TABLE IF NOT EXISTS stories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      title_en TEXT NOT NULL DEFAULT '',
      title_ar TEXT NOT NULL DEFAULT '',
      language TEXT NOT NULL CHECK(language IN ('en', 'ar')),
      grade INTEGER NOT NULL CHECK(grade >= 1 AND grade <= 9),
      theme TEXT NOT NULL,
      reading_minutes INTEGER NOT NULL DEFAULT 4,
      summary TEXT NOT NULL,
      summary_en TEXT NOT NULL DEFAULT '',
      summary_ar TEXT NOT NULL DEFAULT '',
      moral TEXT NOT NULL,
      moral_en TEXT NOT NULL DEFAULT '',
      moral_ar TEXT NOT NULL DEFAULT '',
      cover_motif TEXT NOT NULL DEFAULT 'book',
      cover_image_url TEXT,
      character_guide TEXT NOT NULL DEFAULT '',
      paragraphs_json TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS story_pages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      story_id INTEGER NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
      page_number INTEGER NOT NULL CHECK(page_number >= 1 AND page_number <= 6),
      text_en TEXT NOT NULL,
      text_ar TEXT NOT NULL,
      scene_prompt TEXT NOT NULL DEFAULT '',
      image_url TEXT,
      scene_meta_json TEXT,
      UNIQUE(story_id, page_number)
    );

    CREATE TABLE IF NOT EXISTS quiz_questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      story_id INTEGER NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
      question_order INTEGER NOT NULL DEFAULT 0,
      prompt TEXT NOT NULL,
      options_json TEXT NOT NULL,
      correct_index INTEGER NOT NULL CHECK(correct_index >= 0 AND correct_index <= 3),
      explanation TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS reading_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      story_id INTEGER NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
      quiz_score INTEGER NOT NULL,
      quiz_total INTEGER NOT NULL,
      completed_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_progress_user ON reading_progress(user_id);
    CREATE INDEX IF NOT EXISTS idx_progress_story ON reading_progress(story_id);
    CREATE INDEX IF NOT EXISTS idx_stories_grade_lang ON stories(grade, language);
    CREATE INDEX IF NOT EXISTS idx_story_pages_story ON story_pages(story_id, page_number);
  `);

  // Backward-compatible schema migration for existing academy.db instances
  const storyCols = db.prepare('PRAGMA table_info(stories)').all() as Array<{ name: string }>;
  const colNames = new Set(storyCols.map((c) => c.name));
  const addColumnMigrations: Array<[string, string]> = [
    ['title_en', "ALTER TABLE stories ADD COLUMN title_en TEXT NOT NULL DEFAULT ''"],
    ['title_ar', "ALTER TABLE stories ADD COLUMN title_ar TEXT NOT NULL DEFAULT ''"],
    ['summary_en', "ALTER TABLE stories ADD COLUMN summary_en TEXT NOT NULL DEFAULT ''"],
    ['summary_ar', "ALTER TABLE stories ADD COLUMN summary_ar TEXT NOT NULL DEFAULT ''"],
    ['moral_en', "ALTER TABLE stories ADD COLUMN moral_en TEXT NOT NULL DEFAULT ''"],
    ['moral_ar', "ALTER TABLE stories ADD COLUMN moral_ar TEXT NOT NULL DEFAULT ''"],
    ['cover_image_url', 'ALTER TABLE stories ADD COLUMN cover_image_url TEXT'],
    ['character_guide', "ALTER TABLE stories ADD COLUMN character_guide TEXT NOT NULL DEFAULT ''"],
  ];
  for (const [col, sql] of addColumnMigrations) {
    if (!colNames.has(col)) {
      db.exec(sql);
    }
  }

  const fullCatalog = buildFullCurriculumCatalog();
  const catalogByKey = new Map<string, RichBookStory>();
  for (const s of fullCatalog) {
    catalogByKey.set(`${s.language}:${s.title}`, s);
  }

  const existingStoryRows = db
    .prepare(
      'SELECT id, title, title_en, title_ar, language, grade, theme, summary, moral, cover_motif, cover_image_url, paragraphs_json FROM stories'
    )
    .all() as Array<{
    id: number;
    title: string;
    title_en: string;
    title_ar: string;
    language: 'en' | 'ar';
    grade: number;
    theme: string;
    summary: string;
    moral: string;
    cover_motif: string;
    cover_image_url: string | null;
    paragraphs_json: string;
  }>;

  const existingKeys = new Set(existingStoryRows.map((r) => `${r.language}:${r.title}`));
  const missingStories = fullCatalog.filter((s) => !existingKeys.has(`${s.language}:${s.title}`));

  const insertPage = db.prepare(`
    INSERT OR IGNORE INTO story_pages (story_id, page_number, text_en, text_ar, scene_prompt, image_url, scene_meta_json)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  if (missingStories.length > 0) {
    const insertStory = db.prepare(`
      INSERT INTO stories (
        title, title_en, title_ar, language, grade, theme, reading_minutes,
        summary, summary_en, summary_ar, moral, moral_en, moral_ar,
        cover_motif, cover_image_url, character_guide, paragraphs_json
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const insertQuestion = db.prepare(`
      INSERT INTO quiz_questions (story_id, question_order, prompt, options_json, correct_index, explanation)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const seedMissingStories = db.transaction(() => {
      for (const s of missingStories) {
        const res = insertStory.run(
          s.title,
          s.titleEn,
          s.titleAr,
          s.language,
          s.grade,
          s.theme,
          s.readingMinutes,
          s.summary,
          s.summaryEn,
          s.summaryAr,
          s.moral,
          s.moralEn,
          s.moralAr,
          s.coverMotif,
          s.coverImageUrl,
          s.characterGuide,
          JSON.stringify(s.paragraphs)
        );
        const storyId = Number(res.lastInsertRowid);
        for (const page of s.pages) {
          insertPage.run(
            storyId,
            page.pageNumber,
            page.textEn,
            page.textAr,
            page.scenePrompt,
            page.imageUrl,
            JSON.stringify(page.sceneMeta)
          );
        }
        s.questions.forEach((q, idx) => {
          insertQuestion.run(
            storyId,
            idx + 1,
            q.prompt,
            JSON.stringify(q.options),
            q.correctIndex,
            q.explanation
          );
        });
      }
    });

    seedMissingStories();
  }

  // Ensure every existing story row has bilingual fields, cover art, and 6 sequential pages
  const pageCountRows = db
    .prepare('SELECT story_id, COUNT(*) as cnt FROM story_pages GROUP BY story_id')
    .all() as Array<{ story_id: number; cnt: number }>;
  const pageCountByStory = new Map(pageCountRows.map((r) => [r.story_id, r.cnt]));

  const storiesNeedingSync = existingStoryRows.filter(
    (r) =>
      !r.title_en ||
      !r.title_ar ||
      !r.cover_image_url ||
      (pageCountByStory.get(r.id) ?? 0) < 6
  );

  if (storiesNeedingSync.length > 0) {
    const updateStoryMeta = db.prepare(`
      UPDATE stories
      SET title_en = ?, title_ar = ?, summary_en = ?, summary_ar = ?,
          moral_en = ?, moral_ar = ?, cover_image_url = COALESCE(cover_image_url, ?),
          character_guide = CASE WHEN character_guide = '' THEN ? ELSE character_guide END
      WHERE id = ?
    `);

    const syncExisting = db.transaction(() => {
      storiesNeedingSync.forEach((row, idx) => {
        const matched = catalogByKey.get(`${row.language}:${row.title}`);
        let parsedParas: string[] = [];
        try {
          parsedParas = JSON.parse(row.paragraphs_json) as string[];
        } catch {
          parsedParas = [row.summary];
        }

        const titleEn =
          matched?.titleEn ??
          (row.language === 'en' ? row.title : `${row.theme} — Grade ${row.grade}`);
        const titleAr =
          matched?.titleAr ??
          (row.language === 'ar' ? row.title : `${row.title} (الصف ${row.grade})`);
        const summaryEn =
          matched?.summaryEn ??
          (row.language === 'en' ? row.summary : `Illustrated Grade ${row.grade} story about ${row.theme}.`);
        const summaryAr =
          matched?.summaryAr ??
          (row.language === 'ar' ? row.summary : `قصة مصورة للصف ${row.grade} حول ${row.theme}.`);
        const moralEn =
          matched?.moralEn ??
          (row.language === 'en' ? row.moral : 'Kindness and patience build strong friendships.');
        const moralAr =
          matched?.moralAr ??
          (row.language === 'ar' ? row.moral : 'اللطف والصبر والتعاون تقود إلى النجاح.');
        const coverUrl =
          matched?.coverImageUrl ?? pickCoverImageForStory(row.cover_motif, row.grade, row.title, idx);
        const guide =
          matched?.characterGuide ??
          `Consistent young protagonist in ${row.theme} setting.`;

        updateStoryMeta.run(
          titleEn,
          titleAr,
          summaryEn,
          summaryAr,
          moralEn,
          moralAr,
          coverUrl,
          guide,
          row.id
        );

        if ((pageCountByStory.get(row.id) ?? 0) < 6) {
          const pages =
            matched?.pages ??
            buildSixPagesFromStoryData({
              title: row.title,
              titleEn,
              titleAr,
              language: row.language,
              grade: row.grade,
              theme: row.theme,
              summary: row.summary,
              moral: row.moral,
              coverMotif: row.cover_motif,
              paragraphs: parsedParas,
            });
          for (const page of pages) {
            insertPage.run(
              row.id,
              page.pageNumber,
              page.textEn,
              page.textAr,
              page.scenePrompt,
              page.imageUrl,
              JSON.stringify(page.sceneMeta)
            );
          }
        }
      });
    });

    syncExisting();
  }

  const studentCountRow = db
    .prepare("SELECT COUNT(*) as count FROM users WHERE role = 'student'")
    .get() as { count: number };

  if (studentCountRow.count === 0) {
    const allStories = db
      .prepare('SELECT id FROM stories ORDER BY id ASC LIMIT 20')
      .all() as Array<{ id: number }>;

    const insertStudent = db.prepare(`
      INSERT INTO users (username, full_name, role, grade, password_hash, is_active)
      VALUES (?, ?, 'student', ?, NULL, 1)
    `);
    const insertProgress = db.prepare(`
      INSERT INTO reading_progress (user_id, story_id, quiz_score, quiz_total, completed_at)
      VALUES (?, ?, ?, ?, datetime('now', ?))
    `);

    const seedStudents = db.transaction(() => {
      for (const st of SEED_SAMPLE_STUDENTS) {
        const uRes = insertStudent.run(st.username, st.fullName, st.grade);
        const userId = Number(uRes.lastInsertRowid);
        for (const comp of st.completions) {
          const storyRow = allStories[comp.storyIndex];
          if (storyRow) {
            insertProgress.run(userId, storyRow.id, comp.score, 4, `-${comp.daysAgo} days`);
          }
        }
      }
    });

    seedStudents();
  }

  // Stories whose pages repeat get their own sentences spread over the 6 pages (no new text).
  rebuildRepeatedPages(db);
}

export interface DbUserRow {
  id: number;
  username: string;
  full_name: string;
  role: 'student' | 'teacher' | 'admin';
  grade: number | null;
  password_hash: string | null;
  is_active: number;
  created_at: string;
  scope?: string | null;
}

/** Grades an admin manages or a teacher teaches (null = every grade). Students have no scope. */
export function scopeGrades(row: Pick<DbUserRow, 'role' | 'scope'> | null | undefined): number[] | null {
  if (!row || (row.role !== 'admin' && row.role !== 'teacher') || !row.scope) return null;
  const list = row.scope.split(',').map((x) => Number(x.trim())).filter((n) => Number.isInteger(n));
  return list.length ? list : null;
}

export function serializeUser(row: DbUserRow) {
  return {
    id: row.id,
    username: row.username,
    fullName: row.full_name,
    role: row.role,
    grade: row.grade,
    isActive: row.is_active === 1,
    hasPassword: Boolean(row.password_hash),
    createdAt: row.created_at,
    scope: row.scope ?? null,
  };
}

export function computeStudentAchievements(
  history: Array<{
    storyId: number;
    language: 'en' | 'ar';
    grade: number;
    quizScore: number;
    quizTotal: number;
    percentage: number;
  }>,
  studentGrade: number | null
) {
  const uniqueStories = new Set(history.map((h) => h.storyId));
  const enStories = new Set(history.filter((h) => h.language === 'en').map((h) => h.storyId));
  const arStories = new Set(history.filter((h) => h.language === 'ar').map((h) => h.storyId));
  const hasPerfect = history.some((h) => h.quizTotal > 0 && h.quizScore === h.quizTotal);
  const avgPct =
    history.length > 0
      ? Math.round(history.reduce((acc, h) => acc + h.percentage, 0) / history.length)
      : 0;

  let gradeMasteryEarned = false;
  let gradeTargetCount = 0;
  let gradeCompletedCount = 0;
  if (studentGrade !== null) {
    const gradeStories = db
      .prepare('SELECT id FROM stories WHERE grade = ?')
      .all(studentGrade) as Array<{ id: number }>;
    gradeTargetCount = gradeStories.length;
    const completedInGrade = new Set(
      history.filter((h) => h.grade === studentGrade).map((h) => h.storyId)
    );
    gradeCompletedCount = completedInGrade.size;
    gradeMasteryEarned = gradeTargetCount > 0 && gradeCompletedCount >= gradeTargetCount;
  }

  return [
    {
      id: 'first-story',
      title: 'First Chapter',
      description: 'Complete your first short story and comprehension quiz.',
      earned: uniqueStories.size >= 1,
      earnedDetail: `${uniqueStories.size}/1 story`,
    },
    {
      id: 'bilingual-explorer',
      title: 'Bilingual Explorer',
      description: 'Complete at least one English story and one Arabic story.',
      earned: enStories.size >= 1 && arStories.size >= 1,
      earnedDetail: `${enStories.size} EN · ${arStories.size} AR`,
    },
    {
      id: 'quiz-ace',
      title: 'Comprehension Ace',
      description: 'Score 100% on any reading comprehension quiz.',
      earned: hasPerfect,
      earnedDetail: hasPerfect ? 'Perfect score achieved' : 'Score 100% to unlock',
    },
    {
      id: 'dedicated-reader',
      title: 'Dedicated Reader',
      description: 'Finish 5 distinct stories across the academy library.',
      earned: uniqueStories.size >= 5,
      earnedDetail: `${Math.min(uniqueStories.size, 5)}/5 stories`,
    },
    {
      id: 'scholar-honors',
      title: 'Academy Scholar',
      description: 'Maintain an 85% or higher average across 3+ quizzes.',
      earned: history.length >= 3 && avgPct >= 85,
      earnedDetail: history.length >= 3 ? `${avgPct}% average` : `${history.length}/3 quizzes`,
    },
    {
      id: 'grade-champion',
      title: studentGrade ? `Grade ${studentGrade} Champion` : 'Grade Champion',
      description: 'Complete every story assigned to your grade level.',
      earned: gradeMasteryEarned,
      earnedDetail:
        studentGrade && gradeTargetCount > 0
          ? `${gradeCompletedCount}/${gradeTargetCount} in Grade ${studentGrade}`
          : 'Assign a grade to track',
    },
  ];
}
