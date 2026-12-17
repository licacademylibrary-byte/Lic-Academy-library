// Worksheets: Grades 1–9 → subject → unit → lesson (rules, then an interactive sheet).
import { loadWsBook, recordWorksheet } from './wsProgress';
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, ClipboardList, Lightbulb, PencilLine } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useBackStep } from '../back';
import { managedGrades } from '../grades';
import type { UserAccount } from '../types';
import { Figure } from './figures';
import { SUBJECTS, WORKSHEET_GRADES, retiredSolvedFor, subjectsFor, unitsFor } from './catalog';
import { Sheet, rich } from './Sheet';
import type { SubjectId, Unit } from './types';
import './worksheets.css';

type Tab = 'rules' | 'sheet';

export function WorksheetsView({ user }: { user: UserAccount }) {
  const grades = useMemo(() => {
    if (user.role === 'student') return WORKSHEET_GRADES.filter((g) => g === user.grade);
    const managed = managedGrades(user);
    const list = managed ? WORKSHEET_GRADES.filter((g) => managed.includes(g)) : [...WORKSHEET_GRADES];
    return list.length ? list : [...WORKSHEET_GRADES];
  }, [user]);

  const [grade, setGrade] = useState<number>(() => (grades.includes(7) ? 7 : grades[0] ?? 7));
  const [subject, setSubject] = useState<SubjectId | null>(null);
  const [lessonRef, setLessonRef] = useState<{ unit: Unit; index: number } | null>(null);
  const [tab, setTab] = useState<Tab>('rules');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [subject, lessonRef, tab]);

  // The site's Back button: lesson → its subject → Worksheets home.
  const stepBack = useCallback(() => {
    if (lessonRef) setLessonRef(null);
    else setSubject(null);
  }, [lessonRef]);
  useBackStep(Boolean(lessonRef || subject), stepBack);

  if (!grades.length) {
    return (
      <main className="ws-page">
        <div className="ws-empty">
          <ClipboardList className="h-8 w-8" aria-hidden="true" />
          <h1>Worksheets</h1>
          <p>Interactive worksheets are for Grades 1 to 9.</p>
        </div>
      </main>
    );
  }

  // ── Lesson ────────────────────────────────────────────────────────────────
  if (lessonRef) {
    const { unit, index } = lessonRef;
    const lesson = unit.lessons[index];
    const info = SUBJECTS[unit.subject];
    const prev = index > 0 ? index - 1 : null;
    const next = index < unit.lessons.length - 1 ? index + 1 : null;
    const goLesson = (i: number) => {
      setLessonRef({ unit, index: i });
      setTab('rules');
    };
    return (
      <main className="ws-page" style={{ '--ws-a': info.accent[0], '--ws-b': info.accent[1] } as React.CSSProperties}>
        <nav className="ws-crumbs" aria-label="Breadcrumb">
          <button type="button" onClick={() => { setLessonRef(null); setSubject(null); }}>Worksheets</button>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <button type="button" onClick={() => setLessonRef(null)}>Grade {unit.grade} · {info.name}</button>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{unit.title}</span>
        </nav>

        <header className="ws-lesson-head">
          <p className="ws-eyebrow">Lesson {index + 1} of {unit.lessons.length} · {unit.title}</p>
          <h1>{lesson.title}</h1>
          <div className="ws-tabs" role="tablist" aria-label="Lesson parts">
            <button type="button" role="tab" aria-selected={tab === 'rules'} className={tab === 'rules' ? 'is-on' : ''} onClick={() => setTab('rules')}>
              <Lightbulb className="h-4 w-4" aria-hidden="true" /> 1. Learn the rules
            </button>
            <button type="button" role="tab" aria-selected={tab === 'sheet'} className={tab === 'sheet' ? 'is-on' : ''} onClick={() => setTab('sheet')}>
              <PencilLine className="h-4 w-4" aria-hidden="true" /> 2. Worksheet · {lesson.questions.length} questions
            </button>
          </div>
        </header>

        {tab === 'rules' ? (
          <section className="ws-rules" aria-label="Rules">
            {lesson.rules.map((r, k) => (
              <article key={k} className="ws-rule">
                <h2>{r.title}</h2>
                {r.figure && (
                  <div className="ws-figure ws-figure-inline">
                    <Figure id={r.figure} />
                  </div>
                )}
                <ul>
                  {r.points.map((p, j) => (
                    <li key={j}>{rich(p)}</li>
                  ))}
                </ul>
                {r.examples && (
                  <div className="ws-examples">
                    <p className="ws-examples-label">Examples</p>
                    {r.examples.map((e, j) => (
                      <p key={j}>{rich(e)}</p>
                    ))}
                  </div>
                )}
                {r.tip && (
                  <p className="ws-tip">
                    <span aria-hidden="true">💡</span> {rich(r.tip)}
                  </p>
                )}
              </article>
            ))}
            <div className="ws-cta">
              <button type="button" className="ws-btn" onClick={() => setTab('sheet')}>
                I’m ready: start the worksheet <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        ) : (
          <Sheet key={`${unit.id}-${lesson.id}`} grade={unit.grade} subject={unit.subject} questions={lesson.questions} lessonTitle={lesson.title} mathKeys={unit.subject === 'math'} onScored={(pct) => recordWorksheet(user.username, `${unit.id}/${lesson.id}`, pct)} />
        )}

        <nav className="ws-pager" aria-label="Lessons">
          {prev !== null ? (
            <button type="button" className="ws-btn ws-btn-ghost" onClick={() => goLesson(prev)}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {unit.lessons[prev].title}
            </button>
          ) : (
            <span />
          )}
          {next !== null && (
            <button type="button" className="ws-btn ws-btn-ghost" onClick={() => goLesson(next)}>
              {unit.lessons[next].title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </nav>
      </main>
    );
  }

  // ── Subject: its units and lessons ────────────────────────────────────────
  if (subject) {
    const info = SUBJECTS[subject];
    const units = unitsFor(grade, subject);
    const book = loadWsBook(user.username);
    const earlier = retiredSolvedFor(grade, subject, book);
    return (
      <main className="ws-page" style={{ '--ws-a': info.accent[0], '--ws-b': info.accent[1] } as React.CSSProperties}>
        <nav className="ws-crumbs" aria-label="Breadcrumb">
          <button type="button" onClick={() => setSubject(null)}>Worksheets</button>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Grade {grade} · {info.name}</span>
        </nav>
        <header className="ws-subject-head">
          <span className="ws-subject-emoji" aria-hidden="true">{info.emoji}</span>
          <div>
            <h1>{info.name}</h1>
            <p lang="ar" dir="rtl" className="font-arabic">{info.nameAr}</p>
          </div>
        </header>
        {units.length === 0 ? (
          <ComingSoon />
        ) : (
          units.map((u, n) => (
            <section key={u.id} className="ws-unit">
              <h2>
                {units.length > 1 && <span className="ws-unit-tag">Unit {n + 1}</span>}
                {u.title}
              </h2>
              <p className="ws-unit-sum">{u.summary}</p>
              <ol className="ws-lessons">
                {u.lessons.map((l, i) => {
                  const score = book[`${u.id}/${l.id}`];
                  const done = score !== undefined;
                  return (
                  <li key={l.id}>
                    <button type="button" className={`ws-lesson${done ? ' is-done' : ''}`} onClick={() => { setLessonRef({ unit: u, index: i }); setTab('rules'); }}>
                      <span className="ws-lesson-n">{done ? '✓' : i + 1}</span>
                      <span className="ws-lesson-body">
                        <span className="ws-lesson-title">{l.title}</span>
                        <span className="ws-lesson-meta">
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> {l.rules.length} {l.rules.length === 1 ? 'rule' : 'rules'} · {l.questions.length} questions
                        </span>
                      </span>
                      {done && <span className="ws-done-badge">✓ Done · {score}%</span>}
                      <ArrowRight className="ws-lesson-go h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                  );
                })}
              </ol>
            </section>
          ))
        )}
        {earlier.length > 0 && (
          <section className="ws-unit ws-unit-earlier">
            <h2>My earlier worksheets</h2>
            <p className="ws-unit-sum">Lessons you already solved that are no longer in this year’s curriculum. Your scores are kept.</p>
            <ol className="ws-lessons">
              {earlier.flatMap((u) =>
                u.lessons.map((l, i) => (
                  <li key={`${u.id}/${l.id}`}>
                    <button type="button" className="ws-lesson is-done" onClick={() => { setLessonRef({ unit: u, index: i }); setTab('rules'); }}>
                      <span className="ws-lesson-n">✓</span>
                      <span className="ws-lesson-body">
                        <span className="ws-lesson-title">{l.title}</span>
                        <span className="ws-lesson-meta">{u.title}</span>
                      </span>
                      <ArrowRight className="ws-lesson-go h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                )),
              )}
            </ol>
          </section>
        )}
      </main>
    );
  }

  // ── Home: grade + subjects ────────────────────────────────────────────────
  return (
    <main className="ws-page">
      <header className="ws-home-head">
        <p className="ws-eyebrow">Lebanese curriculum · Grades 1–9</p>
        <h1>Interactive Worksheets</h1>
        <p className="ws-lead">Each lesson starts with the rules and examples, then an interactive worksheet that marks your answers straight away.</p>
      </header>

      {grades.length > 1 && (
        <div className="ws-grades" role="tablist" aria-label="Grade">
          {grades.map((g) => (
            <button key={g} type="button" role="tab" aria-selected={g === grade} className={g === grade ? 'is-on' : ''} onClick={() => setGrade(g)}>
              Grade {g}
            </button>
          ))}
        </div>
      )}

      <div className="ws-subjects">
        {subjectsFor(grade).map((id) => {
          const info = SUBJECTS[id];
          const units = unitsFor(grade, id);
          const lessons = units.reduce((n, u) => n + u.lessons.length, 0);
          return (
            <button
              key={id}
              type="button"
              className={`ws-subject ${lessons ? '' : 'is-soon'}`}
              style={{ '--ws-a': info.accent[0], '--ws-b': info.accent[1] } as React.CSSProperties}
              onClick={() => setSubject(id)}
            >
              <span className="ws-subject-band" aria-hidden="true">
                <span>{info.emoji}</span>
              </span>
              <span className="ws-subject-body">
                <span className="ws-subject-name">{info.name}</span>
                <span lang="ar" dir="rtl" className="ws-subject-ar font-arabic">{info.nameAr}</span>
                <span className="ws-subject-meta">
                  {lessons ? `${units.length} unit${units.length > 1 ? 's' : ''} · ${lessons} lessons` : 'Coming soon'}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </main>
  );
}

function ComingSoon() {
  return (
    <div className="ws-empty">
      <ClipboardList className="h-8 w-8" aria-hidden="true" />
      <p>Worksheets for this subject are being prepared. Check back soon.</p>
    </div>
  );
}
