// "Every Day a New Challenge": a dashboard card with the grade's word of the day and a 4-choice question about its meaning.
// One try per day; a new word comes at midnight Beirut time. Staff can look at any grade's word.
import { CalendarDays, CheckCircle2, Flame, Sparkles, XCircle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { gradeLabel } from '../grades';
import { beirutDay, challengeFor, dailyStreak, DAILY_GRADES, loadDaily, msToNextDay, saveAnswer, type DailyAnswer } from '../daily/daily';
import type { UserAccount } from '../types';

const fmt = (ms: number) => {
  const h = Math.floor(ms / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  return h > 0 ? `${h} h ${m} min` : `${Math.max(1, m)} min`;
};

export function DailyChallenge({ user }: { user: UserAccount }) {
  const u = user.username;
  const ownGrade = user.role === 'student' && typeof user.grade === 'number' && DAILY_GRADES.includes(user.grade) ? user.grade : null;
  const isStaff = user.role === 'teacher' || user.role === 'admin';
  const [grade, setGrade] = useState<number>(ownGrade ?? DAILY_GRADES[0]);
  const [day, setDay] = useState(() => beirutDay());
  const [left, setLeft] = useState(() => msToNextDay());

  // Ticks every minute; when Beirut passes midnight the card switches to the new word by itself.
  useEffect(() => {
    const t = window.setInterval(() => {
      setLeft(msToNextDay());
      setDay(beirutDay());
    }, 30_000);
    return () => window.clearInterval(t);
  }, []);

  const c = useMemo(() => challengeFor(grade, day), [grade, day]);
  const [answer, setAnswer] = useState<DailyAnswer | null>(null);
  useEffect(() => {
    setAnswer(c ? loadDaily(u)[`${c.day}:${c.grade}`] ?? null : null);
  }, [c, u]);
  const stats = useMemo(() => dailyStreak(u, grade, day), [u, grade, day, answer]);

  if (!c || (!ownGrade && !isStaff)) return null;

  const pick = (i: number) => {
    if (answer) return;
    setAnswer(saveAnswer(u, c, i));
  };

  return (
    <section aria-labelledby="daily-h" className="surface-card rise mt-5 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[var(--surface-2)] px-5 py-3 sm:px-6">
        <h2 id="daily-h" className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
          <Sparkles className="h-5 w-5 text-[var(--brand)]" aria-hidden="true" /> Every Day a New Challenge
        </h2>
        <div className="flex items-center gap-3 text-xs font-semibold text-slate-600">
          {stats.streak > 0 && (
            <span className="inline-flex items-center gap-1 text-orange-600">
              <Flame className="h-4 w-4" aria-hidden="true" /> {stats.streak} day{stats.streak === 1 ? '' : 's'} in a row
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-4 w-4" aria-hidden="true" /> New word in {fmt(left)}
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {isStaff && (
          <label className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-700">
            Grade
            <select value={grade} onChange={(e) => setGrade(Number(e.target.value))} className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm">
              {DAILY_GRADES.map((g) => (
                <option key={g} value={g}>
                  {gradeLabel(g)}
                </option>
              ))}
            </select>
          </label>
        )}
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Word of the day{ownGrade ? ` · ${gradeLabel(ownGrade)}` : ''}
        </p>
        <p className="mt-1 font-display text-3xl font-bold text-[var(--brand)]">{c.word}</p>
        <p className="mt-3 text-base font-semibold text-slate-900">
          What does “{c.word}” mean?
        </p>

        <div role="radiogroup" aria-label={`Meaning of ${c.word}`} className="mt-3 grid gap-2 sm:grid-cols-2">
          {c.options.map((opt, i) => {
            const chosen = answer?.choice === i;
            const right = i === c.answer;
            const tone = !answer
              ? 'border-slate-200 hover:border-[var(--brand)] hover:bg-[var(--surface-2)]'
              : right
                ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                : chosen
                  ? 'border-rose-400 bg-rose-50 text-rose-900'
                  : 'border-slate-200 opacity-60';
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={chosen}
                disabled={Boolean(answer)}
                onClick={() => pick(i)}
                className={`flex min-h-[48px] items-center gap-2 rounded-xl border-2 px-3 py-2 text-left text-sm font-semibold transition-colors ${tone}`}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">{opt}</span>
                {answer && right && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-label="Right answer" />}
                {answer && chosen && !right && <XCircle className="h-5 w-5 shrink-0 text-rose-500" aria-label="Your answer" />}
              </button>
            );
          })}
        </div>

        {answer && (
          <div aria-live="polite" className={`mt-4 rounded-xl p-4 text-sm ${answer.correct ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-900'}`}>
            <p className="font-bold">{answer.correct ? 'Well done! That’s right. 🎉' : 'Not this time. The right answer is shown in green.'}</p>
            <p className="mt-1">
              <span className="font-semibold">{c.word}</span> = {c.options[c.answer]} ·{' '}
              <span dir="rtl" lang="ar" className="font-arabic">
                {c.arabic}
              </span>
            </p>
            <p className="mt-1 italic">“{c.example}”</p>
            <p className="mt-2 text-xs font-semibold opacity-80">Come back tomorrow for a new word!</p>
          </div>
        )}
        {stats.answered > 0 && (
          <p className="mt-3 text-xs text-slate-500">
            You have got {stats.correct} word{stats.correct === 1 ? '' : 's'} right so far.
          </p>
        )}
      </div>
    </section>
  );
}
