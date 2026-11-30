import { BookOpen, CheckCircle2, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { ReadingProgressItem, Story, StoryLanguage, UserRole } from '../types';
import { StoryCoverArt } from './StoryCoverArt';

const PAGE_SIZE = 16;

interface LibraryViewProps {
  stories: Story[];
  loading: boolean;
  error: string | null;
  userRole: UserRole | null;
  studentGrade: number | null;
  studentHistory: ReadingProgressItem[];
  onSelectStory: (storyId: number) => void;
}

export function LibraryView({
  stories,
  loading,
  error,
  userRole,
  studentGrade,
  studentHistory,
  onSelectStory,
}: LibraryViewProps) {
  const isStudentLocked = userRole === 'student' && studentGrade !== null;

  const [languageFilter, setLanguageFilter] = useState<'all' | StoryLanguage>('all');
  const [gradeFilter, setGradeFilter] = useState<number | 'all'>(
    isStudentLocked ? studentGrade : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    if (isStudentLocked && studentGrade !== null) {
      setGradeFilter(studentGrade);
    } else if (!userRole) {
      setGradeFilter('all');
    }
    setPage(1);
  }, [isStudentLocked, studentGrade, userRole]);

  useEffect(() => {
    setPage(1);
  }, [languageFilter, gradeFilter, searchQuery]);

  const effectiveGradeFilter = isStudentLocked && studentGrade !== null ? studentGrade : gradeFilter;

  const bestScoreByStory = useMemo(() => {
    const map = new Map<number, number>();
    for (const item of studentHistory) {
      const prev = map.get(item.storyId);
      if (prev === undefined || item.percentage > prev) {
        map.set(item.storyId, item.percentage);
      }
    }
    return map;
  }, [studentHistory]);

  const gradeScopedStories = useMemo(() => {
    if (effectiveGradeFilter === 'all') return stories;
    return stories.filter((s) => s.grade === effectiveGradeFilter);
  }, [stories, effectiveGradeFilter]);

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return gradeScopedStories.filter((s) => {
      if (languageFilter !== 'all' && s.language !== languageFilter) return false;
      if (q) {
        const match =
          s.title.toLowerCase().includes(q) ||
          s.titleEn.toLowerCase().includes(q) ||
          s.titleAr.toLowerCase().includes(q) ||
          s.theme.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [gradeScopedStories, languageFilter, searchQuery]);

  const enCount = useMemo(
    () => gradeScopedStories.filter((s) => s.language === 'en').length,
    [gradeScopedStories]
  );
  const arCount = useMemo(
    () => gradeScopedStories.filter((s) => s.language === 'ar').length,
    [gradeScopedStories]
  );

  const gradeCards = useMemo(() => {
    return Array.from({ length: 9 }, (_, i) => i + 1).map((g) => {
      const inGrade = stories.filter((s) => s.grade === g);
      return {
        grade: g,
        total: inGrade.length,
        en: inGrade.filter((s) => s.language === 'en').length,
        ar: inGrade.filter((s) => s.language === 'ar').length,
      };
    });
  }, [stories]);

  const totalPages = Math.max(1, Math.ceil(filteredStories.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedStories = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredStories.slice(start, start + PAGE_SIZE);
  }, [filteredStories, safePage]);

  function toggleLanguageSort(lang: StoryLanguage) {
    setLanguageFilter((prev) => (prev === lang ? 'all' : lang));
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Academy Storybook Showcase Banner */}
      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wide text-[#8B1E24]">
              Lebanese International College · Adam Academy
            </p>
            <h1 className="fluid-hero-title mt-2 font-display font-bold tracking-tight text-slate-900">
              {isStudentLocked
                ? `Grade ${studentGrade} · Illustrated Storybook Library`
                : 'Illustrated Bilingual Storybook Bookstore'}
            </h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600">
              {isStudentLocked
                ? `Open any Grade ${studentGrade} picture book to explore 6 illustrated story pages with English and Arabic voice narration, then complete the comprehension quiz.`
                : 'Browse illustrated children’s books for Grades 1–9 across English and Modern Standard Arabic. Click any book cover to read page by page with live voice narration and interactive comprehension quizzes.'}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-[#F8F9FB] p-5 sm:p-6 lg:col-span-4">
            {!logoError ? (
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/IMG_1663_18659aff.jpeg`}
                alt="LIC Adam Academy Official Logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-24 w-24 sm:h-28 sm:w-28 rounded-full border border-slate-200 object-cover"
              />
            ) : (
              <div className="flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-[#8B1E24] font-display text-2xl font-bold text-white">
                LIC
              </div>
            )}
            <p className="mt-3 text-center text-xs font-medium text-slate-600">
              {isStudentLocked
                ? `Grade ${studentGrade} · English & العربية`
                : 'Grades 1–9 · English & العربية'}
            </p>
          </div>
        </div>

        {/* Clean 4-column unboxed metrics strip */}
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {effectiveGradeFilter !== 'all' ? `Grade ${effectiveGradeFilter} Books` : 'Total Storybooks'}
            </p>
            <p className="mt-1 font-mono text-[clamp(1.05rem,0.85rem+1vw,1.25rem)] whitespace-nowrap font-semibold text-slate-900 tabular-nums">
              {gradeScopedStories.length}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">English Books</p>
            <p className="mt-1 font-mono text-[clamp(1.05rem,0.85rem+1vw,1.25rem)] whitespace-nowrap font-semibold text-slate-900 tabular-nums">
              {enCount}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Arabic Books</p>
            <p className="mt-1 font-mono text-[clamp(1.05rem,0.85rem+1vw,1.25rem)] whitespace-nowrap font-semibold text-slate-900 tabular-nums">
              {arCount}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Book Format</p>
            <p className="mt-1 font-mono text-[clamp(1.05rem,0.85rem+1vw,1.25rem)] whitespace-nowrap font-semibold text-slate-900 tabular-nums">
              Cover + 6 Pages
            </p>
          </div>
        </div>
      </section>

      {/* Grade Directory with Arabic & English Buttons in Every Grade (Faculty / Guests only) */}
      {!isStudentLocked && (
        <section aria-label="Grades directory" className="mb-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900">
              Browse Bookshelves by Grade (English &amp; Arabic)
            </h2>
            {effectiveGradeFilter !== 'all' && (
              <button
                type="button"
                onClick={() => {
                  setGradeFilter('all');
                  setLanguageFilter('all');
                }}
                className="min-h-[36px] text-xs font-semibold text-[#8B1E24] hover:underline"
              >
                Show All Grades
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {gradeCards.map((card) => {
              const isSelectedGrade = effectiveGradeFilter === card.grade;
              const isEnActive = isSelectedGrade && languageFilter === 'en';
              const isArActive = isSelectedGrade && languageFilter === 'ar';

              return (
                <div
                  key={card.grade}
                  className={`flex items-center justify-between gap-2 rounded-xl border bg-white px-4 py-3 transition-colors ${
                    isSelectedGrade
                      ? 'border-slate-900 ring-1 ring-slate-900/10'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setGradeFilter(card.grade);
                      setLanguageFilter('all');
                    }}
                    className="min-h-[44px] text-left"
                  >
                    <p className="font-display text-sm font-bold text-slate-900 whitespace-nowrap">
                      Grade {card.grade}
                    </p>
                    <p className="font-mono text-[11px] text-slate-500 tabular-nums">
                      {card.total} books
                    </p>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setGradeFilter(card.grade);
                        setLanguageFilter(isEnActive ? 'all' : 'en');
                      }}
                      className={`min-h-[40px] rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors tabular-nums ${
                        isEnActive
                          ? 'border-[#2B5D8F] bg-[#2B5D8F] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#2B5D8F] hover:text-[#2B5D8F]'
                      }`}
                    >
                      English ({card.en})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGradeFilter(card.grade);
                        setLanguageFilter(isArActive ? 'all' : 'ar');
                      }}
                      className={`font-arabic min-h-[40px] rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors tabular-nums ${
                        isArActive
                          ? 'border-[#137347] bg-[#137347] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#137347] hover:text-[#137347]'
                      }`}
                    >
                      العربية ({card.ar})
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Active Grade Header + 2 Language Buttons (Arabic & English) + Search */}
      <section aria-label="Library filters" className="mb-6">
        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-base font-bold text-slate-900">
              {effectiveGradeFilter !== 'all'
                ? `Grade ${effectiveGradeFilter}`
                : 'All Grades'}
            </h2>

            {/* Two Primary Language Sort Buttons: English & Arabic */}
            <div className="inline-flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => toggleLanguageSort('en')}
                className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  languageFilter === 'en'
                    ? 'border-[#2B5D8F] bg-[#2B5D8F] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#2B5D8F] hover:text-[#2B5D8F]'
                }`}
              >
                English ({enCount})
              </button>
              <button
                type="button"
                onClick={() => toggleLanguageSort('ar')}
                className={`font-arabic min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  languageFilter === 'ar'
                    ? 'border-[#137347] bg-[#137347] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#137347] hover:text-[#137347]'
                }`}
              >
                العربية ({arCount})
              </button>
              {languageFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setLanguageFilter('all')}
                  className="min-h-[40px] px-2 py-1 text-xs font-medium text-slate-500 hover:text-slate-900"
                >
                  Show both
                </button>
              )}
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title or theme..."
              aria-label="Search stories"
              className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#8B1E24] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8B1E24]/15"
            />
          </div>
        </div>
      </section>

      {/* Illustrated Bookstore Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="aspect-[3/4] animate-pulse rounded-xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-800">
          {error}
        </div>
      ) : filteredStories.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
          <p className="font-display text-lg font-semibold text-slate-900">
            No matching storybooks found
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search or switching between English and Arabic.
          </p>
          <button
            type="button"
            onClick={() => {
              setLanguageFilter('all');
              if (!isStudentLocked) {
                setGradeFilter('all');
              }
              setSearchQuery('');
            }}
            className="mt-4 min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="mb-4 flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span>
              Showing {(safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(safePage * PAGE_SIZE, filteredStories.length)} of {filteredStories.length}{' '}
              illustrated books
            </span>
            <span>
              Shelf {safePage} of {totalPages}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {paginatedStories.map((story) => {
              const bestScore = bestScoreByStory.get(story.id);
              const isArabic = story.language === 'ar';

              return (
                <article
                  key={story.id}
                  className="group flex flex-col"
                >
                  {/* Clickable 3D Hardcover Book Cover */}
                  <button
                    type="button"
                    onClick={() => onSelectStory(story.id)}
                    aria-label={`Open ${story.title}`}
                    className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E24] focus-visible:ring-offset-4 rounded-xl"
                  >
                    <StoryCoverArt
                      motif={story.coverMotif}
                      grade={story.grade}
                      language={story.language}
                      title={story.title}
                      coverImageUrl={story.coverImageUrl}
                      size="card"
                    />
                  </button>

                  {/* Bookstore Shelf Ledge Line */}
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-gradient-to-b from-slate-200 to-slate-100" />

                  <div
                    dir={isArabic ? 'rtl' : 'ltr'}
                    className={`mt-3 flex flex-1 flex-col ${isArabic ? 'font-arabic text-right' : ''}`}
                  >
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">
                        {isArabic ? `الصف ${story.grade}` : `Grade ${story.grade}`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{isArabic ? 'العربية' : 'English'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {isArabic ? '٦ صفحات' : `${story.pagesCount || 6} pages`}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectStory(story.id)}
                      className={`mt-1.5 text-left ${isArabic ? 'text-right' : ''}`}
                    >
                      <h2
                        className={`text-base font-bold leading-snug text-slate-900 group-hover:text-[#8B1E24] transition-colors line-clamp-2 ${
                          isArabic ? 'font-arabic' : 'font-display'
                        }`}
                      >
                        {story.title}
                      </h2>
                    </button>

                    <div
                      dir="ltr"
                      className="mt-auto flex items-center justify-between gap-2 pt-3"
                    >
                      {bestScore !== undefined ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#137347] tabular-nums">
                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                          <span>Completed · {bestScore}%</span>
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500 tabular-nums">
                          {story.questionsCount} quiz questions
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectStory(story.id)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#8B1E24] transition-colors whitespace-nowrap shrink-0"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Open Book</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-6">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                Shelf {safePage} / {totalPages}
              </span>

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
