import { Award, BookOpen, CheckCircle2, Lock } from 'lucide-react';
import type { StudentProfileData } from '../types';

interface StudentProfileViewProps {
  profile: StudentProfileData | null;
  loading: boolean;
  onOpenStory: (storyId: number) => void;
  onBrowseLibrary: () => void;
}

export function StudentProfileView({
  profile,
  loading,
  onOpenStory,
  onBrowseLibrary,
}: StudentProfileViewProps) {
  if (loading) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        <div className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center">
        <p className="text-sm text-slate-600">Sign in to view your personalized reading profile.</p>
      </div>
    );
  }

  const { user, stats, achievements, history } = profile;

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Student Identity & Summary Metrics */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold text-[#8B1E24]">
              Student Reading Profile · @{user.username}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              {user.fullName}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {user.grade ? `Grade ${user.grade}` : `Role: ${user.role}`} · LIC Adam Academy
            </p>
          </div>

          <button
            type="button"
            onClick={onBrowseLibrary}
            className="inline-flex items-center gap-2 rounded-lg bg-[#8B1E24] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#73171C] transition-colors self-start sm:self-auto"
          >
            <BookOpen className="h-4 w-4" />
            <span>Explore Stories</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Stories Completed</p>
            <p className="mt-1 font-mono text-[clamp(1.15rem,0.9rem+1.3vw,1.5rem)] whitespace-nowrap font-semibold text-slate-900 tabular-nums">
              {stats.storiesCompleted}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Bilingual Split</p>
            <p className="mt-1 font-mono text-[clamp(1.15rem,0.9rem+1.3vw,1.5rem)] whitespace-nowrap font-semibold text-slate-900 tabular-nums">
              {stats.englishCompleted} EN · {stats.arabicCompleted} AR
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Average Quiz Score</p>
            <p className="mt-1 font-mono text-[clamp(1.15rem,0.9rem+1.3vw,1.5rem)] whitespace-nowrap font-semibold text-[#2B5D8F] tabular-nums">
              {stats.averageScore}%
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Best Quiz Score</p>
            <p className="mt-1 font-mono text-[clamp(1.15rem,0.9rem+1.3vw,1.5rem)] whitespace-nowrap font-semibold text-[#137347] tabular-nums">
              {stats.bestScore}%
            </p>
          </div>
        </div>
      </section>

      {/* Earned Achievements */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <div className="min-w-0">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Earned Achievements
            </h2>
            <p className="text-sm text-slate-600">
              Milestones unlocked automatically as you read stories and complete quizzes.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums whitespace-nowrap">
            {achievements.filter((a) => a.earned).length} / {achievements.length} unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {achievements.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-xl border p-5 transition-colors ${
                badge.earned
                  ? 'border-emerald-200 bg-white'
                  : 'border-slate-200 bg-slate-50/70 text-slate-500'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    badge.earned
                      ? 'bg-emerald-50 text-[#137347]'
                      : 'bg-slate-200/70 text-slate-400'
                  }`}
                >
                  {badge.earned ? <Award className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold ${
                    badge.earned ? 'text-[#137347]' : 'text-slate-500'
                  }`}
                >
                  {badge.earned ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Earned</span>
                    </>
                  ) : (
                    <span>In Progress</span>
                  )}
                </span>
              </div>

              <h3 className="mt-3 text-sm font-bold text-slate-900">{badge.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{badge.description}</p>
              {badge.earnedDetail && (
                <p className="mt-3 font-mono text-[11px] font-medium text-slate-500 tabular-nums">
                  {badge.earnedDetail}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Reading History Table */}
      <section className="rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="font-display text-xl font-bold text-slate-900">Reading History</h2>
          <p className="text-xs text-slate-500">
            All completed stories and comprehension quiz attempts.
          </p>
        </div>

        {history.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-medium text-slate-700">No stories completed yet.</p>
            <p className="mt-1 text-xs text-slate-500">
              Open any story from the library and finish its quiz to log your first entry.
            </p>
            <button
              type="button"
              onClick={onBrowseLibrary}
              className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
            >
              Browse Stories
            </button>
          </div>
        ) : (
          <div className="rtable-wrap overflow-x-auto">
            <table className="rtable w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-6 py-3">Story Title</th>
                  <th className="px-4 py-3">Grade</th>
                  <th className="px-4 py-3">Language</th>
                  <th className="px-4 py-3 text-right">Quiz Score</th>
                  <th className="px-4 py-3 text-right">Completed</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {history.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td
                      dir={item.language === 'ar' ? 'rtl' : 'ltr'}
                      className={`rt-full px-6 py-3.5 font-medium text-slate-900 ${
                        item.language === 'ar' ? 'font-arabic text-right' : ''
                      }`}
                    >
                      {item.storyTitle}
                    </td>
                    <td data-label="Grade" className="px-4 py-3.5 font-mono text-xs text-slate-600 tabular-nums">
                      Grade {item.grade}
                    </td>
                    <td data-label="Language" className="px-4 py-3.5 text-xs text-slate-600">
                      {item.language === 'ar' ? 'Arabic' : 'English'}
                    </td>
                    <td data-label="Quiz Score" className="px-4 py-3.5 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {item.quizScore}/{item.quizTotal} ({item.percentage}%)
                    </td>
                    <td data-label="Completed" className="px-4 py-3.5 text-right font-mono text-xs text-slate-500 tabular-nums">
                      {new Date(item.completedAt).toLocaleDateString()}
                    </td>
                    <td className="rt-actions px-6 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenStory(item.storyId)}
                        className="text-xs font-semibold text-[#8B1E24] hover:underline"
                      >
                        Read Again
                      </button>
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
