// Reading Stories on a grade's shelf: short stories written for the grade, read on screen, each with a quiz.
import { BookOpenText, CheckCircle2, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useBackStep } from '../back';
import { localResults } from '../quizzes';
import { loadReading, wordCount, type ReadingStory } from '../reading';
import type { UserAccount } from '../types';
import type { LibraryVideo } from '../videoLibrary';
import { StoryQuiz } from './StoryQuiz';

const T = {
  en: { head: 'Reading Stories', sub: 'Read the story, then answer the quiz.', words: 'words', quiz: 'Quiz', best: 'Best', close: 'Close' },
  ar: { head: 'قصص للقراءة', sub: 'اقرأ القصّة، ثمّ أجب عن الاختبار.', words: 'كلمة', quiz: 'اختبار', best: 'أفضل علامة', close: 'إغلاق' },
};

export function ReadingShelf({ grade, lang, user }: { grade: number; lang: 'en' | 'ar'; user: UserAccount | null }) {
  const [stories, setStories] = useState<ReadingStory[] | null>(null);
  const [open, setOpen] = useState<ReadingStory | null>(null);
  const [, setTick] = useState(0);
  useEffect(() => {
    let alive = true;
    loadReading(grade).then((s) => alive && setStories(s));
    return () => { alive = false; };
  }, [grade]);
  const close = useCallback(() => { setOpen(null); setTick((t) => t + 1); }, []);

  const shown = (stories ?? []).filter((s) => s.lang === lang);
  if (!shown.length) return null;
  const t = T[lang];
  const results = localResults(user?.username);
  const isAr = lang === 'ar';

  return (
    <section id={`reading-section-${grade}`} aria-labelledby={`reading-${grade}`} className="reading-section mt-5 rounded-2xl border border-slate-200 bg-white/60 p-4 sm:p-5" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-slate-200 pb-3">
        <h3 id={`reading-${grade}`} tabIndex={-1} className={`flex items-center gap-2 font-display text-base font-bold text-[#8B1E24] outline-none sm:text-lg ${isAr ? 'font-arabic' : ''}`}>
          <BookOpenText className="h-5 w-5" aria-hidden="true" /> {t.head}
        </h3>
        <span lang={isAr ? 'en' : 'ar'} className={`text-xs font-medium text-slate-500 ${isAr ? '' : 'font-arabic'}`}>{isAr ? T.en.head : T.ar.head} · {shown.length}</span>
        <span className={`w-full text-sm text-slate-600 ${isAr ? 'font-arabic' : ''}`}>{t.sub}</span>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((s) => {
          const r = results[s.id];
          return (
            <li key={s.id}>
              <button type="button" onClick={() => setOpen(s)} className={`reading-card ${r ? 'is-done' : ''} group flex h-full w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-start transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E24]`}>
                <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#8B1E24]/5 text-2xl">{s.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className={`block font-bold leading-snug text-slate-900 ${isAr ? 'font-arabic' : ''}`}>{s.title}</span>
                  <span className={`mt-0.5 block text-xs text-slate-500 ${isAr ? 'font-arabic' : ''}`}>
                    {wordCount(s)} {t.words} · {t.quiz} {s.quiz.length}
                  </span>
                </span>
                {r && (
                  <span className="story-done-badge flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold" dir="ltr">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> {isAr ? 'تم' : 'Done'} · {r.score}/{r.total}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      {open && <ReadingStoryView story={open} grade={grade} user={user} onClose={close} />}
    </section>
  );
}

function ReadingStoryView({ story, grade, user, onClose }: { story: ReadingStory; grade: number; user: UserAccount | null; onClose: () => void }) {
  const isAr = story.lang === 'ar';
  const t = T[story.lang];
  const panel = useRef<HTMLDivElement>(null);
  useBackStep(true, onClose);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [onClose]);
  // StoryQuiz works with a library item: the story stands in for one (its id, title and grade go with the mark).
  const asVideo = { id: story.id, title: `Reading · ${story.title}`, grade } as LibraryVideo;

  return createPortal(
    <div className="reading-overlay fixed inset-0 z-[80] overflow-y-auto bg-slate-900/50 p-3 sm:p-6" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="reading-title" dir={isAr ? 'rtl' : 'ltr'} className="relative mx-auto max-w-3xl rounded-2xl bg-white p-5 shadow-xl outline-none sm:p-8">
        <button type="button" onClick={onClose} aria-label={t.close} className="absolute top-3 end-3 flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800">
          <X className="h-5 w-5" />
        </button>
        <p className="text-4xl" aria-hidden="true">{story.emoji}</p>
        <h2 id="reading-title" className={`mt-2 pe-10 font-display text-2xl font-bold text-slate-900 sm:text-3xl ${isAr ? 'font-arabic' : ''}`}>{story.title}</h2>
        <p className={`mt-1 text-sm text-slate-500 ${isAr ? 'font-arabic' : ''}`}>{wordCount(story)} {t.words}</p>
        <div lang={story.lang} className={`reading-text mt-5 space-y-4 text-lg leading-relaxed text-slate-800 sm:text-xl ${isAr ? 'font-arabic leading-loose' : ''}`}>
          {story.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <StoryQuiz video={asVideo} user={user} />
      </div>
    </div>,
    document.body,
  );
}
