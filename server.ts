import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import {
  IMAGE_MEDIA_DIR,
  coverUrlFor,
  pageImageUrlFor,
  resolveConfinedPath,
} from './server/media.ts';
import {
  buildCredentialsExcelBase64,
  extractStudentsFromUpload,
  generateStudentPassword,
  transliterateToUsernameBase,
  type CredentialRow,
} from './server/bulkImport.ts';
import {
  computeStudentAchievements,
  db,
  hashPassword,
  initDatabase,
  serializeUser,
  scopeGrades,
  signSessionToken,
  timingSafeSecretCompare,
  verifyPassword,
  verifySessionToken,
  type DbUserRow,
} from './server/db.ts';
import { buildSixPagesFromStoryData } from './server/storyPageBuilder.ts';

initDatabase();

const app = express();
app.use(express.json({ limit: '1mb' }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

interface AuthenticatedRequest extends express.Request {
  currentUser?: DbUserRow;
}

function getEnvAdminPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function getBearerToken(req: express.Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return null;
  }
  return header.slice(7).trim();
}

function getOptionalAuthUser(req: express.Request): DbUserRow | null {
  const token = getBearerToken(req);
  if (!token) return null;
  const payload = verifySessionToken(token);
  if (!payload) return null;
  const user = db
    .prepare('SELECT * FROM users WHERE id = ? AND is_active = 1')
    .get(payload.uid) as DbUserRow | undefined;
  return user ?? null;
}

function requireAuth(
  req: AuthenticatedRequest,
  res: express.Response,
  next: express.NextFunction
): void {
  const token = getBearerToken(req);
  if (!token) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  const payload = verifySessionToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Invalid or expired session' });
    return;
  }
  const user = db
    .prepare('SELECT * FROM users WHERE id = ? AND is_active = 1')
    .get(payload.uid) as DbUserRow | undefined;
  if (!user) {
    res.status(401).json({ error: 'Account unavailable' });
    return;
  }
  req.currentUser = user;
  next();
}

function requireRole(roles: Array<'student' | 'teacher' | 'admin'>) {
  return (req: AuthenticatedRequest, res: express.Response, next: express.NextFunction): void => {
    if (!req.currentUser || !roles.includes(req.currentUser.role)) {
      res.status(403).json({ error: 'Insufficient permissions' });
      return;
    }
    next();
  };
}

// ---------- AUTH ROUTES ----------

app.get('/api/auth/status', (_req, res) => {
  const envPass = getEnvAdminPasscode();
  const adminCountRow = db
    .prepare("SELECT COUNT(*) as count FROM users WHERE role = 'admin' AND password_hash IS NOT NULL AND is_active = 1")
    .get() as { count: number };

  res.json({
    needsAdminSetup: !envPass && adminCountRow.count === 0,
    hasEnvAdminPasscode: Boolean(envPass),
  });
});

app.post('/api/auth/setup-admin', (req, res) => {
  const envPass = getEnvAdminPasscode();
  if (envPass) {
    res.status(409).json({ error: 'Admin passcode is configured via environment secret' });
    return;
  }

  const existingAdmin = db
    .prepare("SELECT id FROM users WHERE role = 'admin' AND password_hash IS NOT NULL")
    .get() as { id: number } | undefined;
  if (existingAdmin) {
    res.status(409).json({ error: 'Initial admin account has already been claimed' });
    return;
  }

  const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const fullName = typeof req.body?.fullName === 'string' ? req.body.fullName.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!/^[a-zA-Z0-9._-]{3,32}$/.test(username)) {
    res.status(400).json({ error: 'Username must be 3–32 characters (letters, numbers, ., _, -)' });
    return;
  }
  if (fullName.length < 2 || fullName.length > 80) {
    res.status(400).json({ error: 'Full name must be 2–80 characters' });
    return;
  }
  if (password.length < 6 || password.length > 100) {
    res.status(400).json({ error: 'Password must be at least 6 characters' });
    return;
  }

  const collision = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (collision) {
    res.status(409).json({ error: 'Username is already taken' });
    return;
  }

  const result = db
    .prepare(
      `INSERT INTO users (username, full_name, role, grade, password_hash, is_active)
       VALUES (?, ?, 'admin', NULL, ?, 1)`
    )
    .run(username, fullName, hashPassword(password));

  const created = db
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(Number(result.lastInsertRowid)) as DbUserRow;

  const token = signSessionToken(created.id, created.role);
  res.status(201).json({
    token,
    user: serializeUser(created),
  });
});

app.post('/api/auth/login', (req, res) => {
  const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!username || !password) {
    res.status(400).json({ error: 'Username and password are required' });
    return;
  }

  const envPass = getEnvAdminPasscode();
  if (envPass && username.toLowerCase() === 'admin') {
    if (!timingSafeSecretCompare(password, envPass)) {
      res.status(401).json({ error: 'Invalid username or password' });
      return;
    }
    let adminUser = db
      .prepare("SELECT * FROM users WHERE username = 'admin' AND role = 'admin'")
      .get() as DbUserRow | undefined;
    if (!adminUser) {
      const resInsert = db
        .prepare(
          `INSERT INTO users (username, full_name, role, grade, password_hash, is_active)
           VALUES ('admin', 'Academy Administrator', 'admin', NULL, NULL, 1)`
        )
        .run();
      adminUser = db
        .prepare('SELECT * FROM users WHERE id = ?')
        .get(Number(resInsert.lastInsertRowid)) as DbUserRow;
    }
    if (adminUser.is_active !== 1) {
      res.status(403).json({ error: 'Account is disabled' });
      return;
    }
    const token = signSessionToken(adminUser.id, adminUser.role);
    res.json({ token, user: serializeUser(adminUser) });
    return;
  }

  const user = db
    .prepare('SELECT * FROM users WHERE username = ?')
    .get(username) as DbUserRow | undefined;

  if (!user || !verifyPassword(password, user.password_hash)) {
    res.status(401).json({ error: 'Invalid username or password' });
    return;
  }
  if (user.is_active !== 1) {
    res.status(403).json({ error: 'Account is currently inactive. Contact your administrator.' });
    return;
  }

  const token = signSessionToken(user.id, user.role);
  res.json({ token, user: serializeUser(user) });
});

