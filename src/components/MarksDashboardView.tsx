import { AlertCircle, ChevronDown, Download, ListChecks, RefreshCw, Search, Users } from 'lucide-react';
import { downloadBlob, workbook } from '../xlsx';
import { afterReset } from '../activityReset';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { api } from '../api';
import { loadAllMarks, loadQuiz, type MarkRow, type MarksLoad, type Quiz } from '../quizzes';
import type { TeacherStudentRow, UserAccount } from '../types';
import { GradeLeaderboard } from './GradeLeaderboard';
import { loadCatalog, type LibraryVideo } from '../videoLibrary';
import { SCHOOL_GRADES, gradeLabel, gradesLabel } from '../grades';

interface Props {
  token: string;
  /** The signed-in teacher or admin (for the grade leaderboard). */
  user?: UserAccount | null;
  /** Grade-scoped admin: only these grades (null = every grade). */
  managed?: number[] | null;
}

interface StudentLine {
  username: string;
  name: string;
  grade: number | null;
  quizzes: number;
  average: number | null;
  last: string | null;
}

interface StoryLine {
  video: LibraryVideo | null;
  videoId: string;
  title: string;
  attempts: number;
  students: number;
  average: number;
  hardest: { q: string; correct: number } | null;
}

const pct = (score: number, total: number) => (total > 0 ? Math.round((score / total) * 100) : 0);
const fmtDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

