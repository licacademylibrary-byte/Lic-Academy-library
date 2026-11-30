import { Eye, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { api } from '../api';
import type { StudentProfileData, TeacherDashboardData } from '../types';

interface TeacherDashboardViewProps {
  token: string;
}

export function TeacherDashboardView({ token }: TeacherDashboardViewProps) {
  const [data, setData] = useState<TeacherDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [gradeFilter, setGradeFilter] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [inspectedStudent, setInspectedStudent] = useState<StudentProfileData | null>(null);
  const [inspectLoading, setInspectLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    api
      .getTeacherDashboard(token)
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load dashboard');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  const filteredStudents = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.trim().toLowerCase();
    return data.students.filter((st) => {
      if (gradeFilter !== 'all' && st.grade !== gradeFilter) return false;
      if (q) {
        return (
          st.fullName.toLowerCase().includes(q) || st.username.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [data, gradeFilter, searchQuery]);

  async function handleInspectStudent(studentId: number) {
    setInspectLoading(true);
    try {
      const detail = await api.getTeacherStudentDetail(token, studentId);
      setInspectedStudent(detail);
    } catch {
      setInspectedStudent(null);
    } finally {
      setInspectLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl 2xl:max-w-[1600px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="h-32 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        <div className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-800">
          {error || 'Dashboard unavailable'}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl 2xl:max-w-[1600px] space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header + 4-Column KPI Row */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold text-[#2B5D8F]">Faculty Progress Overview</p>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          Teacher Reading &amp; Comprehension Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Monitor student reading consistency, bilingual engagement, and quiz mastery across Grades 1–9.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Enrolled Students</p>
            <p className="mt-1 font-mono text-[clamp(1.15rem,0.9rem+1.3vw,1.5rem)] whitespace-nowrap font-semibold text-slate-900 tabular-nums">
              {data.summary.totalStudents}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Active Readers</p>
            <p className="mt-1 font-mono text-[clamp(1.15rem,0.9rem+1.3vw,1.5rem)] whitespace-nowrap font-semibold text-slate-900 tabular-nums">
              {data.summary.activeReaders}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Quizzes Completed</p>
            <p className="mt-1 font-mono text-[clamp(1.15rem,0.9rem+1.3vw,1.5rem)] whitespace-nowrap font-semibold text-[#2B5D8F] tabular-nums">
              {data.summary.totalCompletions}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">School Avg. Score</p>
            <p className="mt-1 font-mono text-[clamp(1.15rem,0.9rem+1.3vw,1.5rem)] whitespace-nowrap font-semibold text-[#137347] tabular-nums">
              {data.summary.schoolAverageScore}%
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Student Roster Table */}
        <section className="rounded-2xl border border-slate-200 bg-white lg:col-span-8">
          <div className="flex flex-col gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">Student Progress Roster</h2>
              <p className="text-xs text-slate-500">Select any student to inspect reading history and achievements.</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={gradeFilter}
                onChange={(e) =>
                  setGradeFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
                }
                aria-label="Filter roster by grade"
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#8B1E24] focus:outline-none"
              >
                <option value="all">All Grades</option>
                {Array.from({ length: 9 }, (_, i) => i + 1).map((g) => (
                  <option key={g} value={g}>
                    Grade {g}
                  </option>
                ))}
              </select>

              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search student..."
                  className="w-44 rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 focus:border-[#8B1E24] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {filteredStudents.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              No students match the selected grade or search filter.
            </div>
          ) : (
            <div className="rtable-wrap overflow-x-auto">
              <table className="rtable w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-6 py-3">Student</th>
                    <th className="px-4 py-3">Grade</th>
                    <th className="px-4 py-3 text-right">Stories</th>
                    <th className="px-4 py-3 text-right">EN / AR</th>
                    <th className="px-4 py-3 text-right">Avg. Score</th>
                    <th className="px-6 py-3 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((st) => (
                    <tr key={st.id} className="hover:bg-slate-50/70">
                      <td className="rt-full px-6 py-3">
                        <p className="font-semibold text-slate-900">{st.fullName}</p>
                        <p className="font-mono text-[11px] text-slate-500">@{st.username}</p>
                      </td>
                      <td data-label="Grade" className="px-4 py-3 font-mono text-xs text-slate-700 tabular-nums">
                        Grade {st.grade}
                      </td>
                      <td data-label="Stories" className="px-4 py-3 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                        {st.storiesCompleted}
                      </td>
                      <td data-label="EN / AR" className="px-4 py-3 text-right font-mono text-xs text-slate-600 tabular-nums">
                        {st.englishCount} / {st.arabicCount}
                      </td>
                      <td data-label="Avg. Score" className="px-4 py-3 text-right font-mono text-xs font-semibold tabular-nums">
                        <span
                          className={
                            st.storiesCompleted === 0
                              ? 'text-slate-400'
                              : st.averageScore >= 80
                                ? 'text-[#137347]'
                                : 'text-amber-700'
                          }
                        >
                          {st.storiesCompleted > 0 ? `${st.averageScore}%` : '—'}
                        </span>
                      </td>
                      <td className="rt-actions px-6 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleInspectStudent(st.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Inspect</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Grade 1-9 Breakdown & Recent Activity */}
        <div className="space-y-6 lg:col-span-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">Grade 1–9 Performance</h2>
            <p className="mt-0.5 text-xs text-slate-500">Average quiz score and completions by grade.</p>

            <div className="mt-4 space-y-3">
              {data.gradeBreakdown.map((g) => (
                <div key={g.grade} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 tabular-nums">Grade {g.grade}</span>
                    <span className="font-mono text-slate-500 tabular-nums">
                      {g.completions} quizzes · {g.completions > 0 ? `${g.averageScore}%` : '—'}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#2B5D8F]"
                      style={{ width: `${g.completions > 0 ? Math.max(g.averageScore, 8) : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">Recent Submissions</h2>
            <div className="mt-4 divide-y divide-slate-100">
              {data.recentActivity.length === 0 ? (
                <p className="py-4 text-xs text-slate-500">No quiz submissions recorded yet.</p>
              ) : (
                data.recentActivity.slice(0, 6).map((act) => (
                  <div key={act.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-900">{act.studentName}</p>
                      <span className="font-mono text-xs font-semibold text-[#137347] tabular-nums">
                        {act.quizScore}/{act.quizTotal} ({act.percentage}%)
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-600">
                      Grade {act.studentGrade} · {act.storyTitle}
                    </p>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Inspect Student Modal */}
      {(inspectedStudent || inspectLoading) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <button
              type="button"
              onClick={() => setInspectedStudent(null)}
              aria-label="Close student report"
              className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>

            {inspectLoading || !inspectedStudent ? (
              <div className="h-48 animate-pulse rounded-xl bg-slate-100" />
            ) : (
              <div>
                <p className="text-xs font-semibold text-[#2B5D8F]">
                  Student Report · Grade {inspectedStudent.user.grade}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-slate-900">
                  {inspectedStudent.user.fullName}
                </h3>
                <p className="font-mono text-xs text-slate-500">
                  @{inspectedStudent.user.username}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-4 rounded-xl border border-slate-200 bg-[#F8F9FB] p-4">
                  <div>
                    <p className="text-xs text-slate-500">Stories Read</p>
                    <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                      {inspectedStudent.stats.storiesCompleted}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Avg. Score</p>
                    <p className="font-mono text-lg font-bold text-[#2B5D8F] tabular-nums">
                      {inspectedStudent.stats.averageScore}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Badges Earned</p>
                    <p className="font-mono text-lg font-bold text-[#137347] tabular-nums">
                      {inspectedStudent.achievements.filter((a) => a.earned).length}/
                      {inspectedStudent.achievements.length}
                    </p>
                  </div>
                </div>

                <h4 className="mt-6 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Completed Stories
                </h4>
                {inspectedStudent.history.length === 0 ? (
                  <p className="mt-2 text-sm text-slate-500">No stories completed yet.</p>
                ) : (
                  <div className="mt-2 divide-y divide-slate-100 rounded-xl border border-slate-200">
                    {inspectedStudent.history.map((h) => (
                      <div key={h.id} className="flex items-center justify-between px-4 py-3 text-xs">
                        <div>
                          <p className="font-semibold text-slate-900">{h.storyTitle}</p>
                          <p className="text-slate-500">
                            Grade {h.grade} · {h.language === 'ar' ? 'Arabic' : 'English'} ·{' '}
                            {new Date(h.completedAt).toLocaleDateString()}
                          </p>
                        </div>
                        <span className="font-mono font-semibold text-[#137347] tabular-nums">
                          {h.quizScore}/{h.quizTotal} ({h.percentage}%)
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