app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res) => {
  res.json({ user: serializeUser(req.currentUser!) });
});

// ---------- PUBLIC STORY & QUIZ ROUTES ----------

interface DbStoryRow {
  id: number;
  title: string;
  title_en: string;
  title_ar: string;
  language: 'en' | 'ar';
  grade: number;
  theme: string;
  reading_minutes: number;
  summary: string;
  summary_en: string;
  summary_ar: string;
  moral: string;
  moral_en: string;
  moral_ar: string;
  cover_motif: string;
  cover_image_url: string | null;
  character_guide: string;
  paragraphs_json: string;
  created_at: string;
  questions_count?: number;
  pages_count?: number;
}

interface DbStoryPageRow {
  id: number;
  story_id: number;
  page_number: number;
  text_en: string;
  text_ar: string;
  scene_prompt: string;
  image_url: string | null;
  scene_meta_json: string | null;
}

interface DbQuestionRow {
  id: number;
  story_id: number;
  question_order: number;
  prompt: string;
  options_json: string;
  correct_index: number;
  explanation: string;
}

function mapStory(row: DbStoryRow) {
  let paragraphs: string[] = [];
  try {
    paragraphs = JSON.parse(row.paragraphs_json) as string[];
  } catch {
    paragraphs = [row.summary];
  }
  return {
    id: row.id,
    title: row.title,
    titleEn: row.title_en || row.title,
    titleAr: row.title_ar || row.title,
    language: row.language,
    grade: row.grade,
    theme: row.theme,
    readingMinutes: row.reading_minutes,
    summary: row.summary,
    summaryEn: row.summary_en || row.summary,
    summaryAr: row.summary_ar || row.summary,
    moral: row.moral,
    moralEn: row.moral_en || row.moral,
    moralAr: row.moral_ar || row.moral,
    coverMotif: row.cover_motif,
    coverImageUrl: coverUrlFor(row),
    characterGuide: row.character_guide || '',
    paragraphs,
    pagesCount: row.pages_count ?? 6,
    questionsCount: row.questions_count ?? 0,
    createdAt: row.created_at,
  };
}

function mapStoryPage(row: DbStoryPageRow) {
  let sceneMeta: unknown = null;
  if (row.scene_meta_json) {
    try {
      sceneMeta = JSON.parse(row.scene_meta_json);
    } catch {
      sceneMeta = null;
    }
  }
  return {
    id: row.id,
    storyId: row.story_id,
    pageNumber: row.page_number,
    textEn: row.text_en,
    textAr: row.text_ar,
    scenePrompt: row.scene_prompt,
    imageUrl: pageImageUrlFor(row),
    sceneMeta,
  };
}

function mapQuestion(row: DbQuestionRow) {
  return {
    id: row.id,
    storyId: row.story_id,
    questionOrder: row.question_order,
    prompt: row.prompt,
    options: JSON.parse(row.options_json) as string[],
    correctIndex: row.correct_index,
    explanation: row.explanation,
  };
}

app.get('/api/stories', (req, res) => {
  const authUser = getOptionalAuthUser(req);
  const gradeParam = req.query.grade ? Number(req.query.grade) : null;
  const languageParam =
    req.query.language === 'en' || req.query.language === 'ar' ? req.query.language : null;

  let query = `
    SELECT s.*,
           (SELECT COUNT(*) FROM quiz_questions q WHERE q.story_id = s.id) as questions_count,
           (SELECT COUNT(*) FROM story_pages sp WHERE sp.story_id = s.id) as pages_count
    FROM stories s
  `;
  const conditions: string[] = [];
  const params: Array<string | number> = [];

  if (authUser && authUser.role === 'student' && authUser.grade !== null) {
    conditions.push('s.grade = ?');
    params.push(authUser.grade);
  } else if (gradeParam !== null && Number.isInteger(gradeParam) && gradeParam >= 1 && gradeParam <= 9) {
    conditions.push('s.grade = ?');
    params.push(gradeParam);
  }
  if (languageParam) {
    conditions.push('s.language = ?');
    params.push(languageParam);
  }

  if (conditions.length > 0) {
    query += ` WHERE ${conditions.join(' AND ')}`;
  }

  query += `
    ORDER BY s.grade ASC,
             CASE WHEN s.cover_image_url = '/src/assets/images/golden_key_cover_1795692021597.jpg' THEN 0 ELSE 1 END,
             s.language ASC,
             s.id ASC
  `;

  const rows = db.prepare(query).all(...params) as DbStoryRow[];
  res.json({ stories: rows.map(mapStory) });
});

