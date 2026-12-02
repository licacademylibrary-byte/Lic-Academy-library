// One experiment, start to finish: intro & objective -> prediction -> hands-on lab -> explanation -> quiz -> done.
import { ArrowLeft, ArrowRight, CheckCircle2, FlaskConical, Lightbulb, NotebookPen, RotateCcw, Target, Trophy, XCircle } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { recordQuizDay } from '../activity';
import { gradeLabel } from '../grades';
import { submitResult } from '../quizzes';
import type { UserAccount } from '../types';
import { LabArt } from './LabArt';
import { loadLabBook, markLabOpened, recordAttempt, recordChallenge } from './labProgress';
import type { Experiment } from './types';

const STEPS = ['Intro', 'Predict', 'Experiment', 'Learn', 'Quiz', 'Done'] as const;
type Step = 0 | 1 | 2 | 3 | 4 | 5;

interface Props {
  experiment: Experiment;
  user: UserAccount | null;
  onBack: () => void;
}

export function LabView({ experiment: ex, user, onBack }: Props) {
  const u = user?.username ?? null;
  const [step, setStep] = useState<Step>(0);
  const [reached, setReached] = useState<Step>(0);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [run, setRun] = useState(0); // remounts the simulation for a fresh attempt
  const [goals, setGoals] = useState<Set<string>>(new Set());
  const [log, setLog] = useState<Array<{ t: number; text: string }>>([]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState<boolean | null>(null);
  const [warn, setWarn] = useState(false);
  const best = useMemo(() => loadLabBook(u)[ex.id], [u, ex.id, submitted]);
  const topRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    markLabOpened(u, ex.id);
  }, [u, ex.id]);

  function go(s: Step) {
    setStep(s);
    setReached((r) => (s > r ? s : r));
    // Keep the step's start in view (the stepper sits under the sticky top bar).
    requestAnimationFrame(() => {
      const el = topRef.current;
      if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function onGoal(id: string) {
    setGoals((g) => {
      if (g.has(id)) return g;
      const next = new Set(g);
      next.add(id);
      return next;
    });
    recordChallenge(u, ex.id, id);
  }
  function onLog(text: string) {
    setLog((l) => (l[0]?.text === text ? l : [{ t: Date.now(), text }, ...l].slice(0, 8)));
  }

  function repeat() {
    setRun((n) => n + 1);
    setGoals(new Set());
    setLog([]);
    setAnswers([]);
    setSubmitted(false);
    setSent(null);
    setPrediction(null);
    setStep(1);
  }

  const score = ex.quiz.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
  async function submitQuiz() {
    if (ex.quiz.some((_, i) => answers[i] === undefined)) {
      setWarn(true);
      return;
    }
    setWarn(false);
    setSubmitted(true);
    recordQuizDay(u);
    recordAttempt(u, ex.id, {
      at: new Date().toISOString(),
      predicted: prediction === ex.prediction.answer,
      challenges: goals.size,
      score,
      total: ex.quiz.length,
    });
    const ok = await submitResult(user, {
      videoId: `lab-${ex.id}`,
      title: `Science Lab · ${ex.title}`,
      grade: ex.grade,
      score,
      total: ex.quiz.length,
      answers,
      at: new Date().toISOString(),
    });
    setSent(ok);
  }

  const Sim = ex.Sim;
  const accent = { '--lab-a': ex.accent[0], '--lab-b': ex.accent[1] } as React.CSSProperties;

  return (
    <div className="lab-page mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8" style={accent}>
      <div ref={topRef} className="lab-top">
        <button type="button" onClick={onBack} className="lab-back">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Science Lab
        </button>
        <div className="min-w-0">
          <p className="lab-kicker">
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" /> {gradeLabel(ex.grade)} · {ex.topic}
          </p>
          <h1 className="lab-title">{ex.title}</h1>
          <p lang="ar" dir="rtl" className="lab-title-ar font-arabic">{ex.titleAr}</p>
        </div>
        <ol className="lab-steps" aria-label="Experiment steps">
          {STEPS.map((label, i) => {
            const state = i === step ? 'current' : i <= reached ? 'done' : 'todo';
            return (
              <li key={label}>
                <button
                  type="button"
                  disabled={i > reached}
                  aria-current={i === step ? 'step' : undefined}
                  onClick={() => go(i as Step)}
                  className={`lab-step is-${state}`}
                >
                  <span className="lab-step-dot">{state === 'done' && i !== step ? <CheckCircle2 className="h-3.5 w-3.5" /> : i + 1}</span>
                  <span className="lab-step-label">{label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div key={`${step}-${run}`} className="lab-step-in">
        {step === 0 && (
          <section className="lab-intro">
            <div className="lab-intro-art" aria-hidden="true">
              <LabArt icon={ex.icon} />
            </div>
            <div className="lab-intro-body">
              <p className="lab-intro-text">{ex.intro}</p>
              <div className="lab-objective">
                <Target className="h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="lab-label">Learning objective</p>
                  <p>{ex.objective}</p>
                </div>
              </div>
              <p className="lab-label mt-4">Your challenges</p>
              <ul className="lab-challenge-preview">
                {ex.challenges.map((c) => (
                  <li key={c.id}>{c.text}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button type="button" onClick={() => go(1)} className="lab-cta">
                  Enter the lab <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-sm text-[var(--text-muted)]">About {ex.minutes} minutes</span>
                {best?.completed && (
                  <span className="lab-chip-done">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Completed · best quiz {best.bestScore}/{best.total}
                  </span>
                )}
              </div>
            </div>
          </section>
        )}

        {step === 1 && (
          <section className="lab-card">
            <p className="lab-label">
              <Lightbulb className="h-4 w-4" aria-hidden="true" /> Make a prediction
            </p>
            <h2 className="lab-h2">{ex.prediction.q}</h2>
            <p className="text-sm text-[var(--text-muted)]">Scientists guess first, then test. There is no wrong guess here.</p>
            <div className="lab-options">
              {ex.prediction.options.map((o, i) => (
                <button key={o} type="button" aria-pressed={prediction === i} onClick={() => setPrediction(i)} className="lab-option">
                  {o}
                </button>
              ))}
            </div>
            <button type="button" disabled={prediction === null} onClick={() => go(2)} className="lab-cta mt-5">
              Lock in my prediction & start <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </section>
        )}

        {step === 2 && (
          <div className="lab-bench">
            <div className="lab-stage-wrap">
              <Sim key={run} onGoal={onGoal} onLog={onLog} goals={goals} />
            </div>
            <aside className="lab-side">
              <section className="lab-card lab-card-tight">
                <p className="lab-label">
                  <Target className="h-4 w-4" aria-hidden="true" /> Challenges · {goals.size}/{ex.challenges.length}
                </p>
                <ul className="lab-challenges">
                  {ex.challenges.map((c) => (
                    <li key={c.id} className={goals.has(c.id) ? 'is-done' : ''}>
                      <span className="lab-check" aria-hidden="true">{goals.has(c.id) ? <CheckCircle2 className="h-4 w-4" /> : null}</span>
                      <span>
                        {c.text}
                        <span className="sr-only">{goals.has(c.id) ? ' (done)' : ' (not yet)'}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="lab-meter" aria-hidden="true">
                  <span style={{ width: `${(goals.size / ex.challenges.length) * 100}%` }} />
                </div>
              </section>
              <section className="lab-card lab-card-tight">
                <p className="lab-label">
                  <NotebookPen className="h-4 w-4" aria-hidden="true" /> Lab notebook
                </p>
                {log.length === 0 ? (
                  <p className="text-sm text-[var(--text-faint)]">Your observations will appear here as you experiment.</p>
                ) : (
                  <ol className="lab-log">
                    {log.map((l) => (
                      <li key={l.t}>{l.text}</li>
                    ))}
                  </ol>
                )}
              </section>
              <button type="button" disabled={goals.size === 0} onClick={() => go(3)} className="lab-cta w-full justify-center">
                What did I discover? <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {goals.size === 0 && <p className="text-center text-xs text-[var(--text-faint)]">Complete at least one challenge to continue.</p>}
            </aside>
          </div>
        )}

        {step === 3 && (
          <section className="lab-learn">
            <div className={`lab-card lab-verdict ${prediction === ex.prediction.answer ? 'is-right' : 'is-wrong'}`}>
              <p className="lab-label">Your prediction</p>
              <p className="font-semibold">
                {prediction !== null ? ex.prediction.options[prediction] : '—'}{' '}
                {prediction === ex.prediction.answer ? '— you were right!' : '— the experiment showed something different.'}
              </p>
              <p className="mt-1 text-sm">{ex.prediction.reveal}</p>
            </div>
            <div className="lab-card">
              <p className="lab-label">The science</p>
              {ex.explanation.map((p) => (
                <p key={p} className="lab-prose">{p}</p>
              ))}
            </div>
            <div className="lab-card lab-conclusion">
              <p className="lab-label">What you discovered</p>
              <ul>
                {ex.conclusion.map((c) => (
                  <li key={c}>
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" /> {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => go(2)} className="lab-btn lab-btn-ghost">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to the experiment
              </button>
              <button type="button" onClick={() => go(4)} className="lab-cta">
                Take the lab quiz <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        )}

        {step === 4 && (
          <section className="lab-card">
            <p className="lab-label">Lab quiz · {ex.quiz.length} questions</p>
            <ol className="mt-3 space-y-5">
              {ex.quiz.map((q, qi) => (
                <li key={q.q}>
                  <p className="font-semibold text-[var(--text)]">
                    {qi + 1}. {q.q}
                  </p>
                  <div className="lab-options">
                    {q.options.map((opt, oi) => {
                      const chosen = answers[qi] === oi;
                      const correct = submitted && oi === q.answer;
                      const wrong = submitted && chosen && oi !== q.answer;
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          aria-pressed={chosen}
                          onClick={() => setAnswers((a) => Object.assign([...a], { [qi]: oi }))}
                          className={`lab-option ${correct ? 'is-correct' : wrong ? 'is-wrong' : ''}`}
                        >
                          {correct ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : wrong ? <XCircle className="h-4 w-4 shrink-0" /> : null}
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {submitted && <p className="lab-why">{q.why}</p>}
                </li>
              ))}
            </ol>
            {!submitted ? (
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button type="button" onClick={submitQuiz} className="lab-cta">
                  Submit answers
                </button>
                {warn && <p className="text-sm font-medium text-red-600">Answer every question first.</p>}
              </div>
            ) : (
              <div role="status" className="lab-score">
                <p className="font-display text-xl font-bold">
                  Your score: {score} of {ex.quiz.length}
                </p>
                {sent !== null && (
                  <p className="text-sm text-[var(--text-muted)]">{sent ? 'Your mark was sent to your teacher.' : 'Your mark is saved on this device.'}</p>
                )}
                <button type="button" onClick={() => go(5)} className="lab-cta">
                  Finish <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </section>
        )}

        {step === 5 && (
          <section className="lab-card lab-done">
            <div className="lab-done-badge" aria-hidden="true">
              <Trophy className="h-10 w-10" />
            </div>
            <h2 className="lab-h2">Experiment complete!</h2>
            <p className="text-[var(--text-muted)]">
              Quiz {score}/{ex.quiz.length} · Challenges {goals.size}/{ex.challenges.length} · Prediction{' '}
              {prediction === ex.prediction.answer ? 'correct' : 'tested'}
            </p>
            {goals.size < ex.challenges.length && (
              <p className="mt-2 text-sm text-[var(--text-muted)]">Tip: repeat the experiment and try the challenges you have not finished yet.</p>
            )}
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={repeat} className="lab-btn lab-btn-ghost">
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Repeat the experiment
              </button>
              <button type="button" onClick={onBack} className="lab-cta">
                Back to the Science Lab
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
