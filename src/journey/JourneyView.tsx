// The season journey: one page, a winding path of 30 levels, nothing else to open.
// A student plays one level a day: lesson (illustration + rules, or the story), then a one-try quiz (pass 50%).
// The next level opens after a level is finished, passed or failed. The quiz has no timer. Leaving the page reloads it
// when the student comes back; a quiz left unfinished opens again from the start with the questions shuffled.
// The third time a student leaves during a level's quiz, the level is failed with 0%.
// Staff see every level of any grade to check the content; nothing they do is saved.
import { ArrowLeft, Lock, LogOut } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { loadReading, type ReadingStory } from '../reading';
import type { UserAccount } from '../types';
import { Figure } from '../worksheets/figures';
import { FantasyWorld, celebrate } from './FantasyWorld';
import { LevelIsle, WorldMap, finishStyle, nodeStyle } from './WorldMap';
import { PastWinners } from '../components/Winners';
import { KgJourney } from './KgJourney';
import type { Level as KgLevel } from '../kgs/progress';
import { Sheet, rich } from '../worksheets/Sheet';
import type { Question } from '../worksheets/types';
import { beirutToday } from '../winners';
import { BONUS_MAX, LEAVE_LIMIT, addLeave, bonusPoints, journeyBoard, leaveCount, localBonus, markStarted, myResults, myRetakes, saveBonus, saveResult, startedLevel, type BonusResult, type JourneyRow, type LevelResult, type Retake } from './api';
import { LEVELS, PASS, buildLevels, levelInfo, type Level } from './levels';
import { pushState, renewPush, turnOnPush, type PushState } from './push';
import { ContestPopup, contestCount } from './ContestPopup';
import '../worksheets/worksheets.css';
import './journey.css';
import { loadConfig } from '../quizzes';

// The old library opens for students named (by a one-way code) in site-config.json "libraryUsers".
function LibraryLink({ user }: { user: UserAccount }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let on = true;
    (async () => {
      const c = (await loadConfig()) as { libraryUsers?: unknown };
      const list = Array.isArray(c.libraryUsers) ? c.libraryUsers.map(String) : [];
      if (!list.length) return;
      const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`lic-library:${user.username.toLowerCase()}`));
      const id = [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
      if (on && list.includes(id)) setOk(true);
    })().catch(() => {});
    return () => {
      on = false;
    };
  }, [user]);
  if (!ok) return null;
  return (
    <a className="jr-contest-chip jr-lib-chip" href="./library.html">
      📚 Library · المكتبة
    </a>
  );
}

// Set just before the map reloads the page on coming back, so that the reload itself isn't counted as leaving the quiz.
let reloading = false;

const isStaff = (u: UserAccount) => u.role === 'teacher' || u.role === 'admin';
function shuffled<T>(list: T[]): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const imgSrc = (grade: number, n: number) => `${import.meta.env.BASE_URL}journey/g${grade}/l${n}.jpg`;

function Illustration({ grade, level }: { grade: number; level: Level }) {
  const info = levelInfo(level);
  const [ok, setOk] = useState(true);
  return (
    <div className="jr-illus" style={{ '--a': info.accent[0], '--b': info.accent[1] } as React.CSSProperties}>
      {ok ? (
        <img src={imgSrc(grade, level.n)} alt="" onError={() => setOk(false)} />
      ) : (
        <div className="jr-illus-fallback" aria-hidden="true">
          <span>{info.emoji}</span>
        </div>
      )}
    </div>
  );
}

/** A story's quiz as worksheet questions, so it gets the same timer and one-try rules. */
const storyQuestions = (s: ReadingStory): Question[] => s.quiz.map((q) => ({ type: 'mcq', prompt: q.q, options: q.options, answer: q.answer }));