app.get('/api/stories/:id', (req, res) => {
  const storyId = Number(req.params.id);
  if (!Number.isInteger(storyId) || storyId <= 0) {
    res.status(400).json({ error: 'Invalid story ID' });
    return;
  }

  const row = db
    .prepare(
      `SELECT s.*,
              (SELECT COUNT(*) FROM quiz_questions q WHERE q.story_id = s.id) as questions_count,
              (SELECT COUNT(*) FROM story_pages sp WHERE sp.story_id = s.id) as pages_count
       FROM stories s
       WHERE s.id = ?`
    )
    .get(storyId) as DbStoryRow | undefined;

  if (!row) {
    res.status(404).json({ error: 'Story not found' });
    return;
  }

  // Students only read stories from their own grade.
  const viewer = getOptionalAuthUser(req);
  if (viewer && viewer.role === 'student' && viewer.grade !== null && row.grade !== viewer.grade) {
    res.status(403).json({ error: `This story is for Grade ${row.grade}. Your library shows Grade ${viewer.grade} stories.` });
    return;
  }

  const pageRows = db
    .prepare('SELECT * FROM story_pages WHERE story_id = ? ORDER BY page_number ASC')
    .all(storyId) as DbStoryPageRow[];

  const mapped = mapStory(row);
  const pages =
    pageRows.length === 6
      ? pageRows.map(mapStoryPage)
      : buildSixPagesFromStoryData({
          title: mapped.title,
          titleEn: mapped.titleEn,
          titleAr: mapped.titleAr,
          language: mapped.language,
          grade: mapped.grade,
          theme: mapped.theme,
          summary: mapped.summary,
          moral: mapped.moral,
          coverMotif: mapped.coverMotif,
          paragraphs: mapped.paragraphs,
        });

  const questionRows = db
    .prepare('SELECT * FROM quiz_questions WHERE story_id = ? ORDER BY question_order ASC, id ASC')
    .all(storyId) as DbQuestionRow[];

  res.json({
    story: {
      ...mapped,
      pagesCount: pages.length,
      pages,
      questions: questionRows.map(mapQuestion),
    },
  });
});

// ---------- STORYBOOK MEDIA & BILINGUAL VOICE NARRATION ----------

app.get('/api/media/images/:filename', (req, res) => {
  const filename = String(req.params.filename || '').trim();
  if (!/^[a-zA-Z0-9._-]+\.(png|jpg|jpeg|webp)$/i.test(filename)) {
    res.status(400).json({ error: 'Invalid image filename' });
    return;
  }
  try {
    const filePath = resolveConfinedPath(IMAGE_MEDIA_DIR, filename);
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ error: 'Image not found' });
      return;
    }
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.sendFile(filePath);
  } catch {
    res.status(400).json({ error: 'Invalid image path' });
  }
});

// ---------- STUDENT PROFILE & PROGRESS ROUTES ----------

function buildStudentProfile(user: DbUserRow) {
  const historyRows = db
    .prepare(
      `SELECT rp.id, rp.story_id, rp.quiz_score, rp.quiz_total, rp.completed_at,
              s.title as story_title, s.language, s.grade, s.theme
       FROM reading_progress rp
       JOIN stories s ON s.id = rp.story_id
       WHERE rp.user_id = ?
       ORDER BY rp.completed_at DESC, rp.id DESC`
    )
    .all(user.id) as Array<{
    id: number;
    story_id: number;
    quiz_score: number;
    quiz_total: number;
    completed_at: string;
    story_title: string;
    language: 'en' | 'ar';
    grade: number;
    theme: string;
  }>;

  const history = historyRows.map((r) => ({
    id: r.id,
    storyId: r.story_id,
    storyTitle: r.story_title,
    language: r.language,
    grade: r.grade,
    theme: r.theme,
    quizScore: r.quiz_score,
    quizTotal: r.quiz_total,
    percentage: r.quiz_total > 0 ? Math.round((r.quiz_score / r.quiz_total) * 100) : 0,
    completedAt: r.completed_at,
  }));

  const uniqueStories = new Set(history.map((h) => h.storyId));
  const enStories = new Set(history.filter((h) => h.language === 'en').map((h) => h.storyId));
  const arStories = new Set(history.filter((h) => h.language === 'ar').map((h) => h.storyId));

  const averageScore =
    history.length > 0
      ? Math.round(history.reduce((sum, h) => sum + h.percentage, 0) / history.length)
      : 0;
  const bestScore = history.length > 0 ? Math.max(...history.map((h) => h.percentage)) : 0;
  const totalCorrectAnswers = history.reduce((sum, h) => sum + h.quizScore, 0);

  return {
    user: serializeUser(user),
    stats: {
      storiesCompleted: uniqueStories.size,
      englishCompleted: enStories.size,
      arabicCompleted: arStories.size,
      averageScore,
      bestScore,
      totalCorrectAnswers,
    },
    history,
    achievements: computeStudentAchievements(history, user.grade),
  };
}

app.get('/api/student/profile', requireAuth, (req: AuthenticatedRequest, res) => {
  res.json(buildStudentProfile(req.currentUser!));
});

app.post('/api/student/progress', requireAuth, (req: AuthenticatedRequest, res) => {
  const storyId = Number(req.body?.storyId);
  const answers = req.body?.answers;

  if (!Number.isInteger(storyId) || storyId <= 0 || !Array.isArray(answers)) {
    res.status(400).json({ error: 'Valid storyId and answers array are required' });
    return;
  }

  const story = db.prepare('SELECT id FROM stories WHERE id = ?').get(storyId);
  if (!story) {
    res.status(404).json({ error: 'Story not found' });
    return;
  }

  const questions = db
    .prepare('SELECT id, correct_index FROM quiz_questions WHERE story_id = ? ORDER BY question_order ASC, id ASC')
    .all(storyId) as Array<{ id: number; correct_index: number }>;

  if (questions.length === 0) {
    res.status(400).json({ error: 'This story has no quiz questions yet' });
    return;
  }

  let score = 0;
  questions.forEach((q, idx) => {
    if (answers[idx] === q.correct_index) {
      score += 1;
    }
  });

  db.prepare(
    `INSERT INTO reading_progress (user_id, story_id, quiz_score, quiz_total)
     VALUES (?, ?, ?, ?)`
  ).run(req.currentUser!.id, storyId, score, questions.length);

  const profile = buildStudentProfile(req.currentUser!);
  res.status(201).json({
    quizScore: score,
    quizTotal: questions.length,
    percentage: Math.round((score / questions.length) * 100),
    profile,
  });
});

