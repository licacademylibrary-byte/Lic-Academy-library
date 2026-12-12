import { ArrowLeft, ArrowRight } from 'lucide-react';
import { markWatched, watchedVideos } from '../progress';
import { localResults } from '../quizzes';
import { loadActivity, recordOpen, recordWatch } from '../activity';
import { FavoriteButton } from './FavoriteButton';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { EASE_IN_SCENE, LITE } from '../cinema';
import type { UserAccount } from '../types';
import { formatDuration, loadVideoTranscript, type LibraryVideo, type TranscriptLine } from '../videoLibrary';
import { loadYouTubeApi } from '../youtube';
import { gradeLabel } from '../grades';

interface VideoPlayerViewProps {
  video: LibraryVideo;
  user?: UserAccount | null;
  largeText?: boolean;
  onBack: () => void;
  /** Previous/next story row, shown under the video. */
  nav?: ReactNode;
  /** Opens the story's quiz page (offered only after the story has been watched to the end). */
  onOpenQuiz?: () => void;
}

// Stories finished in this visit: keeps the quiz unlocked even if this device cannot save (e.g. storage blocked).
const FINISHED = new Set<string>();

/** Plays a story video from YouTube with its transcript underneath: the spoken line lights up; tap a line to jump. */
export function VideoPlayerView({ video, user = null, onBack, nav = null, onOpenQuiz }: VideoPlayerViewProps) {
  const reduced = useReducedMotion();
  const holderRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<any>(null);
  const activeRef = useRef<HTMLButtonElement | null>(null);
  const [lines, setLines] = useState<TranscriptLine[] | null>(null);
  const [time, setTime] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [largeText, setLargeText] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const isArabic = video.language === 'ar';
  // Arabic stories get an Arabic page: labels, right-to-left layout and mirrored arrows.
  const L = isArabic
    ? {
        back: 'العودة إلى الفيديوهات',
        larger: 'تكبير النص',
        normal: 'حجم عادي',
        grade: (g: number) => gradeLabel(g, true),
        loading: 'جارٍ تحميل النص…',
        none: 'لا يوجد نص مكتوب لهذا الفيديو بعد. يمكنك تشغيل الترجمة من زر CC في المشغّل.',
        unavailable: video.tiktokId ? 'هذا الفيديو غير متاح على تيك توك الآن.' : 'هذا الفيديو غير متاح على يوتيوب الآن.',
        offline: 'تعذّر الوصول إلى يوتيوب. تحقّق من الاتصال بالإنترنت وحاول مرة أخرى.',
      }
    : {
        back: 'Back to videos',
        larger: 'Larger text',
        normal: 'Normal text',
        grade: (g: number) => gradeLabel(g),
        loading: 'Loading transcript…',
        none: 'No written transcript for this video yet. Turn on subtitles with the CC button in the player.',
        unavailable: video.tiktokId ? 'This video is not available on TikTok right now (it may have been removed, or TikTok is blocked on this network).' : 'This video is not available on YouTube right now.',
        offline: 'YouTube could not be reached. Check the internet connection and try again.',
      };
  const watchedRef = useRef(false);
  // The quiz button appears only once the story has been watched to the end (or was finished before).
  const [finished, setFinished] = useState(
    () => FINISHED.has(video.id) || watchedVideos(user?.username).has(video.id) || Boolean(localResults(user?.username)[video.id]),
  );
  useEffect(() => {
    if (finished) FINISHED.add(video.id);
  }, [finished, video.id]);
  const [justFinished, setJustFinished] = useState(false);
  const userName = user?.username ?? null;
  // Resume where this person stopped last time (unless they had nearly finished).
  const [resumeAt] = useState(() => {
    const pos = loadActivity(userName).opened.find((o) => o.id === video.id)?.pos ?? 0;
    return pos > 15 && (video.durationSec <= 0 || pos < video.durationSec * 0.92) ? Math.floor(pos) : 0;
  });
  const [showResume, setShowResume] = useState(resumeAt > 0);
  useEffect(() => {
    recordOpen(userName, video.id);
  }, [userName, video.id]);
  const hasTranscriptRef = useRef(true);
  // YouTube's own subtitles stay on unless our transcript is timed (untimed text can't follow the video).
  hasTranscriptRef.current = lines === null || lines.some((l) => l.start >= 0);

  useEffect(() => {
    let alive = true;
    setLines(null);
    loadVideoTranscript(video.id).then((l) => alive && setLines(l));
    return () => {
      alive = false;
    };
  }, [video.id]);

  useEffect(() => {
    if (!video.youtubeId || !holderRef.current) return;
    let alive = true;
    let timer: number | undefined;
    let playing = false;
    let pending = 0; // watch time not yet saved
    let ticks = 0;
    let lastT = 0;
    const flush = () => {
      if (pending > 0 || lastT > 0) recordWatch(userName, video.id, pending, lastT);
      pending = 0;
    };
    const mount = document.createElement('div');
    holderRef.current.appendChild(mount);
    loadYouTubeApi()
      .then((YT) => {
        if (!alive) return;
        playerRef.current = new YT.Player(mount, {
          host: 'https://www.youtube-nocookie.com',
          videoId: video.youtubeId,
          width: '100%',
          height: '100%',
          // Videos without our own transcript turn on YouTube's subtitles instead.
          playerVars: { rel: 0, modestbranding: 1, playsinline: 1, ...(resumeAt ? { start: resumeAt } : {}), cc_load_policy: hasTranscriptRef.current ? 0 : 1, cc_lang_pref: video.language },
          events: {
            onError: () => setError(L.unavailable),
            onStateChange: (e: { data: number }) => {
              playing = e.data === 1;
              if (e.data === 0) {
                setFinished(true); // reached the end
                setJustFinished(true);
                if (!watchedRef.current) {
                  watchedRef.current = true;
                  markWatched(userName, video.id);
                }
              }
            },
          },
        });
        timer = window.setInterval(() => {
          const t = playerRef.current?.getCurrentTime?.();
          if (typeof t === 'number') setTime(t);
          if (typeof t === 'number' && t > 0) lastT = t;
          if (playing) pending += 0.25;
          if (++ticks % 20 === 0) flush(); // save every 5 seconds
          // Counts as watched once 80% of the story has played.
          const d = playerRef.current?.getDuration?.() || video.durationSec;
          if (typeof t === 'number' && d > 0 && t >= d - 1.5) setFinished(true); // the last moments count as the end
          if (!watchedRef.current && typeof t === 'number' && d > 0 && t >= d * 0.8) {
            watchedRef.current = true;
            markWatched(userName, video.id);
          }
        }, 250);
      })
      .catch(() => setError(L.offline));
    return () => {
      alive = false;
      if (timer) window.clearInterval(timer);
      flush();
      try {
        playerRef.current?.destroy?.();
      } catch {
        // already gone
      }
      playerRef.current = null;
      mount.remove();
    };
  }, [video.youtubeId]);

  // TikTok stories: TikTok's embed player, which reports its playback to this page with postMessage.
  useEffect(() => {
    if (video.youtubeId || !video.tiktokId || !holderRef.current) return;
    let pending = 0;
    let lastT = 0;
    let playing = false;
    let heard = false; // the player has reported its time at least once
    let openFor = 0; // seconds this page has been open and visible (backup when the player reports nothing)
    const markDone = () => {
      if (watchedRef.current) return;
      watchedRef.current = true;
      markWatched(userName, video.id);
    };
    const params = new URLSearchParams({ autoplay: '0', music_info: '0', description: '0', rel: '0', native_context_menu: '0', closed_caption: '1' });
    if (resumeAt) params.set('timestamp', String(resumeAt));
    const frame = document.createElement('iframe');
    frame.src = `https://www.tiktok.com/player/v1/${encodeURIComponent(video.tiktokId)}?${params.toString()}`;
    frame.title = video.title;
    frame.allow = 'fullscreen; encrypted-media; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.style.border = '0';
    holderRef.current.appendChild(frame);
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== 'https://www.tiktok.com' || e.source !== frame.contentWindow) return;
      let m: { type?: string; value?: unknown; 'x-tiktok-player'?: boolean } | null = null;
      try {
        m = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      if (!m || typeof m !== 'object') return;
      if (m.type === 'onStateChange') {
        playing = m.value === 1;
        if (m.value === 0) {
          setFinished(true);
          setJustFinished(true);
          markDone();
        }
      } else if (m.type === 'onCurrentTime' && m.value && typeof m.value === 'object') {
        const { currentTime, duration } = m.value as { currentTime?: number; duration?: number };
        if (typeof currentTime !== 'number') return;
        heard = true;
        setTime(currentTime);
        if (currentTime > 0) lastT = currentTime;
        const d = typeof duration === 'number' && duration > 0 ? duration : video.durationSec;
        if (d > 0 && currentTime >= d - 1.5) setFinished(true);
        if (d > 0 && currentTime >= d * 0.8) markDone(); // counts as watched once 80% has played
      } else if (m.type === 'onError') {
        setError(L.unavailable);
      }
    };
    window.addEventListener('message', onMessage);
    let ticks = 0;
    const flush = () => {
      if (pending > 0 || lastT > 0) recordWatch(userName, video.id, pending, lastT);
      pending = 0;
    };
    const timer = window.setInterval(() => {
      const visible = document.visibilityState === 'visible';
      if (heard ? playing : visible) pending += 1;
      if (visible) openFor += 1;
      // If TikTok never reports playback, the story counts once the page has been open for 80% of its length.
      if (!heard && video.durationSec > 0 && openFor >= video.durationSec * 0.8) {
        setFinished(true);
        markDone();
      }
      if (++ticks % 5 === 0) flush();
    }, 1000);
    return () => {
      window.removeEventListener('message', onMessage);
      window.clearInterval(timer);
      flush();
      frame.remove();
    };
  }, [video.tiktokId, video.youtubeId]);

  const activeIndex = (lines ?? []).findIndex((l) => l.start >= 0 && time >= l.start && time < l.end + 0.2);
  // The caption under the video: the line being spoken, kept briefly after it ends so it doesn't flicker.
  let captionIndex = activeIndex;
  if (captionIndex < 0 && lines) {
    for (let i = lines.length - 1; i >= 0; i--) {
      if (lines[i].start >= 0 && lines[i].start <= time) {
        if (time - lines[i].end < 1.5) captionIndex = i;
        break;
      }
    }
  }
  const caption = captionIndex >= 0 && lines ? lines[captionIndex].text : '';
  const timed = Boolean(lines && lines.some((l) => l.start >= 0));
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [activeIndex]);

  function seek(t: number) {
    playerRef.current?.seekTo?.(t, true);
    playerRef.current?.playVideo?.();
  }

  return (
    <div dir={isArabic ? 'rtl' : 'ltr'} lang={video.language} className={`mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8 ${isArabic ? 'font-arabic' : ''}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          {isArabic ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />} {L.back}
        </button>
        <div className="flex flex-wrap items-center gap-2">
        <FavoriteButton username={userName} id={video.id} title={video.title} variant="button" arabic={isArabic} />
        <button
          type="button"
          aria-pressed={largeText}
          onClick={() => setLargeText((v) => !v)}
          className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          {largeText ? L.normal : L.larger}
        </button>
        </div>
      </div>

      <div data-stage>
      <p className="text-xs font-semibold text-[#8B1E24]">
        {L.grade(video.grade)}
        {video.durationSec > 0 ? ` · ${formatDuration(video.durationSec)}` : ''}
        {video.channel ? ` · ${video.channel}` : ''}
      </p>
      <h1 dir={isArabic ? 'rtl' : 'ltr'} className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
        {video.title}
      </h1>

      <div
        className={`mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-black ${
          video.vertical ? 'mx-auto w-full max-w-[min(100%,calc(70vh*9/16))]' : ''
        }`}
      >
        <div
          ref={holderRef}
          data-video-holder
          className={`${video.vertical ? 'aspect-[9/16]' : 'aspect-video'} w-full [&>div]:h-full [&_iframe]:h-full [&_iframe]:w-full`}
        />
        {error && <p className="bg-slate-950 px-4 py-3 text-sm text-amber-200">{error}</p>}
      </div>
      </div>

      {/* Transcript: an orange Liquid Glass card directly under the video (never on top of it). */}
      <section
        aria-label={isArabic ? 'نص القصة' : 'Transcript'}
        dir={isArabic ? 'rtl' : 'ltr'}
        className={`transcript-glass mt-4 ${isArabic ? 'font-arabic text-right' : 'text-left'}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className={`transcript-label text-xs font-semibold uppercase tracking-wider ${isArabic ? 'font-arabic' : 'font-sans'}`}>
            {isArabic ? 'نص القصة' : 'Transcript'}
          </h2>
          {lines && lines.length > 0 && (
            <button type="button" aria-expanded={showAll} onClick={() => setShowAll((v) => !v)} className="transcript-toggle">
              {showAll ? (isArabic ? 'إخفاء النص الكامل' : 'Hide full transcript') : isArabic ? 'عرض النص الكامل' : 'Show full transcript'}
            </button>
          )}
        </div>
        {timed && (
          <div aria-live="polite" className="transcript-now">
            <p
              key={captionIndex}
              className={`caption-in font-semibold ${largeText ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'}`}
            >
              {caption || '\u00a0'}
            </p>
          </div>
        )}
        {lines === null ? (
          <p className="mt-2 text-sm transcript-muted">{L.loading}</p>
        ) : lines.length === 0 ? (
          <p className="mt-2 text-sm transcript-muted">{L.none}</p>
        ) : (
          <AnimatePresence initial={false}>
            {showAll && (
              <m.div
                key="all"
                className="overflow-hidden"
                initial={reduced ? { opacity: 0 } : LITE ? { opacity: 0, y: -6 } : { height: 0, opacity: 0 }}
                animate={reduced ? { opacity: 1 } : LITE ? { opacity: 1, y: 0 } : { height: 'auto', opacity: 1 }}
                exit={reduced || LITE ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: reduced ? 0.15 : 0.45, ease: EASE_IN_SCENE }}
              >
                <p className={`transcript-full mt-3 ${largeText ? 'text-xl leading-loose' : 'text-base leading-relaxed sm:text-lg'}`}>
                  {lines.map((l, i) => (
                    <span key={i}>
                      <button
                        ref={i === activeIndex ? activeRef : undefined}
                        type="button"
                        onClick={() => l.start >= 0 && seek(l.start)}
                        className={`transcript-line ${i === activeIndex ? 'is-active' : ''}`}
                      >
                        {l.text}
                      </button>{' '}
                    </span>
                  ))}
                </p>
              </m.div>
            )}
          </AnimatePresence>
        )}
      </section>

      {showResume && (
        <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm text-sky-950">
          <span>
            {isArabic ? 'تابعتَ من حيث توقّفت' : 'Continuing from where you stopped'} ({formatDuration(resumeAt)}).
          </span>
          <button
            type="button"
            onClick={() => {
              seek(0);
              setShowResume(false);
            }}
            className="font-semibold text-sky-800 underline underline-offset-2"
          >
            {isArabic ? 'ابدأ من البداية' : 'Start over'}
          </button>
        </p>
      )}

      {video.hasQuiz && onOpenQuiz && (
        finished ? (
          <section role="status" aria-live="polite" className={`quiz-gate ${justFinished ? 'is-new' : ''}`}>
            <div className="quiz-gate-text">
              <p dir="ltr" lang="en">💡 Make sure you understand the story first. You can watch it again as many times as you like.</p>
              <p dir="rtl" lang="ar" className="font-arabic">💡 تأكّد أنك فهمت القصة قبل الاختبار. يمكنك مشاهدتها أكثر من مرّة.</p>
            </div>
            <div className="quiz-gate-actions">
              <button type="button" className="quiz-gate-again" onClick={() => { seek(0); setJustFinished(false); }}>
                ↻ {isArabic ? 'شاهد مرة أخرى' : 'Watch again'}
              </button>
              <button type="button" className="quiz-gate-go" onClick={onOpenQuiz}>
                📝 {isArabic ? 'ابدأ الاختبار' : 'Take the quiz'}
              </button>
            </div>
          </section>
        ) : (
          <p className="quiz-locked">
            <span dir="ltr" lang="en">🔒 The quiz opens when the story ends.</span>
            <span dir="rtl" lang="ar" className="font-arabic">يُفتح الاختبار عند انتهاء القصة.</span>
          </p>
        )
      )}

      {nav}
    </div>
  );
}
