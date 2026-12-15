import {
  BookMarked,
  BookOpen,
  Clock,
  Crown,
  Flame,
  Globe,
  Heart,
  History,
  Library,
  PlayCircle,
  Star,
  Target,
  Trophy,
  CheckCircle2,
  FlaskConical,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { finishedToday, loadActivity, onActivityChange, setDailyGoal } from '../activity';
import { badges, readingStats, type Badge } from '../achievements';
import { localResults } from '../quizzes';
import { watchedVideos } from '../progress';
import type { UserAccount } from '../types';
import { formatDuration, isPlayable, loadCatalog, peekCatalog, sectionLanguage, thumbnailFor, type LibraryVideo } from '../videoLibrary';
import { VideoCard } from './VideoCard';
import { gradeLabel } from '../grades';
import { EXPERIMENTS, experimentsFor } from '../science/experiments';
import { labStats, loadLabBook, onLabChange } from '../science/labProgress';
import type { Experiment } from '../science/types';
import { SectionButtons } from './SectionButtons';
import { GradeLeaderboard } from './GradeLeaderboard';
import { DailyChallenge } from './DailyChallenge';
import type { AppView } from './TopBar';

interface Props {
  user: UserAccount;
  onOpenVideo: (video: LibraryVideo, from: { x: number; y: number }) => void;
  onBrowse: () => void;
  onOpenLab?: (ex: Experiment, from: { x: number; y: number }) => void;
  /** Opens another section of the site from the dashboard's buttons. */
  onNavigate?: (view: AppView) => void;
}

const ICONS: Record<Badge['icon'], LucideIcon> = {
  book: BookOpen,
  books: BookMarked,
  library: Library,
  star: Star,
  crown: Crown,
  target: Target,
  flame: Flame,
  clock: Clock,
  globe: Globe,
  trophy: Trophy,
  flask: FlaskConical,
};

const fromEl = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

/** The student's own page: continue where they stopped, today's goal, real statistics, badges and their shelves. */
export function StudentDashboardView({ user, onOpenVideo, onBrowse, onOpenLab, onNavigate }: Props) {
  const u = user.username;
  const [catalog, setCatalog] = useState<LibraryVideo[] | null>(() => peekCatalog());
  const [activity, setActivity] = useState(() => loadActivity(u));
  useEffect(() => {
    loadCatalog().then(setCatalog);
  }, []);
  useEffect(() => onActivityChange(() => setActivity(loadActivity(u))), [u]);
  const watched = useMemo(() => watchedVideos(u), [u, activity]);
  const results = useMemo(() => localResults(u), [u, activity]);

  const all = catalog ?? [];
  const byId = useMemo(() => new Map(all.map((v) => [v.id, v])), [all]);
  const isStudent = user.role === 'student' && user.grade !== null;
  const shelf = useMemo(() => (isStudent ? all.filter((v) => v.grade === user.grade && isPlayable(v)) : []), [all, isStudent, user.grade]);
  const [labBook, setLabBook] = useState(() => loadLabBook(u));
  useEffect(() => onLabChange(() => setLabBook(loadLabBook(u))), [u]);
  const labList = isStudent ? experimentsFor(user.grade as number) : EXPERIMENTS;
  const lab = labStats(labBook);
  const labsInput = {
    completed: lab.completed,
    perfect: lab.perfect,
    allChallenges: EXPERIMENTS.filter((e) => (labBook[e.id]?.challenges.length ?? 0) >= e.challenges.length).length,
  };
  const input = { activity, watched, results, catalog: all, grade: isStudent ? user.grade : null, labs: labsInput };
  const stats = readingStats(input);
  const badgeList = badges(input);
  const earned = badgeList.filter((b) => b.earned).length;

  const recent = activity.opened.map((o) => ({ o, v: byId.get(o.id) })).filter((x): x is { o: typeof x.o; v: LibraryVideo } => Boolean(x.v));
  const continueItem = recent.find((x) => !watched.has(x.v.id)) ?? null;
  const nextUp = continueItem ? null : shelf.find((v) => !watched.has(v.id)) ?? null;
  const favourites = activity.favorites.map((id) => byId.get(id)).filter((v): v is LibraryVideo => Boolean(v));
  const finished = Object.entries(activity.finishedOn)
    .sort((a, b) => b[1].localeCompare(a[1]))
    .map(([id]) => byId.get(id))
    .filter((v): v is LibraryVideo => Boolean(v));
  for (const id of watched) if (!finished.some((v) => v.id === id) && byId.get(id)) finished.push(byId.get(id)!);

  const goal = activity.dailyGoal;
  const doneToday = finishedToday(activity);
  const hour = new Date().getHours();
  const hello = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const firstName = user.fullName.trim().split(/\s+/)[0];

  const card = (v: LibraryVideo, i = 0) => (
    <div key={v.id} className="w-[min(72vw,240px)] shrink-0 snap-start">
      <VideoCard
        video={v}
        username={u}
        compact
        order={i}
        watched={watched.has(v.id)}
        result={results[v.id]}
        progress={v.durationSec > 0 ? (activity.opened.find((o) => o.id === v.id)?.pos ?? 0) / v.durationSec : 0}
        onOpen={(from) => onOpenVideo(v, from)}
      />
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
      <header className="rise mb-6">
        <p className="text-sm font-semibold text-[var(--brand)]">{hello},</p>
        <h1 dir="auto" className="fluid-hero-title font-display font-bold tracking-tight text-slate-900 [text-align:left]">
          {firstName}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {isStudent ? `${gradeLabel(user.grade)} · ` : ''}
          {stats.finished === 0 ? 'Your first story is waiting for you.' : `You have finished ${stats.finished} ${stats.finished === 1 ? 'story' : 'stories'}.`}
        </p>
      </header>

      {onNavigate && <SectionButtons user={user} onNavigate={onNavigate} />}

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Continue where you stopped */}
        <section aria-labelledby="continue-h" className="surface-card rise overflow-hidden lg:col-span-2" style={{ animationDelay: '80ms' }}>
          {continueItem || nextUp ? (
            <ContinueCard
              video={(continueItem?.v ?? nextUp)!}
              pos={continueItem?.o.pos ?? 0}
              label={continueItem ? 'Continue watching' : 'Up next in your grade'}
              onOpen={onOpenVideo}
            />
          ) : (
            <div className="flex h-full flex-col items-start justify-center gap-3 p-6 sm:p-8">
              <h2 id="continue-h" className="font-display text-xl font-bold text-slate-900">
                {catalog === null ? 'Loading your stories…' : 'Pick a story to begin'}
              </h2>
              <p className="text-sm text-slate-600">Stories you open will appear here so you can carry on where you stopped.</p>
              <button type="button" onClick={onBrowse} className="btn btn-primary">
                <Library className="h-4 w-4" /> Browse the library
              </button>
            </div>
          )}
        </section>

        {/* Today */}
        <section aria-labelledby="today-h" className="surface-card rise p-5 sm:p-6" style={{ animationDelay: '140ms' }}>
          <h2 id="today-h" className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-500">
            Today
          </h2>
          <div className="mt-3 flex items-center gap-5">
            <GoalRing done={doneToday} goal={goal} />
            <div className="min-w-0">
              <p className="font-display text-lg font-bold text-slate-900">
                {doneToday >= goal ? 'Goal reached!' : `${goal - doneToday} more to go`}
              </p>
              <p className="text-sm text-slate-600">
                {doneToday} of {goal} {goal === 1 ? 'story' : 'stories'} finished today
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600">
                <Flame className="h-4 w-4" />
                {stats.streak} day{stats.streak === 1 ? '' : 's'} in a row
              </p>
            </div>
          </div>
          <div className="mt-5 border-t border-slate-200 pt-4">
            <p className="mb-2 text-xs font-semibold text-slate-500">Daily goal</p>
            <div role="radiogroup" aria-label="Stories per day" className="flex gap-1.5">
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={goal === n}
                  onClick={() => setDailyGoal(u, n)}
                  className={`min-h-[36px] flex-1 rounded-lg text-xs font-semibold transition-colors ${
                    goal === n ? 'bg-[var(--brand)] text-white' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {n} {n === 1 ? 'story' : 'stories'}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      <DailyChallenge user={user} />

      {/* Statistics */}
      <section aria-label="Your statistics" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <Stat icon={CheckCircle2} label="Stories finished" value={stats.finished} tone="emerald" />
        <Stat icon={Clock} label="Time with stories" value={stats.minutes >= 60 ? `${Math.floor(stats.minutes / 60)} h ${stats.minutes % 60} min` : `${stats.minutes} min`} tone="sky" />
        <Stat icon={Star} label="Quizzes passed" value={`${stats.quizzesPassed}${stats.quizzesTaken ? ` / ${stats.quizzesTaken}` : ''}`} tone="amber" />
        <Stat icon={Trophy} label="Average quiz mark" value={stats.averageQuiz === null ? '—' : `${stats.averageQuiz}%`} tone="violet" />
        <Stat icon={Flame} label="Day streak" value={stats.streak} tone="orange" />
      </section>

      {isStudent && <GradeLeaderboard user={user} grade={user.grade as number} />}
      {isStudent && <GradeLeaderboard user={user} grade={user.grade as number} school />}

      {/* Grade progress */}
      {isStudent && shelf.length > 0 && (
        <section aria-labelledby="shelf-h" className="surface-card mt-5 p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="shelf-h" className="font-display text-lg font-bold text-slate-900">
              {gradeLabel(user.grade)} stories
            </h2>
            <button type="button" onClick={onBrowse} className="text-sm font-semibold text-[var(--brand)] hover:underline">
              See all {shelf.length} →
            </button>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {(['ar', 'en'] as const).map((lang) => {
              const list = shelf.filter((v) => sectionLanguage(v) === lang);
              if (!list.length) return null;
              const done = list.filter((v) => watched.has(v.id)).length;
              return (
                <div key={lang}>
                  <div className="mb-1.5 flex items-baseline justify-between text-sm">
                    <span className={`font-semibold text-slate-800 ${lang === 'ar' ? 'font-arabic' : ''}`}>
                      {lang === 'ar' ? 'القصص العربية' : 'English stories'}
                    </span>
                    <span className="tabular-nums text-slate-600">
                      {done} / {list.length}
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full rounded-full bg-emerald-500 transition-[width] duration-700" style={{ width: `${(done / list.length) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Science Lab progress */}
      {labList.length > 0 && (
        <section aria-labelledby="lab-h" className="surface-card mt-5 p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="lab-h" className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <FlaskConical className="h-5 w-5 text-[var(--brand)]" aria-hidden="true" /> Science Lab
            </h2>
            <span className="text-sm text-slate-600">
              {labList.filter((e) => labBook[e.id]?.completed).length} of {labList.length} experiment{labList.length > 1 ? 's' : ''} completed
            </span>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {labList.map((e) => {
              const r = labBook[e.id];
              const ch = r?.challenges.length ?? 0;
              const last = r?.attempts[r.attempts.length - 1];
              return (
                <li key={e.id} className="rounded-xl border border-slate-200 p-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{gradeLabel(e.grade)} · {e.topic}</p>
                      <p className="font-semibold text-slate-900">{e.title}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${r?.completed ? 'bg-emerald-100 text-emerald-800' : r?.lastOpened ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'}`}>
                      {r?.completed ? `Quiz best ${r.bestScore}/${r.total}` : r?.lastOpened ? 'In progress' : 'Not started'}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-slate-600">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                      <div className="h-full rounded-full bg-sky-500 transition-[width] duration-700" style={{ width: `${(ch / e.challenges.length) * 100}%` }} />
                    </div>
                    <span className="tabular-nums">{ch}/{e.challenges.length} challenges</span>
                  </div>
                  {r && r.attempts.length > 0 && (
                    <p className="mt-1.5 text-xs text-slate-500">
                      {r.attempts.length} attempt{r.attempts.length > 1 ? 's' : ''} · last {new Date(last!.at).toLocaleDateString()} · quiz {last!.score}/{last!.total}
                    </p>
                  )}
                  {onOpenLab && (
                    <button type="button" onClick={(ev) => onOpenLab(e, fromEl(ev.currentTarget))} className="mt-2 text-sm font-semibold text-[var(--brand)] hover:underline">
                      {r?.completed ? 'Experiment again →' : r?.lastOpened ? 'Continue →' : 'Start experiment →'}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Achievements */}
      <section aria-labelledby="badges-h" className="mt-8">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 id="badges-h" className="font-display text-lg font-bold text-slate-900">
            Achievements
          </h2>
          <span className="text-sm text-slate-600">
            {earned} of {badgeList.length} earned
          </span>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {badgeList.map((b) => {
            const Icon = ICONS[b.icon];
            return (
              <li
                key={b.id}
                className={`surface-card flex flex-col items-center p-4 text-center ${b.earned ? 'badge-earned' : ''}`}
                title={b.detail}
              >
                <span
                  className={`grid h-12 w-12 place-items-center rounded-full ${
                    b.earned ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-amber-950 shadow-md' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <p className={`mt-2 text-sm font-semibold ${b.earned ? 'text-slate-900' : 'text-slate-500'}`}>{b.title}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{b.detail}</p>
                {!b.earned && b.need > 1 && (
                  <div className="mt-2 w-full">
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                      <div className="h-full rounded-full bg-[var(--brand)]" style={{ width: `${(b.have / b.need) * 100}%` }} />
                    </div>
                    <p className="mt-1 text-[11px] tabular-nums text-slate-500">
                      {b.have} / {b.need}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <Row id="recent" icon={History} title="Recently opened" empty="Stories you open will show here.">
        {recent.slice(0, 12).map(({ v }, i) => card(v, i))}
      </Row>
      <Row id="favs" icon={Heart} title="Favourites" empty="Tap the heart on any story to keep it here.">
        {favourites.map((v, i) => card(v, i))}
      </Row>
      <Row id="done" icon={CheckCircle2} title="Finished" empty="Stories you watch to the end will show here.">
        {finished.map((v, i) => card(v, i))}
      </Row>
    </div>
  );
}

function ContinueCard({
  video,
  pos,
  label,
  onOpen,
}: {
  video: LibraryVideo;
  pos: number;
  label: string;
  onOpen: Props['onOpenVideo'];
}) {
  const thumb = thumbnailFor(video);
  const pct = video.durationSec > 0 ? Math.min(1, pos / video.durationSec) : 0;
  const ar = video.language === 'ar';
  return (
    <div className="grid h-full sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <button
        type="button"
        onClick={(e) => onOpen(video, fromEl(e.currentTarget))}
        className="group relative block aspect-video overflow-hidden bg-slate-800 sm:aspect-auto sm:min-h-[220px]"
        aria-label={`${label}: ${video.title}`}
      >
        {thumb && <img src={thumb} alt="" className="story-card-img absolute inset-0 h-full w-full object-cover" />}
        <span className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
        <PlayCircle className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-lg transition-transform duration-300 group-hover:scale-110" />
        {pct > 0 && (
          <span className="absolute inset-x-0 bottom-0 h-1.5 bg-white/30">
            <span className="block h-full bg-[var(--brand)]" style={{ width: `${pct * 100}%` }} />
          </span>
        )}
      </button>
      <div className="flex flex-col justify-center gap-2 p-5 sm:p-7">
        <h2 id="continue-h" className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--brand)]">
          {label}
        </h2>
        <p dir={ar ? 'rtl' : 'ltr'} className={`text-xl font-bold leading-snug text-slate-900 sm:text-2xl ${ar ? 'font-arabic text-right' : 'font-display'}`}>
          {video.title}
        </p>
        <p className="text-sm text-slate-600">
          {gradeLabel(video.grade)}
          {video.durationSec > 0 && ` · ${formatDuration(video.durationSec)}`}
          {pct > 0 && ` · ${Math.round(pct * 100)}% watched`}
        </p>
        <button type="button" onClick={(e) => onOpen(video, fromEl(e.currentTarget))} className="btn btn-primary mt-2 self-start">
          <PlayCircle className="h-4 w-4" /> {pct > 0 ? 'Continue' : 'Start watching'}
        </button>
      </div>
    </div>
  );
}

function GoalRing({ done, goal }: { done: number; goal: number }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const p = Math.min(1, done / goal);
  return (
    <div className="relative h-24 w-24 shrink-0">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="40" cy="40" r={r} fill="none" strokeWidth="8" className="stroke-slate-200" />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          className={p >= 1 ? 'stroke-emerald-500' : 'stroke-[var(--brand)]'}
          strokeDasharray={c}
          strokeDashoffset={c * (1 - p)}
          style={{ transition: 'stroke-dashoffset 0.9s cubic-bezier(0.22,1,0.36,1)' }}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center font-display text-xl font-bold text-slate-900">
        {done}/{goal}
      </span>
    </div>
  );
}

const TONES = {
  emerald: 'bg-emerald-50 text-emerald-700',
  sky: 'bg-sky-50 text-sky-700',
  amber: 'bg-amber-50 text-amber-700',
  violet: 'bg-violet-50 text-violet-700',
  orange: 'bg-orange-50 text-orange-700',
};

function Stat({ icon: Icon, label, value, tone }: { icon: LucideIcon; label: string; value: string | number; tone: keyof typeof TONES }) {
  return (
    <div className="surface-card p-4">
      <span className={`grid h-9 w-9 place-items-center rounded-xl ${TONES[tone]}`}>
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <p className="mt-3 font-display text-2xl font-bold tabular-nums text-slate-900">{value}</p>
      <p className="text-xs font-medium text-slate-500">{label}</p>
    </div>
  );
}

function Row({ id, icon: Icon, title, empty, children }: { id: string; icon: LucideIcon; title: string; empty: string; children: React.ReactNode[] }) {
  return (
    <section aria-labelledby={`${id}-h`} className="mt-8">
      <h2 id={`${id}-h`} className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-slate-900">
        <Icon className="h-5 w-5 text-[var(--brand)]" /> {title}
        {children.length > 0 && <span className="text-sm font-medium text-slate-500">· {children.length}</span>}
      </h2>
      {children.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">{empty}</p>
      ) : (
        <div className="scroll-row -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">{children}</div>
      )}
    </section>
  );
}