// ---------- TEACHER DASHBOARD ROUTES ----------

app.get(
  '/api/teacher/dashboard',
  requireAuth,
  requireRole(['teacher', 'admin']),
  (_req: AuthenticatedRequest, res) => {
    const allStudents = db
      .prepare("SELECT * FROM users WHERE role = 'student' ORDER BY grade ASC, full_name ASC")
      .all() as DbUserRow[];
    // A grade-scoped admin (e.g. KG or Grades 1–3) only sees their own grades' students.
    const scope = scopeGrades(_req.currentUser);
    const studentRows = scope ? allStudents.filter((r) => r.grade !== null && scope.includes(r.grade)) : allStudents;

    const progressRows = db
      .prepare(
        `SELECT rp.id, rp.user_id, rp.story_id, rp.quiz_score, rp.quiz_total, rp.completed_at,
                s.title as story_title, s.language, u.full_name as student_name, u.grade as student_grade
         FROM reading_progress rp
         JOIN stories s ON s.id = rp.story_id
         JOIN users u ON u.id = rp.user_id
         WHERE u.role = 'student'
         ORDER BY rp.completed_at DESC, rp.id DESC`
      )
      .all() as Array<{
      id: number;
      user_id: number;
      story_id: number;
      quiz_score: number;
      quiz_total: number;
      completed_at: string;
      story_title: string;
      language: 'en' | 'ar';
      student_name: string;
      student_grade: number | null;
    }>;

    const students = studentRows.map((st) => {
      const rows = progressRows.filter((p) => p.user_id === st.id);
      const uniqueStories = new Set(rows.map((r) => r.story_id));
      const enSet = new Set(rows.filter((r) => r.language === 'en').map((r) => r.story_id));
      const arSet = new Set(rows.filter((r) => r.language === 'ar').map((r) => r.story_id));
      const avg =
        rows.length > 0
          ? Math.round(
              rows.reduce(
                (sum, r) => sum + (r.quiz_total > 0 ? (r.quiz_score / r.quiz_total) * 100 : 0),
                0
              ) / rows.length
            )
          : 0;
      return {
        id: st.id,
        username: st.username,
        fullName: st.full_name,
        grade: st.grade ?? 1,
        isActive: st.is_active === 1,
        storiesCompleted: uniqueStories.size,
        englishCount: enSet.size,
        arabicCount: arSet.size,
        averageScore: avg,
        lastActiveAt: rows[0]?.completed_at ?? null,
      };
    });

    const gradeBreakdown = Array.from({ length: 9 }, (_, i) => i + 1).map((grade) => {
      const inGrade = students.filter((s) => s.grade === grade);
      const gradeProgress = progressRows.filter((p) => p.student_grade === grade);
      const avg =
        gradeProgress.length > 0
          ? Math.round(
              gradeProgress.reduce(
                (sum, r) => sum + (r.quiz_total > 0 ? (r.quiz_score / r.quiz_total) * 100 : 0),
                0
              ) / gradeProgress.length
            )
          : 0;
      return {
        grade,
        studentCount: inGrade.length,
        completions: gradeProgress.length,
        averageScore: avg,
      };
    });

    const schoolAverageScore =
      progressRows.length > 0
        ? Math.round(
            progressRows.reduce(
              (sum, r) => sum + (r.quiz_total > 0 ? (r.quiz_score / r.quiz_total) * 100 : 0),
              0
            ) / progressRows.length
          )
        : 0;

    res.json({
      summary: {
        totalStudents: students.length,
        activeReaders: students.filter((s) => s.storiesCompleted > 0).length,
        totalCompletions: progressRows.length,
        schoolAverageScore,
      },
      gradeBreakdown,
      students,
      recentActivity: progressRows.slice(0, 15).map((r) => ({
        id: r.id,
        studentName: r.student_name,
        studentGrade: r.student_grade ?? 1,
        storyTitle: r.story_title,
        language: r.language,
        quizScore: r.quiz_score,
        quizTotal: r.quiz_total,
        percentage: r.quiz_total > 0 ? Math.round((r.quiz_score / r.quiz_total) * 100) : 0,
        completedAt: r.completed_at,
      })),
    });
  }
);

app.get(
  '/api/teacher/students/:id',
  requireAuth,
  requireRole(['teacher', 'admin']),
  (req: AuthenticatedRequest, res) => {
    const studentId = Number(req.params.id);
    if (!Number.isInteger(studentId) || studentId <= 0) {
      res.status(400).json({ error: 'Invalid student ID' });
      return;
    }

    const user = db
      .prepare("SELECT * FROM users WHERE id = ? AND role = 'student'")
      .get(studentId) as DbUserRow | undefined;

    if (!user) {
      res.status(404).json({ error: 'Student not found' });
      return;
    }

    res.json(buildStudentProfile(user));
  }
);

// ---------- ADMIN ROUTES ----------

