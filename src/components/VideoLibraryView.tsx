import { SCHOOL_GRADES, gradeLabel } from '../grades';
import { kgCategoriesFor } from '../kgCategories';
import { ArrowUpDown, FlaskConical, Heart, Search } from 'lucide-react';
import { loadActivity, onActivityChange } from '../activity';
import { localResults } from '../quizzes';
import { watchedVideos } from '../progress';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { pageOffset } from '../cinema';
import { VideoCard } from './VideoCard';
import type { UserAccount, UserRole } from '../types';
import { experimentsFor } from '../science/experiments';
import { LabEntry } from '../science/LabEntry';
import { ReadingShelf } from './ReadingShelf';
import { loadLabBook, onLabChange, type LabBook } from '../science/labProgress';
import type { Experiment } from '../science/types';
import {
  SECTION_LANGUAGES,
  formatDuration,
  loadCatalog,
  peekCatalog,
  sectionLanguage,
  thumbnailFor,
  isPlayable,
  LANGUAGE_LABEL,
  type LibraryVideo,
} from '../videoLibrary';

interface VideoLibraryViewProps {
  userRole: UserRole | null;
  studentGrade: number | null;
  /** `from` is the card's centre on screen, where the story zooms out of. */
  onOpenVideo: (video: LibraryVideo, from: { x: number; y: number }) => void;
  /** Coming back from a story: put its card where it was on screen and light it up. */
  returnTo?: { id: string; y: number } | null;
  /** Whose progress (watched videos, quiz results) to show. */
  username?: string | null;
  /** Opens a Science Lab experiment (zooming out of its card). */
  onOpenLab?: (ex: Experiment, from: { x: number; y: number }) => void;
  /** Opens the KGS Interactive World (shown on kindergarten shelves). */
  onOpenKgs?: () => void;
  /** A teacher's own grades: the library shows only these (null = every grade). */
  allowedGrades?: number[] | null;
  /** Opens a grade's Story Retelling page (students: their own grade; staff: grades they can see). */
  onOpenRetell?: (grade: number) => void;
  /** The signed-in person (Reading Stories send quiz marks as them). */
  user?: UserAccount | null;
}

type LengthFilter = 'any' | 'short' | 'medium' | 'long';
const LENGTHS: Array<{ id: LengthFilter; label: string; test: (sec: number) => boolean }> = [
  { id: 'any', label: 'Any length', test: () => true },
  { id: 'short', label: 'Short · up to 5 min', test: (s) => s > 0 && s <= 300 },
  { id: 'medium', label: 'Medium · 5–15 min', test: (s) => s > 300 && s <= 900 },
  { id: 'long', label: 'Long · over 15 min', test: (s) => s > 900 },
];

type SortId = 'shelf' | 'az' | 'short' | 'long';
const SORTS: Array<{ id: SortId; label: string; compare: ((a: LibraryVideo, b: LibraryVideo) => number) | null }> = [
  { id: 'shelf', label: 'Shelf order', compare: null },
  { id: 'az', label: 'Title A–Z', compare: (a, b) => a.title.localeCompare(b.title, a.language === 'ar' ? 'ar' : 'en') },
  { id: 'short', label: 'Shortest first', compare: (a, b) => a.durationSec - b.durationSec },
  { id: 'long', label: 'Longest first', compare: (a, b) => b.durationSec - a.durationSec },
];

