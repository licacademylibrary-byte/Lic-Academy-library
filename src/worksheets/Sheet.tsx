// The interactive worksheet: every question type, instant marking, explanations and a score (the best score is kept for progress).
import { ArrowDown, ArrowRight, ArrowUp, Check, RotateCcw, Timer, X } from 'lucide-react';
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Figure } from './figures';
import { MathKeys } from './MathKeys';
import { formatClock, questionSeconds } from './timing';
import type { Question, SubjectId } from './types';

/** *bold* → <strong>. */
export function rich(text: string): ReactNode {
  const parts = text.split(/\*([^*]+)\*/g);
  return parts.map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : <Fragment key={i}>{p}</Fragment>));
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** A shuffle that is guaranteed to differ from the original order (when possible). */
function scramble<T>(arr: T[]): T[] {
  if (arr.length < 2) return [...arr];
  for (let k = 0; k < 8; k++) {
    const s = shuffle(arr);
    if (s.some((x, i) => x !== arr[i])) return s;
  }
  return [...arr].reverse();
}

// Typed answers: the math keyboard's − and phone dashes count as a minus, and subscript digits (O₂) as digits.
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const norm = (s: string) =>
  s.replace(/[−–]/g, '-').replace(/[₀-₉]/g, (c) => String(SUB.indexOf(c))).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.!]+$/, '').replace(/\s+/g, ' ').trim();