app.get('/api/admin/users', requireAuth, requireRole(['admin']), (_req: AuthenticatedRequest, res) => {
  const rows = db
    .prepare('SELECT * FROM users ORDER BY role ASC, grade ASC, full_name ASC')
    .all() as DbUserRow[];
  // Grade-scoped admins see their own grades' students, the teachers, and themselves.
  const scope = scopeGrades(_req.currentUser);
  const visible = scope
    ? rows.filter((r) => (r.role === 'student' && r.grade !== null && scope.includes(r.grade)) || r.role === 'teacher' || r.id === _req.currentUser!.id)
    : rows;
  res.json({ users: visible.map(serializeUser) });
});

app.post('/api/admin/users', requireAuth, requireRole(['admin']), (req, res) => {
  const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const fullName = typeof req.body?.fullName === 'string' ? req.body.fullName.trim() : '';
  const role = req.body?.role;
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const rawGrade = req.body?.grade;

  if (!/^[a-zA-Z0-9._-]{3,32}$/.test(username)) {
    res.status(400).json({ error: 'Username must be 3–32 characters (letters, numbers, ., _, -)' });
    return;
  }
  if (fullName.length < 2 || fullName.length > 80) {
    res.status(400).json({ error: 'Full name must be 2–80 characters' });
    return;
  }
  if (!['student', 'teacher', 'admin'].includes(role)) {
    res.status(400).json({ error: 'Invalid role' });
    return;
  }
  if (password.length < 4 || password.length > 100) {
    res.status(400).json({ error: 'Password must be at least 4 characters' });
    return;
  }

  let grade: number | null = null;
  if (role === 'student') {
    const parsedGrade = Number(rawGrade);
    if (!Number.isInteger(parsedGrade) || parsedGrade < -3 || parsedGrade > 9 || parsedGrade === 0) {
      res.status(400).json({ error: 'Students must be assigned KG1–KG3 or a grade between 1 and 9' });
      return;
    }
    grade = parsedGrade;
  }

  const scope = scopeGrades((req as AuthenticatedRequest).currentUser);
  if (scope && (role !== 'student' || grade === null || !scope.includes(grade))) {
    res.status(403).json({ error: 'You can only add students in the grades you manage' });
    return;
  }

  const existing = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (existing) {
    res.status(409).json({ error: 'Username already exists' });
    return;
  }

  const result = db
    .prepare(
      `INSERT INTO users (username, full_name, role, grade, password_hash, is_active)
       VALUES (?, ?, ?, ?, ?, 1)`
    )
    .run(username, fullName, role, grade, hashPassword(password));

  const created = db
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(Number(result.lastInsertRowid)) as DbUserRow;

  res.status(201).json({ user: serializeUser(created) });
});

const ATTACHED_ROSTER_PDF_FILES = [
  path.resolve(process.cwd(), 'public/assets/aistudio/_____________1______4d4859b7.pdf'),
  path.resolve(process.cwd(), 'public/assets/aistudio/_____________-_2___159fb552.pdf'),
  path.resolve(process.cwd(), 'public/assets/aistudio/_____________-2__4a0d0028.pdf'),
  path.resolve(process.cwd(), 'public/assets/aistudio/_____________-_3___042e48d0.pdf'),
  path.resolve(process.cwd(), 'public/assets/aistudio/_____________-_3__4957b1a2.pdf'),
  path.resolve(process.cwd(), 'public/assets/aistudio/______________2-3_______8a4337c3.pdf'),
];

async function processRosterEntries(
  parsedEntries: Array<{ fullName: string; grade: number }>
) {
  const existingUsers = db
    .prepare('SELECT id, username, full_name, grade, role FROM users')
    .all() as Array<{
    id: number;
    username: string;
    full_name: string;
    grade: number | null;
    role: string;
  }>;

  const existingUsernames = new Set(existingUsers.map((u) => u.username.toLowerCase()));
  const existingStudentsByKey = new Map<string, Array<{ id: number; username: string }>>();
  for (const u of existingUsers) {
    if (u.role === 'student' && u.grade !== null) {
      const key = `${u.full_name.trim().toLowerCase()}::${u.grade}`;
      const list = existingStudentsByKey.get(key) ?? [];
      list.push({ id: u.id, username: u.username });
      existingStudentsByKey.set(key, list);
    }
  }

  const insertStmt = db.prepare(
    `INSERT INTO users (username, full_name, role, grade, password_hash, is_active)
     VALUES (?, ?, 'student', ?, ?, 1)`
  );
  const updatePasswordStmt = db.prepare(
    `UPDATE users SET password_hash = ?, is_active = 1 WHERE id = ?`
  );

  const credentials: CredentialRow[] = [];
  const matchedIdsInBatch = new Set<number>();
  let createdCount = 0;
  let updatedCount = 0;

  const applyBatch = db.transaction(() => {
    for (const entry of parsedEntries) {
      const key = `${entry.fullName.trim().toLowerCase()}::${entry.grade}`;
      const candidates = existingStudentsByKey.get(key) ?? [];
      const existingMatch = candidates.find((c) => !matchedIdsInBatch.has(c.id));

      const plainPassword = generateStudentPassword(8);
      const hashed = hashPassword(plainPassword);

      if (existingMatch) {
        matchedIdsInBatch.add(existingMatch.id);
        updatePasswordStmt.run(hashed, existingMatch.id);
        updatedCount += 1;
        credentials.push({
          fullName: entry.fullName,
          grade: entry.grade,
          username: existingMatch.username,
          password: plainPassword,
        });
      } else {
        const base = transliterateToUsernameBase(entry.fullName, entry.grade);
        let candidate = base;
        let suffix = 2;
        while (existingUsernames.has(candidate.toLowerCase())) {
          candidate = `${base.slice(0, 25)}.${suffix}`.slice(0, 32);
          suffix += 1;
        }
        existingUsernames.add(candidate.toLowerCase());

        insertStmt.run(candidate, entry.fullName, entry.grade, hashed);
        createdCount += 1;
        credentials.push({
          fullName: entry.fullName,
          grade: entry.grade,
          username: candidate,
          password: plainPassword,
        });
      }
    }
  });

  applyBatch();

  const xlsxBase64 = await buildCredentialsExcelBase64(credentials);
  const stamp = new Date().toISOString().slice(0, 10);

  return {
    createdCount,
    updatedCount,
    totalCount: credentials.length,
    fileName: `Phoenix_Student_Credentials_${stamp}.xlsx`,
    credentials,
    xlsxBase64,
  };
}

