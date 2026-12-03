import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect } from 'react';
import { gradeLabel } from '../grades';
import type { UserAccount } from '../types';
import { thumbnailFor, type LibraryVideo } from '../videoLibrary';
import { StoryQuiz } from './StoryQuiz';

/** The story quiz on its own page (inside the site), opened from the story once it has been watched. */
export function QuizPage({ video, user, onBack }: { video: LibraryVideo; user: UserAccount | null; onBack: () => void }) {
  const ar = video.language === 'ar';
  const thumb = thumbnailFor(video);
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [video.id]);
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8" dir={ar ? 'rtl' : 'ltr'}>
      <button type="button" onClick={onBack} className="quiz-back">
        {ar ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : <ArrowLeft className="h-4 w-4" aria-hidden="true" />}
        {ar ? 'العودة إلى القصة' : 'Back to the story'}
      </button>
      <header className="quiz-head">
        {thumb && <img src={thumb} alt="" className="quiz-head-img" />}
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-500">{gradeLabel(video.grade, ar)}</p>
          <h1 className={`quiz-head-title ${ar ? 'font-arabic' : ''}`}>{video.title}</h1>
        </div>
      </header>
      <StoryQuiz video={video} user={user} autoStart onBack={onBack} />
    </div>
  );
}