/** Teacher Hub: each class's quiz marks from the marks sheet — who has done what, averages, and the hardest questions. */
export function MarksDashboardView({ token, user = null, managed = null }: Props) {
  const GRADES = managed ? SCHOOL_GRADES.filter((g) => managed.includes(g)) : SCHOOL_GRADES;
  const [marks, setMarks] = useState<MarksLoad | null>(null);
  const [roster, setRoster] = useState<TeacherStudentRow[]>([]);
  const [catalog, setCatalog] = useState<LibraryVideo[]>([]);
  const [quizzes, setQuizzes] = useState<Record<string, Quiz | null>>({});
  const [grade, setGrade] = useState<number | 'all'>('all');
  const [loading, setLoading] = useState(false);
  const [openStudent, setOpenStudent] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const gradeRoster = useMemo(
    () => (grade === 'all' ? [] : roster.filter((r) => r.grade === grade && r.isActive).map((r) => ({ username: r.username, fullName: r.fullName }))),
    [roster, grade],
  );

  async function refresh() {
    setLoading(true);
    const [m, r, c] = await Promise.all([
      loadAllMarks(),
      api.getTeacherDashboard(token).then((d) => d.students).catch(() => [] as TeacherStudentRow[]),
      loadCatalog(),
    ]);
    setMarks(m);
    setRoster(r);
    setCatalog(c);
    setLoading(false);
  }
  useEffect(() => {
    void refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const rows = useMemo(() => {
    const all = (marks?.rows ?? []).filter((r) => afterReset(r.at) && (!managed || managed.includes((r.studentGrade ?? r.grade) as number)));
    return grade === 'all' ? all : all.filter((r) => (r.studentGrade ?? r.grade) === grade);
  }, [marks, grade, managed]);

  // Quizzes for stories that have marks, to find the hardest questions.
  useEffect(() => {
    const ids = [...new Set(rows.map((r) => r.videoId))].filter((id) => !(id in quizzes));
    if (!ids.length) return;
    Promise.all(ids.map((id) => loadQuiz(id).then((q) => [id, q] as const))).then((pairs) =>
      setQuizzes((prev) => ({ ...prev, ...Object.fromEntries(pairs) })),
    );
  }, [rows, quizzes]);

  const students: StudentLine[] = useMemo(() => {
    // Best mark per student per story.
    const best = new Map<string, Map<string, MarkRow>>();
    const names = new Map<string, { name: string; grade: number | null }>();
    for (const r of rows) {
      const u = r.username.toLowerCase();
      names.set(u, { name: r.name, grade: r.studentGrade });
      const per = best.get(u) ?? new Map<string, MarkRow>();
      const prev = per.get(r.videoId);
      if (!prev || pct(r.score, r.total) > pct(prev.score, prev.total)) per.set(r.videoId, r);
      best.set(u, per);
    }
    const lines = new Map<string, StudentLine>();
    for (const s of roster) {
      if (grade !== 'all' && s.grade !== grade) continue;
      lines.set(s.username.toLowerCase(), {
        username: s.username,
        name: s.fullName,
        grade: s.grade,
        quizzes: 0,
        average: null,
        last: null,
      });
    }
    for (const [u, per] of best) {
      const list = [...per.values()];
      const line = lines.get(u) ?? { username: u, name: names.get(u)?.name ?? u, grade: names.get(u)?.grade ?? null, quizzes: 0, average: null, last: null };
      line.quizzes = list.length;
      line.average = Math.round(list.reduce((a, r) => a + pct(r.score, r.total), 0) / list.length);
      line.last = rows.filter((r) => r.username.toLowerCase() === u).map((r) => r.at).sort().pop() ?? null;
      lines.set(u, line);
    }
    return [...lines.values()].sort(
      (a, b) => (a.grade ?? 99) - (b.grade ?? 99) || (b.quizzes > 0 ? 1 : 0) - (a.quizzes > 0 ? 1 : 0) || a.name.localeCompare(b.name),
    );
  }, [rows, roster, grade]);

  const stories: StoryLine[] = useMemo(() => {
    const by = new Map<string, MarkRow[]>();
    for (const r of rows) by.set(r.videoId, [...(by.get(r.videoId) ?? []), r]);
    return [...by.entries()]
      .map(([videoId, list]) => {
        const video = catalog.find((v) => v.id === videoId) ?? null;
        const quiz = quizzes[videoId];
        let hardest: StoryLine['hardest'] = null;
        if (quiz) {
          const answered = list.map((r) => r.answers.split(/\s+/).map(Number));
          quiz.questions.forEach((q, i) => {
            const correct = Math.round((answered.filter((a) => a[i] === q.answer).length / answered.length) * 100);
            if (!hardest || correct < hardest.correct) hardest = { q: q.q, correct };
          });
        }
        return {
          video,
          videoId,
          title: video?.title ?? list[0].title,
          attempts: list.length,
          students: new Set(list.map((r) => r.username.toLowerCase())).size,
          average: Math.round(list.reduce((a, r) => a + pct(r.score, r.total), 0) / list.length),
          hardest,
        };
      })
      .sort((a, b) => a.average - b.average);
  }, [rows, catalog, quizzes]);

  // Every mark for each student, newest first.
  const byStudent = useMemo(() => {
    const m = new Map<string, MarkRow[]>();
    for (const r of rows) {
      const u = r.username.toLowerCase();
      m.set(u, [...(m.get(u) ?? []), r]);
    }
    for (const list of m.values()) list.sort((a, b) => b.at.localeCompare(a.at));
    return m;
  }, [rows]);
  const allMarks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...rows]
      .filter((r) => !q || `${r.name} ${r.username} ${r.title}`.toLowerCase().includes(q))
      .sort((a, b) => b.at.localeCompare(a.at));
  }, [rows, search]);
  const storyTitle = (r: MarkRow) => catalog.find((v) => v.id === r.videoId)?.title ?? r.title;

  const started = students.filter((s) => s.quizzes > 0);
  const notStarted = students.filter((s) => s.quizzes === 0);
  const average = started.length ? Math.round(started.reduce((a, s) => a + (s.average ?? 0), 0) / started.length) : null;

  function exportXlsx() {
    const when = (iso: string) => {
      const d = new Date(iso);
      return Number.isNaN(d.getTime()) ? iso : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    };
    const kind = (id: string) => (id.startsWith('lab-') ? 'Science Lab' : id.startsWith('kgs-') ? 'KGS World' : 'Story quiz');
    const g = (n: number | null | undefined) => (n === null || n === undefined ? '' : gradeLabel(n));
    const scope = grade === 'all' ? (managed ? gradesLabel(managed) : 'All grades') : gradeLabel(grade);
    const marks = [
      ['Date', 'Student', 'Username', 'Grade', 'Activity', 'Story / activity', 'Score', 'Out of', 'Percent'],
      ...[...rows].sort((x, y) => y.at.localeCompare(x.at)).map((r) => [when(r.at), r.name, r.username, g(r.studentGrade ?? r.grade), kind(r.videoId), storyTitle(r), r.score, r.total, pct(r.score, r.total)]),
    ];
    const people = [
      ['Student', 'Username', 'Grade', 'Quizzes done', 'Average %', 'Last activity'],
      ...students.map((st) => [st.name, st.username, g(st.grade), st.quizzes, st.average ?? '', st.last ? when(st.last) : 'Not started']),
    ];
    downloadBlob(
      workbook([
        { name: 'Marks', rows: marks, widths: [17, 28, 24, 10, 13, 34, 8, 8, 9] },
        { name: 'Students', rows: people, widths: [28, 24, 10, 13, 11, 17] },
      ]),
      `Phoenix-marks-${scope.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${new Date().toISOString().slice(0, 10)}.xlsx`,
    );
  }

  return (
    <div className="mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <p className="text-xs font-semibold tracking-wide text-[#8B1E24]">Teacher Hub</p>
        <h1 className="fluid-hero-title mt-2 font-display font-bold tracking-tight text-slate-900">Quiz marks</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Every story quiz your students finish, from the school marks sheet. Pick a grade to see its class.
        </p>
        <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Choose a grade" className="flex flex-wrap gap-1.5">
            {(['all', ...GRADES] as Array<number | 'all'>).map((g) => (
              <button
                key={g}
                type="button"
                role="tab"
                aria-selected={grade === g}
                onClick={() => setGrade(g)}
                className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                  grade === g ? 'bg-[#8B1E24] text-white' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {g === 'all' ? (managed ? `All ${gradesLabel(managed)}` : 'All grades') : gradeLabel(g as number)}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => void refresh()}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
            <button
              type="button"
              onClick={exportXlsx}
              disabled={!rows.length}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#8B1E24] px-3.5 text-sm font-semibold text-white hover:bg-[#73171C] disabled:opacity-50"
            >
              <Download className="h-4 w-4" /> Download marks (Excel)
            </button>
          </div>
        </div>
      </section>

      {marks && marks.status !== 'ok' && <SetupNotice status={marks.status} />}

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile label="Students" value={students.length} />
        <Tile label="Quizzes finished" value={rows.length} />
        <Tile label="Average mark" value={average === null ? '—' : `${average}%`} />
        <Tile label="Not started yet" value={notStarted.length} warn={notStarted.length > 0} />
      </div>

      {user && grade !== 'all' && (
        <div className="mb-6">
          <GradeLeaderboard user={user} grade={grade} roster={gradeRoster} top={50} />
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <Users className="h-5 w-5 text-[#8B1E24]" /> Students
            </h2>
          </div>
          {students.length === 0 ? (
            <p className="p-5 text-sm text-slate-500">{loading ? 'Loading…' : 'No students in this grade yet.'}</p>
          ) : (
            <div className="max-h-[70vh] overflow-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="sticky top-0 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-2.5 font-semibold">Student</th>
                    <th className="px-3 py-2.5 font-semibold">Grade</th>
                    <th className="px-3 py-2.5 font-semibold">Quizzes</th>
                    <th className="px-3 py-2.5 font-semibold">Average</th>
                    <th className="px-5 py-2.5 font-semibold">Last quiz</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students.map((s) => {
                    const u = s.username.toLowerCase();
                    const mine = byStudent.get(u) ?? [];
                    const isOpen = openStudent === u;
                    return (
                    <Fragment key={s.username}>
                    <tr className={s.quizzes === 0 ? 'bg-amber-50/50' : isOpen ? 'bg-slate-50' : ''}>
                      <td className="px-5 py-2.5">
                        <button
                          type="button"
                          disabled={mine.length === 0}
                          aria-expanded={isOpen}
                          onClick={() => setOpenStudent(isOpen ? null : u)}
                          className="group flex w-full items-start gap-2 text-left disabled:cursor-default"
                        >
                          <ChevronDown
                            className={`mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''} ${
                              mine.length === 0 ? 'invisible' : ''
                            }`}
                          />
                          <span className="min-w-0">
                            <span dir="auto" className="block font-semibold text-slate-900 group-enabled:group-hover:text-[#8B1E24]">
                              {s.name}
                            </span>
                            <span className="block text-xs text-slate-500">{s.username}</span>
                          </span>
                        </button>
                      </td>
                      <td className="px-3 py-2.5 text-slate-700">{s.grade === null ? '—' : gradeLabel(s.grade).replace('Grade ', '')}</td>
                      <td className="px-3 py-2.5 text-slate-700">
                        {s.quizzes === 0 ? <span className="text-xs font-semibold text-amber-700">Not started</span> : s.quizzes}
                      </td>
                      <td className="px-3 py-2.5">{s.average === null ? '—' : <Score value={s.average} />}</td>
                      <td className="px-5 py-2.5 text-slate-600">{fmtDate(s.last)}</td>
                    </tr>
                    {isOpen && (
                      <tr className="bg-slate-50">
                        <td colSpan={5} className="px-5 pb-4 pt-1">
                          <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                            {mine.map((r, i) => (
                              <li key={i} className="flex items-center gap-3 px-4 py-2.5">
                                <span dir="auto" className="min-w-0 flex-1 truncate font-medium text-slate-800">
                                  {storyTitle(r)}
                                </span>
                                <span className="shrink-0 text-xs tabular-nums text-slate-600">
                                  {r.score}/{r.total}
                                </span>
                                <Score value={pct(r.score, r.total)} />
                                <span className="hidden w-28 shrink-0 text-right text-xs text-slate-500 sm:block">{fmtDate(r.at)}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      </tr>
                    )}
                    </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-display text-lg font-bold text-slate-900">Stories, hardest first</h2>
          </div>
          {stories.length === 0 ? (
            <p className="p-5 text-sm text-slate-500">No quiz marks yet for this grade.</p>
          ) : (
            <ul className="max-h-[70vh] divide-y divide-slate-100 overflow-auto">
              {stories.map((s) => (
                <li key={s.videoId} className="px-5 py-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <p dir="auto" className="min-w-0 font-semibold text-slate-900">
                      {s.title}
                    </p>
                    <Score value={s.average} />
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {s.video ? gradeLabel(s.video.grade) : 'Grade —'} · {s.students} student{s.students === 1 ? '' : 's'} · {s.attempts} attempt
                    {s.attempts === 1 ? '' : 's'}
                  </p>
                  {s.hardest && (
                    <p className="mt-1.5 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700">
                      <span className="font-semibold">Hardest question ({s.hardest.correct}% right): </span>
                      <span dir="auto">{s.hardest.q}</span>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="mt-6 min-w-0 rounded-2xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
            <ListChecks className="h-5 w-5 text-[#8B1E24]" /> All marks
            <span className="text-sm font-medium text-slate-500">· {allMarks.length}</span>
          </h2>
          <label className="relative sm:w-72">
            <span className="sr-only">Search marks</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student or story"
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-[#8B1E24] focus:outline-none"
            />
          </label>
        </div>
        {allMarks.length === 0 ? (
          <p className="p-5 text-sm text-slate-500">{rows.length ? 'No marks match this search.' : 'No quiz marks yet for this grade.'}</p>
        ) : (
          <div className="max-h-[75vh] overflow-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="sticky top-0 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-2.5 font-semibold">Date</th>
                  <th className="px-3 py-2.5 font-semibold">Student</th>
                  <th className="px-3 py-2.5 font-semibold">Grade</th>
                  <th className="px-3 py-2.5 font-semibold">Story</th>
                  <th className="px-5 py-2.5 font-semibold">Mark</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {allMarks.map((r, i) => (
                  <tr key={i}>
                    <td className="whitespace-nowrap px-5 py-2.5 text-slate-600">{fmtDate(r.at)}</td>
                    <td className="px-3 py-2.5">
                      <span dir="auto" className="block font-semibold text-slate-900">{r.name}</span>
                      <span className="block text-xs text-slate-500">{r.username}</span>
                    </td>
                    <td className="px-3 py-2.5 text-slate-700">{r.studentGrade ?? '—'}</td>
                    <td dir="auto" className="px-3 py-2.5 text-slate-800">{storyTitle(r)}</td>
                    <td className="whitespace-nowrap px-5 py-2.5">
                      <span className="me-2 text-xs tabular-nums text-slate-600">{r.score}/{r.total}</span>
                      <Score value={pct(r.score, r.total)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function Tile({ label, value, warn = false }: { label: string; value: string | number; warn?: boolean }) {
  return (
    <div className={`rounded-2xl border p-4 ${warn ? 'border-amber-200 bg-amber-50' : 'border-slate-200 bg-white'}`}>
      <p className="text-xs font-semibold text-slate-500">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function Score({ value }: { value: number }) {
  const tone = value >= 80 ? 'bg-emerald-100 text-emerald-800' : value >= 60 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800';
  return <span className={`inline-block shrink-0 rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ${tone}`}>{value}%</span>;
}

function SetupNotice({ status }: { status: 'not-set-up' | 'no-access' | 'error' }) {
  const text =
    status === 'not-set-up'
      ? 'The marks sheet is not connected yet, so there are no marks to show. Once the Google Apps Script from SETUP.md is set up and its link is added to the website, every finished quiz appears here.'
      : status === 'no-access'
        ? 'The marks sheet did not accept this account’s key. Check that TEACHER_KEY in the script’s properties matches the key given with the website, then sign in again.'
        : 'The marks sheet could not be reached. Check the internet connection and press Refresh.';
  return (
    <p className="mb-6 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
      {text}
    </p>
  );
}