app.get('/api/admin/users/attached-roster/status', requireAuth, requireRole(['admin']), (_req, res) => {
  const existingFiles = ATTACHED_ROSTER_PDF_FILES.filter((filePath) => fs.existsSync(filePath));
  res.json({
    available: existingFiles.length > 0,
    fileCount: existingFiles.length,
    label: `Grades 1–9 School Rosters (${existingFiles.length} PDF files)`,
  });
});

app.post('/api/admin/users/import-attached-roster', requireAuth, requireRole(['admin']), async (_req, res) => {
  try {
    const existingFiles = ATTACHED_ROSTER_PDF_FILES.filter((filePath) => fs.existsSync(filePath));
    if (existingFiles.length === 0) {
      res.status(404).json({ error: 'Attached school roster PDF files were not found.' });
      return;
    }

    const parsedEntries: Array<{ fullName: string; grade: number }> = [];
    for (const filePath of existingFiles) {
      const buffer = fs.readFileSync(filePath);
      const entries = await extractStudentsFromUpload(buffer, path.basename(filePath), 1);
      parsedEntries.push(...entries);
    }

    if (parsedEntries.length === 0) {
      res.status(400).json({ error: 'No students could be extracted from the attached PDFs.' });
      return;
    }
    const result = await processRosterEntries(parsedEntries);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({
      error: err instanceof Error ? err.message : 'Unable to process attached school PDFs',
    });
  }
});

app.post(
  '/api/admin/users/bulk-import',
  requireAuth,
  requireRole(['admin']),
  upload.fields([
    { name: 'file', maxCount: 20 },
    { name: 'files', maxCount: 20 },
  ]),
  async (req, res) => {
    try {
      const uploadedFilesMap = req.files as Record<string, Express.Multer.File[]> | undefined;
      const files: Express.Multer.File[] = [
        ...(uploadedFilesMap?.file ?? []),
        ...(uploadedFilesMap?.files ?? []),
        ...(req.file ? [req.file] : []),
      ];

      if (files.length === 0) {
        res.status(400).json({
          error: 'Please select one or more Excel (.xlsx), CSV (.csv), or PDF (.pdf) files.',
        });
        return;
      }

      const rawDefaultGrade = Number(req.body?.defaultGrade ?? 1);
      const defaultGrade =
        Number.isInteger(rawDefaultGrade) && rawDefaultGrade >= 1 && rawDefaultGrade <= 9
          ? rawDefaultGrade
          : 1;

      const parsedEntries: Array<{ fullName: string; grade: number }> = [];
      for (const file of files) {
        const entries = await extractStudentsFromUpload(
          file.buffer,
          file.originalname,
          defaultGrade
        );
        parsedEntries.push(...entries);
      }

      if (parsedEntries.length === 0) {
        res.status(400).json({
          error: 'No student names could be detected in the uploaded file(s). Check that each row contains a student name.',
        });
        return;
      }

      if (parsedEntries.length > 1000) {
        res.status(400).json({
          error: 'Maximum 1,000 students per upload batch. Please split larger rosters into batches.',
        });
        return;
      }

      const result = await processRosterEntries(parsedEntries);
      res.status(201).json(result);
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Unable to process uploaded roster file',
      });
    }
  }
);

app.patch('/api/admin/users/:id', requireAuth, requireRole(['admin']), (req: AuthenticatedRequest, res) => {
  const userId = Number(req.params.id);
  if (!Number.isInteger(userId) || userId <= 0) {
    res.status(400).json({ error: 'Invalid user ID' });
    return;
  }

  const existing = db.prepare('SELECT * FROM users WHERE id = ?').get(userId) as DbUserRow | undefined;
  if (!existing) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  const editorScope = scopeGrades(req.currentUser);
  if (editorScope && existing.id !== req.currentUser!.id && !(existing.role === 'student' && existing.grade !== null && editorScope.includes(existing.grade))) {
    res.status(403).json({ error: 'You can only change students in the grades you manage' });
    return;
  }

  const fullName =
    typeof req.body?.fullName === 'string' && req.body.fullName.trim().length >= 2
      ? req.body.fullName.trim().slice(0, 80)
      : existing.full_name;

  const isActive =
    typeof req.body?.isActive === 'boolean' ? (req.body.isActive ? 1 : 0) : existing.is_active;

  if (req.currentUser!.id === userId && isActive === 0) {
    res.status(400).json({ error: 'You cannot deactivate your own active admin account' });
    return;
  }

  let grade = existing.grade;
  if (existing.role === 'student' && req.body?.grade !== undefined) {
    const parsedGrade = Number(req.body.grade);
    if (!Number.isInteger(parsedGrade) || parsedGrade < -3 || parsedGrade > 9 || parsedGrade === 0) {
      res.status(400).json({ error: 'Student grade must be KG1–KG3 or between 1 and 9' });
      return;
    }
    grade = parsedGrade;
  }
  if (editorScope && existing.role === 'student' && (grade === null || !editorScope.includes(grade))) {
    res.status(403).json({ error: 'You can only move students between the grades you manage' });
    return;
  }

  let passwordHash = existing.password_hash;
  if (typeof req.body?.password === 'string' && req.body.password.length > 0) {
    if (req.body.password.length < 4 || req.body.password.length > 100) {
      res.status(400).json({ error: 'Password must be at least 4 characters' });
      return;
    }
    passwordHash = hashPassword(req.body.password);
  }

  db.prepare(
    `UPDATE users SET full_name = ?, grade = ?, password_hash = ?, is_active = ? WHERE id = ?`
  ).run(fullName, grade, passwordHash, isActive, userId);

  const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(userId) as DbUserRow;
  res.json({ user: serializeUser(updated) });
});