function LevelPage({ user, grade, level, preview, done, resume, onFinish, onBack }: { user: UserAccount; grade: number; level: Level; preview: boolean; done?: LevelResult; resume?: boolean; onFinish: (score: number) => void; onBack: () => void }) {
  const info = levelInfo(level);
  const [step, setStep] = useState<'learn' | 'quiz'>(done || resume ? 'quiz' : 'learn');
  const [finishedHere, setFinishedHere] = useState(false); // keep the corrections on screen after finishing
  const inQuiz = useRef(false);
  // A new order every time the quiz opens (each return to the page reloads it, so a restart is shuffled again).
  const questions = useMemo(() => shuffled(level.kind === 'story' ? storyQuestions(level.story) : level.lesson.questions), [level]);
  const [leaves, setLeaves] = useState(() => (preview ? 0 : leaveCount(user, level.n)));

  // Leaving the page during the quiz: counted; the third time fails the level (0%) straight away.
  useEffect(() => {
    if (preview) return;
    let away = false;
    const onHide = () => {
      if (reloading || document.visibilityState !== 'hidden' || !inQuiz.current || away) return;
      away = true;
      const n = addLeave(user, level.n);
      setLeaves(n);
      if (n >= LEAVE_LIMIT) {
        inQuiz.current = false;
        markStarted(user, null);
        onFinish(0);
      }
    };
    const onShow = () => {
      if (document.visibilityState === 'visible') away = false;
    };
    document.addEventListener('visibilitychange', onHide);
    document.addEventListener('visibilitychange', onShow);
    window.addEventListener('pagehide', onHide);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      document.removeEventListener('visibilitychange', onShow);
      window.removeEventListener('pagehide', onHide);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const subject = level.kind === 'story' ? 'english' : level.subject;

  return (
    <main className="jr-level" style={{ '--a': info.accent[0], '--b': info.accent[1] } as React.CSSProperties}>
      <button type="button" className="jr-back" onClick={onBack} disabled={step === 'quiz' && inQuiz.current}>
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Map · الخريطة
      </button>
      <header className="jr-level-head">
        <span className="jr-level-n">Level {level.n}</span>
        <span className="jr-level-subject">
          {info.emoji} {info.label} · <span lang="ar">{info.labelAr}</span>
        </span>
        <h1 dir="auto">{info.title}</h1>
        {preview && <p className="jr-preview-note">Staff preview: nothing is saved.</p>}
      </header>

      {step === 'learn' ? (
        <>
          <Illustration grade={grade} level={level} />
          {level.kind === 'story' ? (
            <article className="jr-story" dir={level.story.lang === 'ar' ? 'rtl' : 'ltr'} lang={level.story.lang}>
              {level.story.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </article>
          ) : (
            <section className="ws-rules jr-rules" aria-label="Lesson">
              {level.lesson.rules.map((r, k) => (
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
            </section>
          )}
          <div className="jr-cta">
            <button type="button" className="jr-btn" onClick={() => setStep('quiz')}>
              🎁 Take the quiz · ابدأ الاختبار
            </button>
          </div>
        </>
      ) : done && !finishedHere ? (
        <div className={`jr-result ${done.score >= PASS ? 'is-pass' : 'is-fail'}`}>
          <p className="jr-result-big">{done.score >= PASS ? '⭐ Passed · ناجح' : '✗ Not passed · لم ينجح'}</p>
          <p>{Math.round(done.score)}%</p>
          {done.score === 0 && leaves >= LEAVE_LIMIT && (
            <p className="jr-result-sub">
              You left the quiz {LEAVE_LIMIT} times, so this level is failed with 0%. · غادرت الاختبار {LEAVE_LIMIT} مرات، لذلك رسبت في هذا المستوى بنتيجة 0%.
            </p>
          )}
          <p className="jr-result-sub">This level is finished and can't be taken again. · انتهى هذا المستوى ولا يمكن إعادته.</p>
        </div>
      ) : (
        <div className="ws-page jr-quiz">
          {leaves > 0 && leaves < LEAVE_LIMIT && (
            <p className="jr-leaves" role="alert">
              ⚠️ You left the quiz {leaves} {leaves === 1 ? 'time' : 'times'}, so it starts again. The {LEAVE_LIMIT}rd time, the level is failed with 0%.
              <br />
              <span lang="ar" dir="rtl">⚠️ غادرت الاختبار {leaves === 1 ? 'مرة واحدة' : 'مرتين'}، لذلك يبدأ من جديد. في المرة الثالثة ترسب في المستوى بنتيجة 0%.</span>
            </p>
          )}
          <Sheet
            key={level.key}
            questions={questions}
            lessonTitle={info.title}
            grade={grade}
            subject={subject}
            mathKeys={subject === 'math'}
            once
            onStart={() => {
              inQuiz.current = true;
              if (!preview) markStarted(user, level.n);
            }}
            onScored={(pct) => {
              inQuiz.current = false;
              setFinishedHere(true);
              if (!preview) markStarted(user, null);
              onFinish(pct);
            }}
          />
        </div>
      )}
    </main>
  );
}

function Board({ user, rows }: { user: UserAccount; rows: JourneyRow[] | null }) {
  if (rows === null) return null;
  // Test accounts (zztest…) appear only to themselves, never on the children's board.
  const tester = user.username.toLowerCase().startsWith('zztest');
  const sorted = rows.filter((r) => tester || !r.username.startsWith('zztest')).sort((a, b) => b.percent - a.percent);
  return (
    <section className="jr-board" aria-label="Leaderboard">
      <h2>🏆 Leaderboard · لوحة المتصدّرين</h2>
      {sorted.length === 0 ? (
        <p className="jr-board-empty">No results yet. Be the first! · لا نتائج بعد، كن الأول!</p>
      ) : (
        <ol>
          {sorted.map((r, i) => (
            <li key={r.username} className={r.username === user.username.toLowerCase() ? 'is-me' : ''}>
              <span className="jr-rank">{i + 1}</span>
              <span className="jr-who" dir="auto">{r.name}</span>
              <span className="jr-pct">{r.percent.toFixed(r.percent > 0 && r.percent < 10 ? 1 : 0)}%</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

export function JourneyView({ user, onLogout }: { user: UserAccount; onLogout: () => void }) {
  const staff = isStaff(user);
  const [grade, setGrade] = useState<number>(user.grade ?? 1);
  const [stories, setStories] = useState<ReadingStory[] | null>(null);
  const [results, setResults] = useState<LevelResult[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [resume, setResume] = useState<number | null>(null);
  const [retakes, setRetakes] = useState<Retake[]>([]);
  const [board, setBoard] = useState<JourneyRow[] | null>(null);
  const [bonus, setBonus] = useState<BonusResult[]>(() => (isStaff(user) ? [] : localBonus(user).filter((b) => b.ok || b.answered)));
  const [portalOpen, setPortalOpen] = useState(false);
  // The portal hint: once a day, after the season poster has been closed.
  const hintKey = `lic-portal-hint:${user.username.toLowerCase()}`;
  const seen = (k: string) => {
    try {
      return localStorage.getItem(k) === beirutToday();
    } catch {
      return true;
    }
  };
  const [posterDone, setPosterDone] = useState(() => seen(`lic-season-popup:${user.username.toLowerCase()}`));
  // On 22 Dec 2026 (Beirut) the hint comes back every time the site is opened; other days, once a day.
  const everyVisit = beirutToday() === '2026-12-22';
  const [hintDone, setHintDone] = useState(() => {
    if (!everyVisit) return seen(hintKey);
    try {
      return sessionStorage.getItem(hintKey) === '1';
    } catch {
      return false;
    }
  });
  useEffect(() => {
    const on = () => setPosterDone(true);
    window.addEventListener('lic-season-popup-closed', on);
    return () => window.removeEventListener('lic-season-popup-closed', on);
  }, []);
  // The phone competition: once a day after the season poster (before the portal hint), and any time from its button.
  const contestKey = `lic-contest-popup:${user.username.toLowerCase()}`;
  const [contestDone, setContestDone] = useState(() => seen(contestKey));
  const [contestOpen, setContestOpen] = useState(false);
  const [contestFull, setContestFull] = useState(false);
  useEffect(() => {
    contestCount().then((c) => setContestFull(c.joined >= c.goal)).catch(() => {});
  }, []);
  const closeContest = () => {
    setContestOpen(false);
    setContestDone(true);
    try {
      localStorage.setItem(contestKey, beirutToday());
    } catch {
      /* private mode */
    }
  };
  // Stops popping up by itself once the goal is reached.
  const autoContest = posterDone && !contestDone && !contestFull;
  const showContest = contestOpen || autoContest;
  const closeHint = () => {
    setHintDone(true);
    try {
      sessionStorage.setItem(hintKey, '1');
      localStorage.setItem(hintKey, beirutToday());
    } catch {
      /* private mode */
    }
  };
  const today = beirutToday();

  useEffect(() => {
    setStories(null);
    if (grade >= 1) loadReading(grade).then(setStories);
  }, [grade]);
  const levels = useMemo(() => (stories ? buildLevels(grade, stories) : []), [grade, stories]);

  useEffect(() => {
    if (staff || levels.length === 0) return;
    myResults(user).then((r) => {
      // A quiz that was started on this device and not finished (the student left the page): nothing was saved,
      // so that level's quiz opens again from the start.
      const s = startedLevel(user);
      if (s !== null) {
        if (r.some((x) => x.level === s) || !levels.some((l) => l.n === s)) markStarted(user, null);
        else {
          setResume(s);
          setOpen(s);
        }
      }
      setResults(r);
      if (!staff) myRetakes(user).then((list) => setRetakes(list.filter((x) => !r.some((y) => y.level === x.level)))).catch(() => {});
      setBonus(localBonus(user).filter((b) => b.ok || b.answered));
    });
    journeyBoard(user).then(setBoard).catch(() => setBoard([]));
  }, [user, staff, levels]);

  // Coming back to the page after switching apps reloads it (no stale screens, no second tries).
  useEffect(() => {
    let wasHidden = false;
    const vis = () => {
      if (document.visibilityState === 'hidden') wasHidden = true;
      else if (wasHidden) {
        reloading = true;
        window.location.reload();
      }
    };
    document.addEventListener('visibilitychange', vis);
    return () => document.removeEventListener('visibilitychange', vis);
  }, []);

  const byLevel = new Map(results.map((r) => [r.level, r]));
  const retakeOf = (n: number) => retakes.find((x) => x.level === n);
  const next = levels.find((l) => !byLevel.has(l.n) && !retakeOf(l.n));
  // A new try dated today takes today's place, so the next level waits for tomorrow.
  const playedToday = results.some((r) => r.day === today) || retakes.some((x) => x.day === today);
  const passed = results.filter((r) => r.score >= PASS).length;
  const extra = bonusPoints(bonus);
  const total = results.reduce((s, r) => s + r.score, 0) / LEVELS + extra;
  // Today's secret portal: a rock picked from the student's name and the day, so it moves every day.
  const portalUsed = !staff && bonus.some((b) => b.day === today);
  const portalSeed = useMemo(() => {
    let h = 2166136261;
    for (const ch of `${user.username.toLowerCase()}|${today}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return Math.abs(h);
  }, [user.username, today]);
  // The bonus question comes from a lesson the student has already reached (level 1 before any is finished).
  const bonusQuestion = useMemo(() => {
    const choice = (l: Level) => (l.kind === 'lesson' ? l.lesson.questions.filter((q) => q.type === 'mcq' || q.type === 'tf') : []);
    const reached = levels.filter((l) => choice(l).length > 0 && (staff || byLevel.has(l.n)));
    const pool = reached.length ? reached : levels.filter((l) => choice(l).length > 0).slice(0, 1);
    if (pool.length === 0) return null;
    const lv = pool[portalSeed % pool.length];
    const list = choice(lv);
    return { level: lv, q: list[Math.floor(portalSeed / 7) % list.length] };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [levels, results.length, portalSeed, staff]);
  const streak = dayStreak(results.map((r) => r.day), today);

  // Students land on today's level: the map scrolls to it on load and when they come back from a level.
  const first = useRef(true);
  useEffect(() => {
    if (staff || open !== null || levels.length === 0) return;
    const t = window.setTimeout(() => {
      const el = document.querySelector('.jr-node.is-open, .jr-node.is-wait');
      el?.scrollIntoView({ block: 'center', inline: 'center', behavior: first.current ? 'auto' : 'smooth' });
      first.current = false;
    }, 120);
    return () => window.clearTimeout(t);
  }, [staff, open, levels.length, results.length]);

  const finish = (lv: Level, score: number) => {
    if (staff) return;
    const again = retakeOf(lv.n);
    const res = saveResult(user, lv.n, lv.key, score, again);
    if (again) setRetakes((prev) => prev.filter((x) => x !== again));
    if (score >= PASS) window.setTimeout(celebrate, 350);
    setResults((prev) => [...prev.filter((r) => r.level !== lv.n), res]);
    window.setTimeout(() => journeyBoard(user).then(setBoard).catch(() => {}), 4000);
  };

  // Staff pick any grade, KG1–KG3 included, to preview it.
  const staffControls = staff ? (
    <>
      <select className="jr-grade" value={grade} onChange={(e) => { setOpen(null); setGrade(Number(e.target.value)); }} aria-label="Grade">
        {[-3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((g) => (
          <option key={g} value={g}>{g < 1 ? `KG${g + 4}` : `Grade ${g}`}</option>
        ))}
      </select>
    </>
  ) : null;

  // KG1–KG3: one interactive game a day.
  if (grade < 1) {
    const kg = Math.min(3, Math.max(1, grade + 4)) as KgLevel;
    return <KgJourney key={kg} user={user} level={kg} preview={staff} onLogout={onLogout} extra={staffControls} />;
  }

  const openLevel = levels.find((l) => l.n === open);
  if (openLevel) {
    return (
      <div className="jr-root">
        <FantasyWorld />
        <LevelPage user={user} grade={grade} level={openLevel} preview={staff} done={byLevel.get(openLevel.n)} resume={resume === openLevel.n} onFinish={(s) => finish(openLevel, s)} onBack={() => setOpen(null)} />
      </div>
    );
  }

  let status: string;
  if (staff) status = 'Staff preview: every level is open. Nothing is saved.';
  else if (!next) status = '🎉 You finished the whole journey! · أنهيت الرحلة كلّها!';
  else if (playedToday) status = `⏳ Come back tomorrow for level ${next.n}. · عُد غدًا للمستوى ${next.n}.`;
  else status = `🎄 Today: level ${next.n} is open! · اليوم: المستوى ${next.n} مفتوح!`;
  if (!staff && retakes.length) status = `🔁 New try: level ${retakes.map((x) => x.level).join(', ')} is open again. · محاولة جديدة: المستوى ${retakes.map((x) => x.level).join('، ')} مفتوح من جديد. ${status}`;

  return (
    <div className="jr-root">
      <FantasyWorld />
      <PastWinners user={user} />
      <header className="jr-top">
        <div>
          <p className="jr-kicker">🎄 Christmas Season · موسم الميلاد</p>
          <p className="jr-name" dir="auto">{user.fullName}</p>
        </div>
        {staff ? (
          staffControls
        ) : (
          <div className="jr-stats">
            {streak >= 2 && <span title="Days in a row · أيام متتالية">🔥 {streak}</span>}
            <span>⭐ {passed}/{LEVELS}</span>
            <span>{total.toFixed(total > 0 && total < 10 ? 1 : 0)}%</span>
          </div>
        )}
        <button type="button" className="jr-out" onClick={onLogout} aria-label="Sign out · تسجيل الخروج">
          <LogOut className="h-4 w-4" aria-hidden="true" />
        </button>
      </header>

      <p className="jr-status" role="status">{status}</p>
      {!staff && <PushButton user={user} />}
      {!staff && <LibraryLink user={user} />}
      <button type="button" className="jr-contest-chip" onClick={() => setContestOpen(true)}>
        🎁 Win a new phone! · اربح هاتفاً جديداً!
      </button>

      {!stories && <p className="jr-loading">Loading… · جارٍ التحميل…</p>}
      <WorldMap
        count={levels.length || LEVELS}
        done={staff ? 0 : results.length}
        label={`journey-${grade}`}
        demo={staff}
        portal={bonusQuestion && !portalUsed && !portalOpen ? { seed: portalSeed, onOpen: () => setPortalOpen(true), far: grade >= 6 } : null}
      >
        {levels.map((l, i) => {
          const info = levelInfo(l);
          const r = byLevel.get(l.n);
          const isNext = next?.n === l.n;
          const again = !r && !!retakeOf(l.n);
          const canOpen = staff || !!r || again || (isNext && !playedToday);
          const state = r ? (r.score >= PASS ? 'pass' : 'fail') : again ? 'open' : isNext ? (playedToday ? 'wait' : 'open') : 'locked';
          return (
            <li key={l.key} className={`jr-node is-${staff ? 'open' : state}`} style={nodeStyle(i, { '--a': info.accent[0], '--b': info.accent[1] })}>
              <button type="button" disabled={!canOpen} onClick={() => setOpen(l.n)} aria-label={`Level ${l.n}: ${info.label}, ${info.title}`}>
                <LevelIsle i={i} badge={state === 'pass' ? '⭐' : state === 'fail' ? '✗' : state === 'locked' && !staff ? <Lock className="h-4 w-4" aria-hidden="true" /> : null} />
                <span className="jr-tag">
                  {!staff && isNext && <span className="jr-here">📍 You are here · أنت هنا</span>}
                  {!staff && again && <span className="jr-here">🔁 New try · محاولة جديدة</span>}
                  <small className="jr-lvl">Level {l.n} · المستوى {l.n}</small>
                  <b>{info.emoji} {info.label}</b>
                  <small dir="auto">{info.title}</small>
                  {r && <small className="jr-score">{Math.round(r.score)}%</small>}
                </span>
              </button>
            </li>
          );
        })}
        {stories && <li className="jr-finish" aria-hidden="true" style={finishStyle(levels.length)}>🎄</li>}
      </WorldMap>

      {!staff && <Board user={user} rows={board} />}
      {showContest && <ContestPopup user={user} onClose={closeContest} />}
      {posterDone && !autoContest && !contestOpen && !hintDone && !portalOpen && bonusQuestion && !portalUsed && stories && (
        <div className="jr-pop" role="dialog" aria-modal="true" aria-label="A secret · سرّ" onClick={closeHint}>
          <div className="jr-bonus-card jr-hint" onClick={(e) => e.stopPropagation()}>
            <p className="jr-hint-orb" aria-hidden="true">🔮</p>
            <p className="jr-bonus-title">Psst… a secret! · سرّ صغير!</p>
            <p className="jr-hint-text">
              A <b>magic portal</b> is hiding on one of the <b>snowy rocks</b> on your map today. {grade >= 6 ? <>It's <b>far from your level</b>: explore the whole map</> : <>It's close to your level: drag the map around</>} and look for the rock with a <b>green glow</b> ✨, then tap it. Answer its question right to win <b>+1% bonus</b>! It moves to a new rock every day.
            </p>
            <p className="jr-hint-text" lang="ar" dir="rtl">
              <b>بوابة سحرية</b> تختبئ اليوم على إحدى <b>الصخور الثلجية</b> في خريطتك. {grade >= 6 ? <>إنها <b>بعيدة عن مستواك</b>: استكشف الخريطة كلها</> : <>إنها قريبة من مستواك: اسحب الخريطة حولك</>} وابحث عن الصخرة ذات <b>التوهّج الأخضر</b> ✨ ثم اضغط عليها. أجب عن سؤالها إجابة صحيحة لتربح <b>+1% إضافية</b>! تنتقل إلى صخرة جديدة كل يوم.
            </p>
            <button type="button" className="jr-pop-go" onClick={closeHint} autoFocus>
              🔍 I'll find it! · سأجدها!
            </button>
          </div>
        </div>
      )}
      {portalOpen && bonusQuestion && (
        <BonusPortal
          grade={grade}
          level={bonusQuestion.level}
          question={bonusQuestion.q}
          full={extra >= BONUS_MAX}
          onAnswered={(ok) => {
            if (staff) return;
            setBonus(saveBonus(user, ok, true));
            if (ok) window.setTimeout(celebrate, 300);
            window.setTimeout(() => journeyBoard(user).then(setBoard).catch(() => {}), 4000);
          }}
          onClose={() => setPortalOpen(false)}
        />
      )}
    </div>
  );
}

/** The secret portal's bonus question: one try; a right answer adds 1% to the season score. */
function BonusPortal({ grade, level, question, full, onAnswered, onClose }: { grade: number; level: Level; question: Question; full: boolean; onAnswered: (ok: boolean) => void; onClose: () => void }) {
  const [result, setResult] = useState<boolean | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const info = levelInfo(level);
  const options = question.type === 'mcq' ? question.options : ['True · صح', 'False · خطأ'];
  const right = question.type === 'mcq' ? question.answer : question.type === 'tf' ? (question.answer ? 0 : 1) : -1;
  void grade;
  return (
    <div className="jr-pop jr-bonus" role="dialog" aria-modal="true" aria-label="Secret portal · بوابة سرية">
      <div className="jr-bonus-card">
        <p className="jr-bonus-title">✨ You found a secret portal! · وجدت بوابة سرية!</p>
        <p className="jr-bonus-sub">
          One bonus question, one try (you can close it and come back until you pick an answer). Right answer: <b>+1%</b> on your score{full ? ' (you already have the most bonus points)' : ''}. · سؤال إضافي واحد، محاولة واحدة. الإجابة الصحيحة: <b>+1%</b>
        </p>
        <p className="jr-bonus-from">{info.emoji} {info.title}</p>
        {question.figure && (
          <div className="ws-figure ws-figure-inline">
            <Figure id={question.figure} />
          </div>
        )}
        <p className="jr-bonus-q" dir="auto">{rich(question.prompt)}</p>
        <div className="jr-bonus-options">
          {options.map((o, k) => (
            <button
              key={k}
              type="button"
              dir="auto"
              disabled={picked !== null}
              className={picked === null ? '' : k === right ? 'is-right' : k === picked ? 'is-wrong' : ''}
              onClick={() => {
                setPicked(k);
                const ok = k === right;
                setResult(ok);
                onAnswered(ok);
              }}
            >
              {rich(o)}
            </button>
          ))}
        </div>
        {result === null ? null : (
          <p className={`jr-bonus-result ${result ? 'is-ok' : ''}`}>
            {result ? '🎉 Correct! +1% · صحيح! +1%' : '❄️ Not this time. A new portal hides somewhere tomorrow! · ليس هذه المرة. بوابة جديدة تختبئ غدًا!'}
          </p>
        )}
        <button type="button" className="jr-pop-go" onClick={onClose}>
          {result === null ? 'Close · إغلاق' : 'Back to the map · العودة إلى الخريطة'}
        </button>
      </div>
    </div>
  );
}

/** Days in a row with a level played, counting back from today (or yesterday, if today is not played yet). */
function dayStreak(days: string[], today: string): number {
  const set = new Set(days);
  const d = new Date(`${today}T12:00:00Z`);
  if (!set.has(today)) d.setUTCDate(d.getUTCDate() - 1);
  let n = 0;
  while (set.has(d.toISOString().slice(0, 10))) {
    n++;
    d.setUTCDate(d.getUTCDate() - 1);
  }
  return n;
}

/** "Remind me every morning": real phone notifications, when the site is set up for them. */
function PushButton({ user }: { user: UserAccount }) {
  const [state, setState] = useState<PushState | 'busy' | 'error'>('off');
  useEffect(() => {
    pushState(user)
      .then((s) => {
        setState(s);
        if (s === 'on') void renewPush(user).catch(() => {});
      })
      .catch(() => setState('off'));
  }, [user]);
  if (state === 'off' || state === 'unsupported' || state === 'on') return null;
  if (state === 'ios-home') {
    return (
      <p className="jr-push-note">
        🔔 iPhone: tap <b>Share</b> → <b>Add to Home Screen</b>, open Phoenix from there, then turn on morning reminders.
        <br />
        <span lang="ar" dir="rtl">🔔 آيفون: اضغط <b>مشاركة</b> ← <b>إضافة إلى الشاشة الرئيسية</b>، افتح فينيكس من هناك، ثم فعّل تذكير الصباح.</span>
      </p>
    );
  }
  if (state === 'denied') {
    return <p className="jr-push-note">🔕 Notifications are blocked for this site. Allow them in the browser settings to get morning reminders. · الإشعارات محظورة لهذا الموقع.</p>;
  }
  return (
    <div className="jr-push">
      <button
        type="button"
        className="jr-push-btn"
        disabled={state === 'busy'}
        onClick={() => {
          setState('busy');
          turnOnPush(user).then(setState).catch(() => setState('error'));
        }}
      >
        🔔 {state === 'busy' ? 'Turning on… · جارٍ التفعيل…' : 'Remind me every morning · ذكّرني كل صباح'}
      </button>
      {state === 'error' && <p className="jr-push-note">Something went wrong. Please try again. · حدث خطأ، حاول مرة أخرى.</p>}
    </div>
  );
}
