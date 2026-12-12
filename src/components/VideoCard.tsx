import { Check, Clock, PlayCircle, Star } from 'lucide-react';
import { useState } from 'react';
import { preloadStory, warmYouTube } from '../cinema';
import { passed, type QuizResult } from '../quizzes';
import { LANGUAGE_LABEL, formatDuration, isPlayable, thumbnailFor, type LibraryVideo } from '../videoLibrary';
import { FavoriteButton } from './FavoriteButton';
import { gradeLabel } from '../grades';

export interface VideoCardProps {
  video: LibraryVideo;
  onOpen: (from: { x: number; y: number }) => void;
  username?: string | null;
  order?: number;
  returning?: boolean;
  landed?: boolean;
  watched?: boolean;
  result?: QuizResult;
  /** How far the person got (0–1), shown as a thin bar on the picture. */
  progress?: number;
  /** Smaller card for dashboard rows. */
  compact?: boolean;
  /** Teachers and admins also see videos whose accent still needs checking. */
  staff?: boolean;
}

/** A story video card: picture, badges (watched, quiz), favourite heart, length, grade and title. */
export function VideoCard({
  video,
  onOpen,
  username = null,
  order = 0,
  returning = true,
  landed = false,
  watched = false,
  result,
  progress = 0,
  compact = false,
  staff = false,
}: VideoCardProps) {
  const [thumbFailed, setThumbFailed] = useState(false);
  const thumb = thumbFailed ? null : thumbnailFor(video);
  const playable = isPlayable(video);
  const ar = video.language === 'ar';
  // Finished: watched to the end and, when the story has a quiz, the quiz done too. The card then turns grey.
  const completed = watched && (!video.hasQuiz || Boolean(result));
  const warm = () => {
    if (!playable) return;
    preloadStory(video);
    warmYouTube();
  };
  return (
    <div
      style={{ transitionDelay: returning ? undefined : `${(order % 4) * 70}ms` }}
      className={`story-card relative min-w-0 rounded-2xl ${completed ? 'is-completed' : ''} ${playable ? '' : 'is-disabled'} ${returning ? '' : 'reveal'} ${
        landed ? 'card-land' : ''
      }`}
    >
      <button
        type="button"
        data-video-id={video.id}
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          onOpen({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
        }}
        onPointerEnter={warm}
        onTouchStart={warm}
        onFocus={() => playable && preloadStory(video)}
        disabled={!playable}
        className="surface-card group block h-full w-full overflow-hidden text-start disabled:cursor-not-allowed disabled:opacity-70"
      >
        <div className="relative aspect-video w-full overflow-hidden bg-slate-800">
          {thumb ? (
            <img
              src={thumb}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => setThumbFailed(true)}
              className="story-card-img h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center px-4 text-center text-xs font-semibold text-white/80">
              {video.title}
            </div>
          )}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
          {(watched || result) && (
            <span dir="ltr" className="absolute left-2 top-2 flex flex-wrap gap-1">
              {completed ? (
                <span className="story-done-badge inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold shadow">
                  <Check className="h-3 w-3" strokeWidth={3} /> Completed · مكتمل
                </span>
              ) : watched && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/95 px-2 py-0.5 text-[11px] font-bold text-white shadow">
                  <Check className="h-3 w-3" strokeWidth={3} /> Watched
                </span>
              )}
              {result && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold shadow ${
                    passed(result) ? 'bg-amber-400 text-amber-950' : 'bg-white/95 text-slate-700'
                  }`}
                >
                  {passed(result) && <Star className="h-3 w-3 fill-current" />}
                  Quiz {Math.round((result.score / result.total) * 100)}%
                </span>
              )}
            </span>
          )}
          {playable && (
            <PlayCircle
              className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/90 drop-shadow transition-transform duration-300 group-hover:scale-110 ${
                compact ? 'h-9 w-9' : 'h-12 w-12'
              }`}
            />
          )}
          {video.durationSec > 0 && (
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md bg-slate-950/75 px-1.5 py-0.5 font-mono text-[11px] text-white">
              <Clock className="h-3 w-3" />
              {formatDuration(video.durationSec)}
            </span>
          )}
          {progress > 0 && !watched && (
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-white/30">
              <span className="block h-full bg-[var(--brand)]" style={{ width: `${Math.min(100, progress * 100)}%` }} />
            </span>
          )}
        </div>
        <div className={compact ? 'p-3' : 'p-3.5'}>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold text-slate-500">
            <span>{gradeLabel(video.grade, ar)}</span>
            <span lang={ar ? 'ar' : 'en'} dir={ar ? 'rtl' : 'ltr'} className={`lang-label ${ar ? 'is-ar' : 'is-en'}`}>{LANGUAGE_LABEL[ar ? 'ar' : 'en']}</span>
            {staff && video.accent === 'review' && (
              <span className="accent-review" title={video.accentNote || 'Listen to confirm the accent'}>🎧 Check accent</span>
            )}
          </p>
          <p
            className={`mt-0.5 line-clamp-2 font-semibold text-slate-900 ${compact ? 'text-[13px]' : 'text-sm'} ${ar ? 'font-arabic' : ''}`}
            dir={ar ? 'rtl' : 'ltr'}
          >
            {video.title}
          </p>
        </div>
      </button>
      {playable && (
        <FavoriteButton username={username} id={video.id} title={video.title} arabic={ar} className="absolute right-2 top-2 z-10" />
      )}
    </div>
  );
}