app.delete('/api/admin/users/:id', requireAuth, requireRole(['admin']), (req: AuthenticatedRequest, res) => {
  const userId = Number(req.params.id);
  if (!Number.isInteger(userId) || userId <= 0) {
    res.status(400).json({ error: 'Invalid user ID' });
    return;
  }
  if (req.currentUser!.id === userId) {
    res.status(400).json({ error: 'You cannot delete your own active admin account' });
    return;
  }
  const deleteScope = scopeGrades(req.currentUser);
  if (deleteScope) {
    const target = db.prepare('SELECT * FROM users WHERE id = ?').get(userId) as DbUserRow | undefined;
    if (target && !(target.role === 'student' && target.grade !== null && deleteScope.includes(target.grade))) {
      res.status(403).json({ error: 'You can only remove students in the grades you manage' });
      return;
    }
  }
  const result = db.prepare('DELETE FROM users WHERE id = ?').run(userId);
  if (result.changes === 0) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  res.json({ ok: true });
});

interface ValidatedPageInput {
  pageNumber: number;
  textEn: string;
  textAr: string;
  scenePrompt: string;
  imageUrl: string | null;
}

function validateStoryPayload(body: Record<string, unknown>) {
  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const language: 'en' | 'ar' | null =
    body.language === 'en' ? 'en' : body.language === 'ar' ? 'ar' : null;
  const grade = Number(body.grade);
  const theme = typeof body.theme === 'string' ? body.theme.trim() : '';
  const readingMinutes = Number(body.readingMinutes ?? 4);
  const summary = typeof body.summary === 'string' ? body.summary.trim() : '';
  const moral = typeof body.moral === 'string' ? body.moral.trim() : '';
  const coverMotif = typeof body.coverMotif === 'string' ? body.coverMotif.trim() : 'book';
  const titleEn = typeof body.titleEn === 'string' ? body.titleEn.trim() : '';
  const titleAr = typeof body.titleAr === 'string' ? body.titleAr.trim() : '';
  const summaryEn = typeof body.summaryEn === 'string' ? body.summaryEn.trim() : '';
  const summaryAr = typeof body.summaryAr === 'string' ? body.summaryAr.trim() : '';
  const moralEn = typeof body.moralEn === 'string' ? body.moralEn.trim() : '';
  const moralAr = typeof body.moralAr === 'string' ? body.moralAr.trim() : '';
  const coverImageUrl =
    typeof body.coverImageUrl === 'string' && body.coverImageUrl.trim().length > 0
      ? body.coverImageUrl.trim()
      : null;
  const characterGuide =
    typeof body.characterGuide === 'string' ? body.characterGuide.trim() : '';

  const rawPages = Array.isArray(body.pages) ? body.pages : null;
  let validatedPages: ValidatedPageInput[] | null = null;
  if (rawPages && rawPages.length === 6) {
    validatedPages = rawPages.map((p, idx) => {
      const rec = (p && typeof p === 'object' ? p : {}) as Record<string, unknown>;
      return {
        pageNumber: idx + 1,
        textEn: typeof rec.textEn === 'string' ? rec.textEn.trim() : '',
        textAr: typeof rec.textAr === 'string' ? rec.textAr.trim() : '',
        scenePrompt: typeof rec.scenePrompt === 'string' ? rec.scenePrompt.trim() : '',
        imageUrl:
          typeof rec.imageUrl === 'string' && rec.imageUrl.trim().length > 0
            ? rec.imageUrl.trim()
            : null,
      };
    });
    if (validatedPages.some((p) => !p.textEn && !p.textAr)) {
      return { error: 'Each of the 6 story pages must contain story text' };
    }
  }

  const rawParagraphs = Array.isArray(body.paragraphs) ? body.paragraphs : [];
  const paragraphs =
    validatedPages && language
      ? validatedPages.map((p) => (language === 'ar' ? p.textAr || p.textEn : p.textEn || p.textAr))
      : rawParagraphs
          .map((p) => (typeof p === 'string' ? p.trim() : ''))
          .filter((p) => p.length > 0);

  if (title.length < 2 || title.length > 160) {
    return { error: 'Story title must be 2–160 characters' };
  }
  if (!language) {
    return { error: 'Language must be English (en) or Arabic (ar)' };
  }
  if (!Number.isInteger(grade) || grade < 1 || grade > 9) {
    return { error: 'Grade must be between 1 and 9' };
  }
  if (theme.length < 2 || theme.length > 80) {
    return { error: 'Theme must be 2–80 characters' };
  }
  if (!Number.isInteger(readingMinutes) || readingMinutes < 1 || readingMinutes > 30) {
    return { error: 'Reading minutes must be between 1 and 30' };
  }
  if (summary.length < 5 || summary.length > 400) {
    return { error: 'Summary must be 5–400 characters' };
  }
  if (moral.length < 3 || moral.length > 300) {
    return { error: 'Moral/takeaway must be 3–300 characters' };
  }
  if (paragraphs.length === 0) {
    return { error: 'At least one story paragraph or 6 story pages are required' };
  }

  return {
    data: {
      title,
      titleEn: titleEn || (language === 'en' ? title : title),
      titleAr: titleAr || (language === 'ar' ? title : title),
      language,
      grade,
      theme,
      readingMinutes,
      summary,
      summaryEn: summaryEn || summary,
      summaryAr: summaryAr || summary,
      moral,
      moralEn: moralEn || moral,
      moralAr: moralAr || moral,
      coverMotif,
      coverImageUrl,
      characterGuide,
      paragraphs,
      pages: validatedPages,
    },
  };
}

