import { CheckCircle2, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { recordQuizDay } from '../activity';
import { loadQuiz, localResults, submitResult, type Quiz } from '../quizzes';
import type { UserAccount } from '../types';
import type { LibraryVideo } from '../videoLibrary';

interface StoryQuizProps {
  video: LibraryVideo;
  user: UserAccount | null;
  /** Show the questions straight away (on the quiz page). */
  autoStart?: boolean;
  /** Back to the story (shown with the score once the quiz is submitted). */
  onBack?: () => void;
}

const TEXT = {
  en: { title: 'Story quiz', start: 'Take the quiz', check: 'Submit answers', again: 'Try again', of: 'of',
    score: 'Your score', answerAll: 'Answer every question first.', sent: 'Your mark was sent to your teacher.',
    notSent: 'Your mark is saved on this device.', best: 'Best so far' },
  ar: { title: 'اختبار القصة', start: 'ابدأ الاختبار', check: 'أرسل الإجابات', again: 'حاول مرة أخرى', of: 'من',
    score: 'علامتك', answerAll: 'أجب عن جميع الأسئلة أولًا.', sent: 'أُرسلت علامتك إلى معلمك.',
    notSent: 'حُفظت علامتك على هذا الجهاز.', best: 'أفضل علامة' },
};

/** A multiple-choice quiz about the story (shown on its own quiz page, after the story has been watched). */
export function StoryQuiz({ video, user, autoStart = false, onBack }: StoryQuizProps) {
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [open, setOpen] = useState(autoStart);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState<boolean | null>(null);
  const [warn, setWarn] = useState(false);
  const best = localResults(user?.username)[video.id];

  useEffect(() => {
    let alive = true;
    setQuiz(null);
    setOpen(autoStart);
    setSubmitted(false);
    setAnswers([]);
    loadQuiz(video.id).then((q) => alive && setQuiz(q));
    return () => {
      alive = false;
    };
  }, [video.id, autoStart]);

  if (!quiz) return null;
  const t = TEXT[quiz.language] ?? TEXT.en;
  const isArabic = quiz.language === 'ar';
  const score = quiz.questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);

  async function submit() {
    if (!quiz) return;
    if (quiz.questions.some((_, i) => answers[i] === undefined)) {
      setWarn(true);
      return;
    }
    setWarn(false);
    setSubmitted(true);
    setSent(null);
    recordQuizDay(user?.username);
    const ok = await submitResult(user, {
      videoId: video.id,
      title: video.title,
      grade: video.grade,
      score,
      total: quiz.questions.length,
      answers,
      at: new Date().toISOString(),
    });
    setSent(ok);
  }

  return (
    <section
      aria-label={t.title}
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`mt-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 ${isArabic ? 'font-arabic text-right' : 'text-left'}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg font-bold text-slate-900">
          {t.title} <span className="text-sm font-medium text-slate-500">· {quiz.questions.length}</span>
        </h2>
        {best && (
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            {t.best}: {best.score} {t.of} {best.total}
          </span>
        )}
      </div>

      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-3 min-h-[44px] rounded-lg bg-[#8B1E24] px-5 text-sm font-semibold text-white hover:bg-[#73171C]"
        >
          {t.start}
        </button>
      ) : (
        <ol className="mt-4 space-y-5">
          {quiz.questions.map((q, qi) => (
            <li key={qi} className="min-w-0">
              <p className="font-semibold text-slate-900">
                {qi + 1}. {q.q}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oi) => {
                  const chosen = answers[qi] === oi;
                  const correct = submitted && oi === q.answer;
                  const wrong = submitted && chosen && oi !== q.answer;
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={submitted}
                      aria-pressed={chosen}
                      onClick={() => setAnswers((a) => Object.assign([...a], { [qi]: oi }))}
                      className={`flex min-h-[44px] items-center gap-2 rounded-lg border px-3 py-2 text-start text-sm transition-colors ${
                        correct
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : wrong
                            ? 'border-red-400 bg-red-50 text-red-900'
                            : chosen
                              ? 'border-[#8B1E24] bg-[#8B1E24]/5 text-slate-900'
                              : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {correct ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : wrong ? <XCircle className="h-4 w-4 shrink-0" /> : null}
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>
      )}

      {open && !submitted && (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={submit}
            className="min-h-[44px] rounded-lg bg-[#8B1E24] px-5 text-sm font-semibold text-white hover:bg-[#73171C]"
          >
            {t.check}
          </button>
          {warn && <p className="text-sm font-medium text-red-700">{t.answerAll}</p>}
        </div>
      )}

      {submitted && (
        <div role="status" className="mt-5 flex flex-wrap items-center gap-3 rounded-xl bg-slate-50 p-4">
          <p className="font-display text-xl font-bold text-slate-900">
            {t.score}: {score} {t.of} {quiz.questions.length}
          </p>
          {sent !== null && <p className="text-sm text-slate-600">{sent ? t.sent : t.notSent}</p>}
          <div className="flex w-full flex-wrap gap-2">
            <button
              type="button"
              onClick={() => { setSubmitted(false); setSent(null); setAnswers([]); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              ↻ {t.again}
            </button>
            {onBack && (
              <button type="button" onClick={onBack} className="min-h-[44px] rounded-lg bg-[#8B1E24] px-4 text-sm font-semibold text-white hover:bg-[#73171C]">
                {isArabic ? 'العودة إلى القصة' : 'Back to the story'}
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