/** Grade shelves of animated story videos. Students see only their own grade. */
export function VideoLibraryView({ userRole, studentGrade, onOpenVideo, returnTo = null, username = null, onOpenLab, onOpenKgs, allowedGrades = null, onOpenRetell, user = null }: VideoLibraryViewProps) {
  const [videos, setVideos] = useState<LibraryVideo[] | null>(() => peekCatalog());
  const rootRef = useRef<HTMLDivElement | null>(null);
  // A student given several levels browses them like a teacher does (grade tabs); otherwise they see only their own grade.
  const isStudent = userRole === 'student' && studentGrade !== null && !(allowedGrades && allowedGrades.length > 1);
  const isStaff = userRole === 'teacher' || userRole === 'admin';
  const [grade, setGrade] = useState<number | 'all'>(isStudent ? (studentGrade as number) : 'all');
  const [search, setSearch] = useState('');
  const [length, setLength] = useState<LengthFilter>('any');
  const [langFilter, setLangFilter] = useState<'all' | 'ar' | 'en'>('all');
  const [unwatchedOnly, setUnwatchedOnly] = useState(false);
  const [favOnly, setFavOnly] = useState(false);
  const [sort, setSort] = useState<SortId>('shelf');
  // Each grade has its own Arabic/English choice (remembered on this device).
  const [langByGrade, setLangByGrade] = useState<Record<number, 'ar' | 'en'>>(() => {
    try {
      return JSON.parse(localStorage.getItem(LANG_KEY) || '{}');
    } catch {
      return {};
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, JSON.stringify(langByGrade));
    } catch {
      /* not remembered */
    }
  }, [langByGrade]);
  // Coming back from a story: show that story's language in its grade, so its card is there to land on.
  useEffect(() => {
    if (!returnTo || !videos) return;
    const v = videos.find((x) => x.id === returnTo.id);
    if (v) setLangByGrade((prev) => (prev[v.grade] === sectionLanguage(v) ? prev : { ...prev, [v.grade]: sectionLanguage(v) }));
  }, [returnTo, videos]);
  const langFor = (g: number): 'ar' | 'en' => langByGrade[g] ?? 'ar';
  const filtering = Boolean(search.trim()) || length !== 'any' || unwatchedOnly || favOnly;
  const [activity, setActivity] = useState(() => loadActivity(username));
  useEffect(() => onActivityChange(() => setActivity(loadActivity(username))), [username]);
  const favs = useMemo(() => new Set(activity.favorites), [activity]);
  const positions = useMemo(() => new Map(activity.opened.map((o) => [o.id, o.pos])), [activity]);
  // Progress saved on this device for the signed-in person (read fresh each time the library opens).
  const watched = useMemo(() => watchedVideos(username), [username]);
  const [labBook, setLabBook] = useState<LabBook>(() => loadLabBook(username));
  useEffect(() => onLabChange(() => setLabBook(loadLabBook(username))), [username]);
  const results = useMemo(() => localResults(username), [username]);

  useEffect(() => {
    loadCatalog().then(setVideos);
  }, []);

  // Back from a story: scroll so its card sits exactly where it was when it was opened.
  useLayoutEffect(() => {
    if (!returnTo || !videos) return;
    const card = rootRef.current?.querySelector<HTMLElement>(`[data-video-id="${CSS.escape(returnTo.id)}"]`);
    if (!card) return;
    const centre = pageOffset(card).top + card.offsetHeight / 2;
    window.scrollTo({ top: Math.max(0, centre - returnTo.y), behavior: 'instant' });
  }, [returnTo, videos, langByGrade]);

  // Cards rise into place as they scroll into view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const pending = root.querySelectorAll<HTMLElement>('.reveal:not(.is-in)');
    if (!('IntersectionObserver' in window)) {
      pending.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add('is-in');
          io.unobserve(el);
          // The stagger delay is only for the reveal; hover should respond at once.
          window.setTimeout(() => (el.style.transitionDelay = ''), 1100);
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    );
    pending.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
  useEffect(() => {
    if (isStudent) setGrade(studentGrade as number);
  }, [isStudent, studentGrade]);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = (videos ?? []).filter((v) => {
      if (!isPlayable(v) && !isStaff) return false; // students only see playable videos
      if (grade !== 'all' && v.grade !== grade) return false;
      if (langFilter !== 'all' && v.language !== langFilter) return false;
      if (allowedGrades && !allowedGrades.includes(v.grade)) return false; // a teacher sees only the grades they teach
      if (!LENGTHS.find((l) => l.id === length)!.test(v.durationSec)) return false;
      if (unwatchedOnly && watched.has(v.id)) return false;
      if (favOnly && !favs.has(v.id)) return false;
      return !q || v.title.toLowerCase().includes(q);
    });
    const by = SORTS.find((x) => x.id === sort)!.compare;
    return by ? [...list].sort(by) : list;
  }, [videos, grade, search, isStaff, length, unwatchedOnly, watched, favOnly, favs, sort, allowedGrades, langFilter]);

  const grades = allowedGrades ? SCHOOL_GRADES.filter((g) => allowedGrades.includes(g)) : SCHOOL_GRADES;
  const shelves = grade === 'all' ? grades : [grade];

  return (
    <div ref={rootRef} className="mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <p className={`text-xs font-semibold tracking-wide text-[#8B1E24] ${returnTo ? '' : 'rise'}`}>Phoenix Academy · Rise. Learn. Achieve.</p>
        <h1 style={{ animationDelay: '90ms' }} className={`fluid-hero-title mt-2 ${returnTo ? '' : 'rise'} font-display font-bold tracking-tight text-slate-900`}>
          {isStudent ? `${gradeLabel(studentGrade)} · Story Videos` : 'Animated Story Library'}
        </h1>
        <p style={{ animationDelay: '180ms' }} className={`mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base ${returnTo ? '' : 'rise'}`}>
          Watch animated stories with the words written underneath. The line being spoken lights up, and you can tap
          any line to hear it again.
        </p>

        <div style={{ animationDelay: '260ms' }} className={`${returnTo ? '' : 'rise'} mt-6 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between`}>
          {!isStudent ? (
            <div role="tablist" aria-label="Choose a grade" className="flex flex-wrap gap-1.5">
              {(['all', ...grades] as Array<number | 'all'>).map((g) => (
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
                  {g === 'all' ? (allowedGrades ? 'All my grades' : 'All grades') : gradeLabel(g as number)}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-sm font-semibold text-slate-700">{gradeLabel(studentGrade)}</p>
          )}
          <label className="relative sm:w-64">
            <span className="sr-only">Search videos</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="video-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search story videos"
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-[#8B1E24] focus:outline-none"
            />
          </label>
        </div>
        <div
          role="group"
          aria-label="Filter videos"
          style={{ animationDelay: '330ms' }}
          className={`${returnTo ? '' : 'rise'} mt-3 flex flex-wrap items-center gap-1.5`}
        >
          <div role="group" aria-label="Language" className="lib-lang-filter">
            {([['all', 'All languages'], ['ar', LANGUAGE_LABEL.ar], ['en', LANGUAGE_LABEL.en]] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={langFilter === id}
                onClick={() => setLangFilter(id)}
                lang={id === 'ar' ? 'ar' : undefined}
                className={`min-h-[34px] rounded-full px-3 text-xs font-semibold transition-colors ${id === 'ar' ? 'font-arabic' : ''} ${
                  langFilter === id ? 'bg-[#8b1e24] text-white' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {id === 'en' ? '🇺🇸 ' : id === 'all' ? '🌐 ' : ''}{label}
              </button>
            ))}
          </div>
          <span aria-hidden="true" className="mx-1 hidden h-5 w-px bg-slate-200 sm:block" />
          {LENGTHS.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={length === l.id}
              onClick={() => setLength(l.id)}
              className={`min-h-[34px] rounded-full px-3 text-xs font-semibold transition-colors ${
                length === l.id ? 'bg-slate-900 text-white' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {l.label}
            </button>
          ))}
          <span aria-hidden="true" className="mx-1 hidden h-5 w-px bg-slate-200 sm:block" />
          <button
            type="button"
            aria-pressed={favOnly}
            onClick={() => setFavOnly((v) => !v)}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors ${
              favOnly ? 'bg-rose-600 text-white' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${favOnly ? 'fill-current' : ''}`} /> Favourites
          </button>
          <button
            type="button"
            aria-pressed={unwatchedOnly}
            onClick={() => setUnwatchedOnly((v) => !v)}
            className={`min-h-[34px] rounded-full px-3 text-xs font-semibold transition-colors ${
              unwatchedOnly ? 'bg-[#8B1E24] text-white' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Not watched yet
          </button>
          <label className="ms-auto inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
            <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortId)}
              className="min-h-[34px] rounded-full border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 focus:border-[var(--brand)] focus:outline-none"
            >
              {SORTS.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {videos === null ? (
        <p className="text-sm text-slate-500">Loading videos…</p>
      ) : filtering && visible.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          {favOnly && favs.size === 0
            ? 'No favourites yet. Tap the heart on any story to keep it here.'
            : 'No videos match these filters.'}
        </p>
      ) : (
        <div className="space-y-12">
          {shelves.map((g) => {
            const list = visible.filter((v) => v.grade === g);
            // While searching or filtering, grades with no matches are hidden; otherwise every grade shows.
            if (filtering && list.length === 0) return null;
            return (
              <GradeShelf
                key={g}
                grade={g}
                list={list}
                lang={langFilter !== 'all' ? langFilter : langFor(g)}
                onLang={(l) => { setLangFilter('all'); setLangByGrade((prev) => ({ ...prev, [g]: l })); }}
                showProgress={!isStaff}
                labs={filtering ? [] : experimentsFor(g)}
                labBook={labBook}
                onOpenLab={onOpenLab}
                onOpenKgs={onOpenKgs}
                user={user}
                // A student retells stories in their own grade (also when they were given extra levels to browse).
                onOpenRetell={onOpenRetell && (isStaff || (userRole === 'student' && studentGrade === g)) ? () => onOpenRetell(g) : undefined}
                renderCard={(v, i) => (
                  <VideoCard
                    key={v.id}
                    video={v}
                    order={i}
                    returning={Boolean(returnTo)}
                    landed={returnTo?.id === v.id}
                    watched={watched.has(v.id)}
                    result={results[v.id]}
                    username={username}
                    progress={v.durationSec > 0 ? (positions.get(v.id) ?? 0) / v.durationSec : 0}
                    onOpen={(from) => onOpenVideo(v, from)}
                    staff={isStaff}
                  />
                )}
                watched={watched}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

const LANG_KEY = 'lic-grade-language';

const LANGS: Array<{ lang: 'ar' | 'en'; flag: string; label: string }> = [
  { lang: 'ar', flag: '🇱🇧', label: 'Arabic' },
  { lang: 'en', flag: '🇬🇧', label: 'English' },
];

interface GradeShelfProps {
  grade: number;
  list: LibraryVideo[];
  lang: 'ar' | 'en';
  onLang: (lang: 'ar' | 'en') => void;
  showProgress: boolean;
  watched: Set<string>;
  renderCard: (v: LibraryVideo, i: number) => React.ReactNode;
  onOpenRetell?: () => void;
  labs: Experiment[];
  labBook: LabBook;
  onOpenLab?: (ex: Experiment, from: { x: number; y: number }) => void;
  onOpenKgs?: () => void;
  user: UserAccount | null;
}

/** One grade: its videos with an Arabic / English switch (own choice per grade), then its Science section. */
const KGS_BANNER: Record<number, string> = {
  [-3]: 'Alphabet games: English and Arabic letters',
  [-2]: 'Word and number games in English and Arabic',
  [-1]: 'Letters, words, numbers and more',
};

/** A kindergarten grade's videos, grouped into its categories (KG1 letters; KG2 words + numbers; KG3 all four). */
function KgShelf({ grade, list, showProgress, watched, renderCard }: {
  grade: number;
  list: LibraryVideo[];
  showProgress: boolean;
  watched: Set<string>;
  renderCard: (v: LibraryVideo, i: number) => React.ReactNode;
}) {
  const cats = kgCategoriesFor(grade).map((c) => ({ ...c, videos: list.filter((v) => v.category === c.id) })).filter((c) => c.videos.length > 0);
  const jump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    el.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true });
  };
  if (!cats.length) {
    return (
      <div className="empty-state">
        <span aria-hidden="true" className="text-3xl">🔎</span>
        <p className="font-semibold text-slate-800">No videos match these filters</p>
      </div>
    );
  }
  let lastGroup: string | undefined;
  return (
    <section aria-label={`${gradeLabel(grade)} videos`} className="kg-shelf rounded-2xl border border-slate-200 bg-white/60 p-4 sm:p-5">
      <nav aria-label={`${gradeLabel(grade)} categories`} className="kg-cat-nav">
        {cats.map((c) => (
          <button key={c.id} type="button" className="kg-cat-chip" onClick={() => jump(`kg-${grade}-${c.id}`)}>
            <span aria-hidden="true">{c.emoji}</span>
            <span>{c.title}</span>
            <span className="lang-switch-count">{c.videos.length}</span>
          </button>
        ))}
      </nav>
      {cats.map((c) => {
        const head = c.group && c.group !== lastGroup ? c.group : null;
        lastGroup = c.group;
        const seen = c.videos.filter((v) => watched.has(v.id)).length;
        const rtl = c.lang === 'ar';
        return (
          <div key={c.id}>
            {head && <p className="kg-cat-group">{head}</p>}
            <section id={`kg-${grade}-${c.id}`} aria-labelledby={`kg-${grade}-${c.id}-h`} className={`kg-cat kg-cat-${c.lang}`}>
              <div className="kg-cat-head" dir={rtl ? 'rtl' : 'ltr'}>
                <h3 id={`kg-${grade}-${c.id}-h`} tabIndex={-1} className="kg-cat-title">
                  <span aria-hidden="true" className="kg-cat-emoji">{c.emoji}</span>
                  {rtl ? c.titleAr : c.title}
                  <span lang={rtl ? 'en' : 'ar'} dir={rtl ? 'ltr' : 'rtl'} className="kg-cat-sub">{rtl ? c.title : c.titleAr}</span>
                </h3>
                {showProgress && (
                  <span className="kg-cat-progress" dir="ltr">{seen} of {c.videos.length} watched</span>
                )}
              </div>
              <div dir={rtl ? 'rtl' : 'ltr'} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {c.videos.map((v, i) => (
                  <div key={v.id} dir={v.language === 'ar' ? 'rtl' : 'ltr'} className="contents">{renderCard(v, i)}</div>
                ))}
              </div>
            </section>
          </div>
        );
      })}
    </section>
  );
}

function GradeShelf({ grade, list, lang, onLang, showProgress, watched, renderCard, labs, labBook, onOpenLab, onOpenKgs, onOpenRetell, user }: GradeShelfProps) {
  const stories = list.filter((v) => v.subject !== 'science');
  const shown = stories.filter((v) => sectionLanguage(v) === lang);
  const counts = { ar: stories.filter((v) => sectionLanguage(v) === 'ar').length, en: stories.filter((v) => sectionLanguage(v) === 'en').length };
  const seen = shown.filter((v) => watched.has(v.id)).length;
  const isAr = lang === 'ar';
  const science = list.filter((v) => v.subject === 'science');
  const scienceRef = useRef<HTMLElement>(null);
  const goToScience = () => {
    const el = scienceRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    el.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true });
    el.classList.remove('section-flash');
    void el.offsetWidth;
    el.classList.add('section-flash');
  };
  return (
    <section aria-labelledby={`shelf-${grade}`}>
      <h2 id={`shelf-${grade}`} className="mb-4 font-display text-lg font-bold text-slate-900">
        {gradeLabel(grade)} <span className="text-sm font-medium text-slate-500">· {stories.length} videos</span>
      </h2>

      {onOpenRetell && (
        <button type="button" onClick={onOpenRetell} className="retell-jump">
          <span aria-hidden="true" className="text-2xl">🎤</span>
          <span className="flex min-w-0 flex-col text-start">
            <span className="font-bold">Story Retelling · <span lang="ar" className="font-arabic">إعادة سرد القصة</span></span>
            <span className="text-xs font-medium opacity-80">Record yourself retelling a story and watch your classmates’ videos</span>
          </span>
          <span aria-hidden="true" className="ms-auto text-lg">›</span>
        </button>
      )}

      {grade < 0 && onOpenKgs && (
        <button type="button" onClick={onOpenKgs} className="kgs-banner">
          <span className="kgs-banner-friends" aria-hidden="true">🦁 🐰 🦄 🐻</span>
          <span className="kgs-banner-title">🌈 KGS Interactive World</span>
          <span lang="ar" dir="rtl" className="font-arabic kgs-banner-ar">عالم الروضة التفاعلي</span>
          <span className="kgs-banner-sub">{KGS_BANNER[grade] ?? 'Games for little learners'} · Play now ▶</span>
        </button>
      )}

      {grade < 0 ? (
        <KgShelf grade={grade} list={stories} showProgress={showProgress} watched={watched} renderCard={renderCard} />
      ) : (
      <section aria-label={`${gradeLabel(grade)} videos`} className="rounded-2xl border border-slate-200 bg-white/60 p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center gap-3 border-b border-slate-200 pb-3">
          <div role="group" aria-label={`Language for ${gradeLabel(grade)}`} className="lang-switch">
            {LANGS.map((o) => (
              <button
                key={o.lang}
                type="button"
                aria-pressed={lang === o.lang}
                onClick={() => onLang(o.lang)}
                className="lang-switch-btn"
              >
                <span aria-hidden="true" className="text-base leading-none">{o.flag}</span>
                <span>{o.label}</span>
                <span className="lang-switch-count">{counts[o.lang]}</span>
              </button>
            ))}
          </div>
          {grade >= 1 && (
            <button
              type="button"
              onClick={goToScience}
              aria-controls={`science-section-${grade}`}
              className="science-jump"
              title={`Go to ${gradeLabel(grade)} Science`}
            >
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              <span>Science</span>
              <span className="lang-switch-count">{science.length + labs.length}</span>
            </button>
          )}
          {showProgress && shown.length > 0 && (
            <span className="ms-auto flex items-center gap-2 text-xs font-semibold text-slate-600">
              <span aria-hidden="true" className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-200 sm:w-24">
                <span className="block h-full rounded-full bg-emerald-500 transition-[width] duration-700" style={{ width: `${(seen / shown.length) * 100}%` }} />
              </span>
              <span dir="ltr">
                {seen} of {shown.length} watched
              </span>
            </span>
          )}
        </div>
        <div key={lang} dir={isAr ? 'rtl' : 'ltr'} className="lang-swap">
          {shown.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{shown.map((v, i) => renderCard(v, i))}</div>
          ) : (
            <div className="empty-state">
              <span aria-hidden="true" className="text-3xl">{isAr ? '🇱🇧' : '🇬🇧'}</span>
              <p className="font-semibold text-slate-800">
                {isAr ? 'No Arabic videos in this grade yet' : 'No English videos in this grade yet'}
              </p>
              <p className="text-sm text-slate-500" dir={isAr ? 'rtl' : 'ltr'}>
                {isAr ? 'لا توجد فيديوهات عربية في هذا الصف بعد.' : 'Try the other language to see this grade’s videos.'}
              </p>
            </div>
          )}
        </div>
      </section>
      )}

      {grade >= 1 && <ReadingShelf grade={grade} lang={lang} user={user} />}

      {grade >= 1 && (
        <section
          ref={scienceRef}
          id={`science-section-${grade}`}
          aria-labelledby={`science-${grade}`}
          className="science-section mt-5 rounded-2xl border border-slate-200 bg-white/60 p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-slate-200 pb-3">
            <h3 id={`science-${grade}`} tabIndex={-1} className="outline-none flex items-center gap-2 font-display text-base font-bold text-[#8B1E24] sm:text-lg">
              <FlaskConical className="h-5 w-5" aria-hidden="true" /> Science Lab
            </h3>
            <span lang="ar" className="font-arabic text-xs font-medium text-slate-500">مختبر العلوم · {science.length + labs.length}</span>
            {labs.length > 0 && <span className="w-full text-sm text-slate-600">Interactive experiments you do yourself: predict, experiment, discover.</span>}
          </div>
          {labs.length > 0 && (
            <div className="lab-grid">
              {labs.map((ex) => (
                <LabEntry key={ex.id} ex={ex} record={labBook[ex.id]} onOpen={(from) => onOpenLab?.(ex, from)} />
              ))}
            </div>
          )}
          {science.length > 0 && (
            <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${labs.length ? 'mt-6' : ''}`}>{science.map((v, i) => renderCard(v, i))}</div>
          )}
          {science.length + labs.length === 0 && (
            <div className="empty-state">
              <FlaskConical className="h-8 w-8 text-[#8B1E24]/60" aria-hidden="true" />
              <p className="font-semibold text-slate-800">Science · {gradeLabel(grade)}</p>
              <p className="text-sm text-slate-500">Nothing here yet.</p>
            </div>
          )}
        </section>
      )}
    </section>
  );
}