function detectImageExtension(buffer: Buffer): 'png' | 'jpg' | 'webp' | null {
  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return 'png';
  }
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'jpg';
  }
  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }
  return null;
}

// ---------- ADMIN: STORY ILLUSTRATIONS ----------

app.post(
  '/api/admin/stories/:id/upload-image',
  requireAuth,
  requireRole(['admin']),
  upload.single('image'),
  (req, res) => {
    const storyId = Number(req.params.id);
    if (!Number.isInteger(storyId) || storyId <= 0) {
      res.status(400).json({ error: 'Invalid story ID' });
      return;
    }
    const storyExists = db.prepare('SELECT id FROM stories WHERE id = ?').get(storyId);
    if (!storyExists) {
      res.status(404).json({ error: 'Story not found' });
      return;
    }

    const target = typeof req.body?.target === 'string' ? req.body.target.trim() : '';
    const isCover = target === 'cover';
    const pageNumber = Number(target);
    if (!isCover && (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > 6)) {
      res.status(400).json({ error: 'Target must be "cover" or a page number 1–6' });
      return;
    }

    if (!req.file || !req.file.buffer) {
      res.status(400).json({ error: 'Please select a PNG, JPG, or WebP illustration file' });
      return;
    }

    const ext = detectImageExtension(req.file.buffer);
    if (!ext) {
      res.status(400).json({ error: 'Only valid PNG, JPG, or WebP images are supported' });
      return;
    }

    try {
      const safeName = `story-${storyId}-${isCover ? 'cover' : `p${pageNumber}`}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
      const destPath = resolveConfinedPath(IMAGE_MEDIA_DIR, safeName);
      fs.writeFileSync(destPath, req.file.buffer);
      const publicUrl = `/api/media/images/${safeName}`;

      if (isCover) {
        db.prepare('UPDATE stories SET cover_image_url = ? WHERE id = ?').run(publicUrl, storyId);
      } else {
        db.prepare(
          'UPDATE story_pages SET image_url = ? WHERE story_id = ? AND page_number = ?'
        ).run(publicUrl, storyId, pageNumber);
      }

      res.status(201).json({ imageUrl: publicUrl, target });
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Unable to store uploaded illustration',
      });
    }
  }
);

// Web version only: after the browser stores an uploaded picture, it records the picture's address here.
app.post('/api/admin/stories/:id/illustration', requireAuth, requireRole(['admin']), (req, res) => {
  const storyId = Number(req.params.id);
  const target = typeof req.body?.target === 'string' ? req.body.target.trim() : String(req.body?.target ?? '');
  const imageUrl = typeof req.body?.imageUrl === 'string' ? req.body.imageUrl.trim() : '';
  const isCover = target === 'cover';
  const pageNumber = Number(target);
  if (!Number.isInteger(storyId) || storyId <= 0) {
    res.status(400).json({ error: 'Invalid story ID' });
    return;
  }
  if (!isCover && (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > 6)) {
    res.status(400).json({ error: 'Target must be "cover" or a page number 1–6' });
    return;
  }
  if (!/^(\/_blob\/[A-Za-z0-9_-]+|https:\/\/[^\s"'<>]+)$/.test(imageUrl)) {
    res.status(400).json({ error: 'Invalid picture address' });
    return;
  }
  if (!db.prepare('SELECT id FROM stories WHERE id = ?').get(storyId)) {
    res.status(404).json({ error: 'Story not found' });
    return;
  }
  if (isCover) {
    db.prepare('UPDATE stories SET cover_image_url = ? WHERE id = ?').run(imageUrl, storyId);
  } else {
    db.prepare('UPDATE story_pages SET image_url = ? WHERE story_id = ? AND page_number = ?').run(imageUrl, storyId, pageNumber);
  }
  res.status(201).json({ imageUrl, target });
});

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

app.use(
  (
    err: unknown,
    _req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    if (res.headersSent) {
      next(err);
      return;
    }
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    res.status(400).json({ error: message });
  }
);

// ---------- VITE / STATIC SERVING ----------

async function startServer() {
  const port = Number(process.env.PORT || 3000);
  const distDir = path.resolve(process.cwd(), 'dist');
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV === 'production' && fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const disableHmr = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: disableHmr ? false : { server: httpServer },
        ws: disableHmr ? false : undefined,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`Phoenix Academy server running on http://0.0.0.0:${port}`);
  });
}

export { app };

// The web version (web/boot.ts) runs these routes inside the browser instead of starting a server.
if (typeof window === 'undefined') {
  startServer();
}