function parseNum(raw: string): number | null {
  let s = raw.replace(/[−–]/g, '-').replace(/÷/g, '/').replace(/\s+/g, '');
  // "2,5" is a decimal comma (as written in Lebanon); "1,000" is a thousands separator.
  s = /^[+-]?\d+,\d{1,2}$|^[+-]?\d+,\d{4,}$/.test(s) ? s.replace(',', '.') : s.replace(/,/g, '');
  if (!s) return null;
  const frac = /^([+-]?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(s);
  if (frac) return Number(frac[2]) === 0 ? null : Number(frac[1]) / Number(frac[2]);
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

type Answer = number | boolean | string | string[] | (number | null)[] | null;

interface Prepared {
  /** Shuffled presentation data for match/order/label. */
  rights?: string[];
  options?: string[];
}

function initial(q: Question, prep: Prepared): Answer {
  switch (q.type) {
    case 'mcq':
    case 'tf':
      return null;
    case 'fill':
    case 'num':
      return '';
    case 'match':
      return q.pairs.map(() => '');
    case 'order':
      return prep.options!;
    case 'sort':
      return q.items.map(() => null);
    case 'label':
      return q.labels.map(() => '');
  }
}

function prepare(q: Question): Prepared {
  if (q.type === 'match') return { rights: shuffle(q.pairs.map((p) => p[1])) };
  if (q.type === 'order') return { options: scramble(q.items) };
  if (q.type === 'label') return { options: shuffle([...q.labels, ...(q.extra ?? [])]) };
  return {};
}

function isAnswered(q: Question, a: Answer): boolean {
  switch (q.type) {
    case 'mcq':
    case 'tf':
      return a !== null;
    case 'fill':
    case 'num':
      return String(a).trim() !== '';
    case 'match':
    case 'label':
      return (a as string[]).every((x) => x !== '');
    case 'order':
      return true;
    case 'sort':
      return (a as (number | null)[]).every((x) => x !== null);
  }
}

/** Fraction of the question that is right (0…1). Multi-part questions earn partial credit. */
function markOf(q: Question, a: Answer): number {
  switch (q.type) {
    case 'mcq':
      return a === q.answer ? 1 : 0;
    case 'tf':
      return a === q.answer ? 1 : 0;
    case 'fill':
      return q.answers.some((x) => norm(x) === norm(String(a))) ? 1 : 0;
    case 'num': {
      const n = parseNum(String(a));
      return n !== null && Math.abs(n - q.answer) < 1e-9 ? 1 : 0;
    }
    case 'match': {
      const arr = a as string[];
      return q.pairs.filter((p, i) => arr[i] === p[1]).length / q.pairs.length;
    }
    case 'order': {
      const arr = a as string[];
      return arr.every((x, i) => x === q.items[i]) ? 1 : 0;
    }
    case 'sort': {
      const arr = a as (number | null)[];
      return q.items.filter((it, i) => arr[i] === it[1]).length / q.items.length;
    }
    case 'label': {
      const arr = a as string[];
      return q.labels.filter((l, i) => arr[i] === l).length / q.labels.length;
    }
  }
}

function correctAnswerText(q: Question): string | null {
  switch (q.type) {
    case 'mcq':
      return q.options[q.answer];
    case 'tf':
      return q.answer ? 'True' : 'False';
    case 'fill':
      return q.answers[0];
    case 'num':
      return `${String(q.answer).replace('-', '−')}${q.unit ? ` ${q.unit}` : ''}`;
    case 'order':
      return q.items.join(' → ');
    default:
      return null; // shown inline per item
  }
}

const TYPE_HINT: Record<Question['type'], string> = {
  mcq: 'Choose one answer',
  tf: 'True or false?',
  fill: 'Type the answer',
  num: 'Type a number',
  match: 'Match the pairs',
  order: 'Put in order',
  sort: 'Sort into groups',
  label: 'Label the figure',
};

/** mathKeys: show the on-screen math keyboard for typed answers (math lessons; number answers always get it). */
/** once: the season journey's level quiz: no timer and no "Try again" once it is checked. */
export function Sheet({ questions, lessonTitle, onScored, onStart, mathKeys = false, grade, subject, once = false }: { questions: Question[]; lessonTitle: string; onScored?: (pct: number) => void; onStart?: () => void; mathKeys?: boolean; grade: number; subject: SubjectId; once?: boolean }) {
  const [attempt, setAttempt] = useState(0);
  const [prepared, setPrepared] = useState<Prepared[]>(() => questions.map(prepare));
  const [answers, setAnswers] = useState<Answer[]>(() => questions.map((q, i) => initial(q, prepared[i])));
  const [checked, setChecked] = useState(false);
  // Timed: one question at a time, each with its own time; when it runs out the answer is locked and the next one opens.
  const limits = useMemo(() => questions.map((q) => questionSeconds(q, grade, subject)), [questions, grade, subject]);
  const totalSeconds = limits.reduce((a, b) => a + b, 0);
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [timedOut, setTimedOut] = useState<boolean[]>(() => questions.map(() => false));
  const [left, setLeft] = useState(limits[0] ?? 0);
  const deadline = useRef(0);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const finished = useRef(false);
  function finish(final: Answer[]) {
    if (once && finished.current) return;
    finished.current = true;
    setChecked(true);
    const got = questions.reduce((n, q, i) => n + markOf(q, final[i]), 0);
    onScored?.(questions.length ? (got / questions.length) * 100 : 0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function advance(outOfTime: boolean) {
    if (outOfTime) setTimedOut((prev) => prev.map((x, k) => (k === current ? true : x)));
    if (current + 1 >= questions.length) finish(answersRef.current);
    else setCurrent(current + 1);
  }

  // Each question's clock runs on real time, so it keeps going if the pupil leaves the page.
  useEffect(() => {
    if (!started || checked || once) return;
    deadline.current = Date.now() + limits[current] * 1000;
    setLeft(limits[current]);
    const id = window.setInterval(() => {
      const s = Math.ceil((deadline.current - Date.now()) / 1000);
      setLeft(Math.max(0, s));
      if (s <= 0) {
        window.clearInterval(id);
        advance(true);
      }
    }, 250);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, checked, current, attempt]);

  const set = (i: number, v: Answer) => setAnswers((prev) => prev.map((x, k) => (k === i ? v : x)));
  const answered = questions.filter((q, i) => isAnswered(q, answers[i])).length;
  const scores = checked ? questions.map((q, i) => markOf(q, answers[i])) : [];
  const total = scores.reduce((s, x) => s + x, 0);
  const pct = checked ? Math.round((total / questions.length) * 100) : 0;

  function retry() {
    const next = attempt + 1;
    setAttempt(next);
    const prep = questions.map(prepare);
    setPrepared(prep);
    setAnswers(questions.map((q, i) => initial(q, prep[i])));
    setChecked(false);
    setCurrent(0);
    setTimedOut(questions.map(() => false));
    setStarted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="ws-sheet">
      {checked && (
        <div className={`ws-score ${pct >= 80 ? 'is-great' : pct >= 50 ? 'is-ok' : 'is-low'}`} role="status">
          <div className="ws-score-ring" style={{ '--p': pct } as React.CSSProperties}>
            <span>{pct}%</span>
          </div>
          <div>
            <p className="ws-score-title">
              {pct === 100 ? 'Perfect! Every answer is right.' : pct >= 80 ? 'Great work!' : pct >= 50 ? 'Good effort — check the corrections below.' : once ? 'Not passed this time. The next level opens tomorrow. · لم تنجح هذه المرة. المستوى التالي يُفتح غدًا.' : 'Keep practising — read the rules again, then try once more.'}
            </p>
            <p className="ws-score-sub">
              {Math.round(total * 10) / 10} of {questions.length} points · {lessonTitle}
              {once ? (pct >= 50 ? ' · level passed' : ' · level not passed') : ' · your best score counts towards your progress'}
            </p>
          </div>
          {!once && (
            <button type="button" className="ws-btn ws-btn-ghost" onClick={retry}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Try again
            </button>
          )}
        </div>
      )}

      {!checked && !started && (
        <div className="ws-start">
          {once ? <span className="text-3xl" aria-hidden="true">📝</span> : <Timer className="h-8 w-8" aria-hidden="true" />}
          <h2>{once ? 'Level quiz · اختبار المستوى' : 'Timed worksheet'}</h2>
          {once ? (
            <>
              <p>{questions.length} questions · {questions.length} أسئلة</p>
              <ul>
                <li>Answer one question at a time with “Next question”. You can't go back.</li>
                <li>You need <strong>50%</strong> to pass the level. When you check your answers, the result is final.</li>
                <li><strong>Stay on this page.</strong> If you switch to another app or close the page, the quiz <strong>starts again from the beginning</strong> with the questions in a new order. The <strong>3rd time</strong> you leave, the level is <strong>failed with 0%</strong>.</li>
                <li lang="ar" dir="rtl">أجب عن سؤال واحد في كل مرة بالضغط على «السؤال التالي»، ولا يمكنك الرجوع.</li>
                <li lang="ar" dir="rtl">تحتاج إلى <strong>50%</strong> لتنجح في المستوى. عندما تتحقّق من إجاباتك تصبح النتيجة نهائية.</li>
                <li lang="ar" dir="rtl"><strong>ابقَ في هذه الصفحة.</strong> إذا انتقلت إلى تطبيق آخر أو أغلقت الصفحة، <strong>يبدأ الاختبار من جديد</strong> بترتيب جديد للأسئلة. وفي <strong>المرة الثالثة</strong> التي تغادر فيها <strong>ترسب في المستوى بنتيجة 0%</strong>.</li>
              </ul>
            </>
          ) : (
            <>
              <p>
                {questions.length} questions · about <strong>{Math.ceil(totalSeconds / 60)} min</strong> in total.
              </p>
              <ul>
                <li>Each question has its own timer, set for what a Grade {grade} pupil needs to read it and solve it.</li>
                <li>When the time is up, your answer is saved as it is and the next question opens.</li>
                <li>You can go on early with “Next question”, but you can’t go back.</li>
                <li>The timer keeps running if you leave the page.</li>
              </ul>
            </>
          )}
          <button type="button" className="ws-btn" onClick={() => { onStart?.(); setStarted(true); }}>
            {once ? 'Start the quiz · ابدأ الاختبار' : 'Start the worksheet'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {(checked || started) && (
      <ol className="ws-questions" start={checked ? 1 : current + 1}>
        {questions.map((q, i) => {
          if (!checked && i !== current) return null;
          const s = scores[i];
          const state = !checked ? '' : s === 1 ? 'is-right' : s > 0 ? 'is-partial' : 'is-wrong';
          const showCorrect = checked && s < 1 ? correctAnswerText(q) : null;
          return (
            <li key={`${attempt}-${i}`} className={`ws-q ${state}`}>
              <div className="ws-q-head">
                <span className="ws-q-num">{i + 1}</span>
                <span className="ws-q-type">{TYPE_HINT[q.type]}</span>
                {checked && (
                  <span className="ws-q-mark" aria-label={s === 1 ? 'Correct' : s > 0 ? 'Partly correct' : 'Incorrect'}>
                    {s === 1 ? <Check className="h-4 w-4" /> : s > 0 ? `${Math.round(s * 100)}%` : <X className="h-4 w-4" />}
                  </span>
                )}
              </div>
              {!checked && !once && <QuestionClock left={left} limit={limits[i]} />}
              {checked && timedOut[i] && <p className="ws-q-timeout">⏱ Time ran out on this question.</p>}
              <p className="ws-q-prompt">{rich(q.prompt)}</p>
              {/* While answering (one question at a time) every question shows its diagram; on the corrections page a
                  diagram is drawn once and the questions right after it that use the same one refer to it above. */}
              {q.figure && q.type !== 'label' && (!checked || questions[i - 1]?.figure !== q.figure) && (
                <div className="ws-figure ws-figure-inline">
                  <Figure id={q.figure} />
                </div>
              )}
              <QuestionBody q={q} prep={prepared[i]} value={answers[i]} onChange={(v) => set(i, v)} checked={checked} mathKeys={mathKeys} />
              {checked && (showCorrect || q.explain) && (
                <div className="ws-feedback">
                  {showCorrect && (
                    <p>
                      <strong>Answer:</strong> {showCorrect}
                    </p>
                  )}
                  {q.explain && <p>{rich(q.explain)}</p>}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      )}

      {!checked && started && (
        <div className="ws-submit">
          <p className="ws-progress-text">
            Question {current + 1} of {questions.length} · {answered} answered
          </p>
          <div className="ws-progress" aria-hidden="true">
            <span style={{ width: `${(current / questions.length) * 100}%` }} />
          </div>
          <button type="button" className="ws-btn" onClick={() => advance(false)}>
            {current + 1 < questions.length ? (
              <>
                Next question <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                <Check className="h-4 w-4" aria-hidden="true" /> Check my answers
              </>
            )}
          </button>
        </div>
      )}
      {checked && !once && (
        <div className="ws-submit">
          <button type="button" className="ws-btn" onClick={retry}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Try again
          </button>
        </div>
      )}
    </div>
  );
}

/** The countdown for the open question: a bar that empties, amber near the end, red in the last seconds. */
function QuestionClock({ left, limit }: { left: number; limit: number }) {
  const frac = limit ? left / limit : 0;
  const level = left <= 5 ? 'is-red' : frac <= 0.3 ? 'is-amber' : '';
  return (
    <div className={`ws-clock ${level}`} role="timer" aria-live="off" aria-label={`${left} seconds left`}>
      <Timer className="h-4 w-4" aria-hidden="true" />
      <span className="ws-clock-bar" aria-hidden="true">
        <span style={{ width: `${Math.max(0, Math.min(1, frac)) * 100}%` }} />
      </span>
      <span className="ws-clock-text">{formatClock(left)}</span>
    </div>
  );
}

function QuestionBody({ q, prep, value, onChange, checked, mathKeys }: { q: Question; prep: Prepared; value: Answer; onChange: (v: Answer) => void; checked: boolean; mathKeys: boolean }) {
  switch (q.type) {
    case 'mcq':
      return (
        <div className="ws-options" role="radiogroup">
          {q.options.map((o, k) => {
            const chosen = value === k;
            const cls = checked ? (k === q.answer ? 'is-right' : chosen ? 'is-wrong' : '') : chosen ? 'is-chosen' : '';
            return (
              <button key={k} type="button" role="radio" aria-checked={chosen} disabled={checked} className={`ws-option ${cls}`} onClick={() => onChange(k)}>
                <span className="ws-option-key">{String.fromCharCode(65 + k)}</span>
                <span>{o}</span>
              </button>
            );
          })}
        </div>
      );
    case 'tf':
      return (
        <div className="ws-options ws-options-row" role="radiogroup">
          {[true, false].map((b) => {
            const chosen = value === b;
            const cls = checked ? (b === q.answer ? 'is-right' : chosen ? 'is-wrong' : '') : chosen ? 'is-chosen' : '';
            return (
              <button key={String(b)} type="button" role="radio" aria-checked={chosen} disabled={checked} className={`ws-option ${cls}`} onClick={() => onChange(b)}>
                {b ? 'True' : 'False'}
              </button>
            );
          })}
        </div>
      );
    case 'fill':
    case 'num':
      return <TypedAnswer q={q} value={String(value ?? '')} onChange={onChange} checked={checked} math={mathKeys || q.type === 'num'} />;
    case 'match': {
      const arr = value as string[];
      return (
        <div className="ws-match">
          {q.pairs.map(([left, right], k) => {
            const cls = checked ? (arr[k] === right ? 'is-right' : 'is-wrong') : '';
            return (
              <label key={k} className={`ws-match-row ${cls}`}>
                <span className="ws-match-left">{left}</span>
                <select className="ws-select" value={arr[k]} disabled={checked} onChange={(e) => onChange(arr.map((x, j) => (j === k ? e.target.value : x)))}>
                  <option value="">Choose…</option>
                  {prep.rights!.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                {checked && arr[k] !== right && <span className="ws-fix">→ {right}</span>}
              </label>
            );
          })}
        </div>
      );
    }
    case 'order': {
      const arr = value as string[];
      const move = (from: number, to: number) => {
        if (to < 0 || to >= arr.length) return;
        const next = [...arr];
        [next[from], next[to]] = [next[to], next[from]];
        onChange(next);
      };
      return (
        <ol className="ws-order">
          {arr.map((item, k) => {
            const cls = checked ? (item === q.items[k] ? 'is-right' : 'is-wrong') : '';
            return (
              <li key={`${item}-${k}`} className={`ws-order-item ${cls}`}>
                <span className="ws-order-n">{k + 1}</span>
                <span className="ws-order-text">{item}</span>
                {!checked && (
                  <span className="ws-order-btns">
                    <button type="button" onClick={() => move(k, k - 1)} disabled={k === 0} aria-label={`Move “${item}” up`}>
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => move(k, k + 1)} disabled={k === arr.length - 1} aria-label={`Move “${item}” down`}>
                      <ArrowDown className="h-4 w-4" />
                    </button>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      );
    }
    case 'sort': {
      const arr = value as (number | null)[];
      return (
        <div className="ws-sort">
          {q.items.map(([text, right], k) => {
            const cls = checked ? (arr[k] === right ? 'is-right' : 'is-wrong') : '';
            return (
              <div key={k} className={`ws-sort-row ${cls}`}>
                <span className="ws-sort-item">{text}</span>
                <span className="ws-sort-groups" role="radiogroup" aria-label={`Group for ${text}`}>
                  {q.groups.map((g, gi) => (
                    <button
                      key={gi}
                      type="button"
                      role="radio"
                      aria-checked={arr[k] === gi}
                      disabled={checked}
                      className={`ws-chip ${arr[k] === gi ? 'is-on' : ''} ${checked && gi === right ? 'is-answer' : ''}`}
                      onClick={() => onChange(arr.map((x, j) => (j === k ? gi : x)))}
                    >
                      {g}
                    </button>
                  ))}
                </span>
              </div>
            );
          })}
        </div>
      );
    }
    case 'label': {
      const arr = value as string[];
      return (
        <div className="ws-label">
          <div className="ws-figure">
            <Figure id={q.figure} />
          </div>
          <div className="ws-match">
            {q.labels.map((right, k) => {
              const cls = checked ? (arr[k] === right ? 'is-right' : 'is-wrong') : '';
              return (
                <label key={k} className={`ws-match-row ${cls}`}>
                  <span className="ws-fig-num">{k + 1}</span>
                  <select className="ws-select" value={arr[k]} disabled={checked} onChange={(e) => onChange(arr.map((x, j) => (j === k ? e.target.value : x)))}>
                    <option value="">Choose…</option>
                    {prep.options!.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  {checked && arr[k] !== right && <span className="ws-fix">→ {right}</span>}
                </label>
              );
            })}
          </div>
        </div>
      );
    }
  }
}

/** A typed answer, with the math keyboard under it for math. */
function TypedAnswer({ q, value, onChange, checked, math }: { q: Question & { type: 'fill' | 'num' }; value: string; onChange: (v: Answer) => void; checked: boolean; math: boolean }) {
  const ref = useRef<HTMLInputElement>(null);
  const [keys, setKeys] = useState(math);
  const showKeys = math && keys && !checked;
  return (
    <div className="ws-typed">
      <div className="ws-input-row">
        <input
          ref={ref}
          className="ws-input"
          type="text"
          // With the math keys open, the phone's own keyboard stays closed so the question stays in view.
          inputMode={showKeys ? 'none' : undefined}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder={q.type === 'num' ? 'e.g. −12 or 3/4' : 'Your answer'}
          value={value}
          disabled={checked}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Answer"
        />
        {q.type === 'num' && q.unit && <span className="ws-num-unit">{q.unit}</span>}
        {q.type === 'num' && !checked && (
          <button type="button" className="ws-minus" onClick={() => onChange(value.startsWith('−') || value.startsWith('-') ? value.slice(1) : `−${value}`)} aria-label="Toggle the minus sign">
            ±
          </button>
        )}
        {math && !checked && !keys && (
          <button type="button" className="ws-mk-open" onClick={() => setKeys(true)} aria-label="Show the math keyboard">
            ∑ 123
          </button>
        )}
      </div>
      {showKeys && (
        <MathKeys
          inputRef={ref}
          value={value}
          onChange={(v) => onChange(v)}
          onUseLetters={() => {
            setKeys(false);
            requestAnimationFrame(() => ref.current?.focus());
          }}
        />
      )}
    </div>
  );
}
