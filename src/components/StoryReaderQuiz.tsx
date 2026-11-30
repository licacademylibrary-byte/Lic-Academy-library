import {
  ArrowLeft,
  Award,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Home,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../api';
import { narrationUrlFor } from '../narration';
import type {
  StoryLanguage,
  StoryWithQuiz,
  StudentProfileData,
  UserAccount,
} from '../types';
import { StoryCoverArt } from './StoryCoverArt';
import { StorySceneIllustration } from './StorySceneIllustration';
import { PageVideo } from './PageVideo';
import { pageVideoFor } from '../pageVideos';

interface StoryReaderQuizProps {
  storyId: number;
  user: UserAccount | null;
  token: string | null;
  onBack: () => void;
  onOpenAuth: () => void;
  onProgressSaved: (profile: StudentProfileData) => void;
}

function splitSentences(text: string): string[] {
  const parts = text
    .split(/(?<=[.!?؟])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [text];
}

export function StoryReaderQuiz({
  storyId,
  user,
  token,
  onBack,
  onOpenAuth,
  onProgressSaved,
}: StoryReaderQuizProps) {
  const prefersReducedMotion = useReducedMotion();

  const [story, setStory] = useState<StoryWithQuiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 'cover' -> 'read' (full-screen book) -> 'quiz' -> 'summary'
  const [stage, setStage] = useState<'cover' | 'read' | 'quiz' | 'summary'>('cover');
  const [pageIndex, setPageIndex] = useState(0); // 0..5
  const [turnDirection, setTurnDirection] = useState<1 | -1>(1);
  const [readingLanguage, setReadingLanguage] = useState<StoryLanguage>('en');
  const [largeText, setLargeText] = useState(false);

  // Audio playback state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioAbortRef = useRef<AbortController | null>(null);
  const audioObjectUrlRef = useRef<string | null>(null);
  const [audioLoading, setAudioLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0); // 0..1
  const [audioError, setAudioError] = useState<string | null>(null);

  // Quiz state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checkedCurrent, setCheckedCurrent] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [savedScore, setSavedScore] = useState<{
    score: number;
    total: number;
    percentage: number;
    saved: boolean;
  } | null>(null);

  // Browser read-aloud (used when the server voice is unavailable, e.g. in the web version)
  const browserSpeechRef = useRef(false);

  const stopAudio = useCallback(() => {
    if (browserSpeechRef.current) {
      browserSpeechRef.current = false;
      try {
        window.speechSynthesis?.cancel();
      } catch {
        // speech not available
      }
    }
    if (audioAbortRef.current) {
      audioAbortRef.current.abort();
      audioAbortRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.src = '';
      audioRef.current = null;
    }
    if (audioObjectUrlRef.current) {
      URL.revokeObjectURL(audioObjectUrlRef.current);
      audioObjectUrlRef.current = null;
    }
    setIsPlaying(false);
    setAudioLoading(false);
    setAudioProgress(0);
  }, []);

  useEffect(() => {
    let active = true;
    stopAudio();
    setLoading(true);
    setError(null);
    setStage('cover');
    setPageIndex(0);
    setTurnDirection(1);
    setCurrentIndex(0);
    setSelectedOption(null);
    setCheckedCurrent(false);
    setAnswers([]);
    setSavedScore(null);
    setAudioError(null);

    api
      .getStory(storyId, token)
      .then((res) => {
        if (active) {
          setStory(res.story);
          setReadingLanguage(res.story.language);
          if (res.story.grade <= 3) setLargeText(true);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load story');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      stopAudio();
    };
  }, [storyId, stopAudio]);

  // Ensure turning pages, switching language/voice, or leaving reader immediately halts narration
  useEffect(() => {
    stopAudio();
    setAudioError(null);
  }, [pageIndex, readingLanguage, stage, stopAudio]);

  const pages = story?.pages ?? [];
  const activePage = pages[pageIndex] ?? null;

  // A page with its own video shows the video (with its transcript) instead of the picture.
  const [pageVideo, setPageVideo] = useState<{ videoUrl: string; transcriptUrl: string } | null>(null);
  const storyIdForVideo = story?.id ?? null;
  const pageNumberForVideo = activePage?.pageNumber ?? null;
  useEffect(() => {
    let alive = true;
    setPageVideo(null);
    if (storyIdForVideo === null || pageNumberForVideo === null) return;
    pageVideoFor(storyIdForVideo, pageNumberForVideo).then((v) => alive && setPageVideo(v));
    return () => {
      alive = false;
    };
  }, [storyIdForVideo, pageNumberForVideo]);

  // Warm up the next two page illustrations while the child reads this one (they are painted once, then cached)
  useEffect(() => {
    const upcoming = pages.slice(pageIndex + 1, pageIndex + 3).map((p) => p.imageUrl).filter(Boolean) as string[];
    const loaders = upcoming.map((url) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
      return img;
    });
    return () => {
      loaders.forEach((img) => {
        img.src = '';
      });
    };
  }, [pages, pageIndex]);

  const activeText = useMemo(() => {
    if (!activePage) return '';
    return readingLanguage === 'ar'
      ? activePage.textAr || activePage.textEn
      : activePage.textEn || activePage.textAr;
  }, [activePage, readingLanguage]);

  const sentences = useMemo(() => splitSentences(activeText), [activeText]);

  const activeSentenceIndex = useMemo(() => {
    if (!isPlaying && audioProgress === 0) return -1;
    if (sentences.length <= 1) return 0;
    const totalChars = sentences.reduce((sum, s) => sum + s.length, 0) || 1;
    let accum = 0;
    for (let i = 0; i < sentences.length; i++) {
      accum += sentences[i].length / totalChars;
      if (audioProgress <= accum || i === sentences.length - 1) {
        return i;
      }
    }
    return 0;
  }, [isPlaying, audioProgress, sentences]);

  const loadAndPlayAudio = useCallback(
    async (forceReplay = false) => {
      if (!story || !activePage) return;

      // Pause / resume the browser voice
      if (!forceReplay && browserSpeechRef.current && window.speechSynthesis) {
        if (isPlaying) {
          window.speechSynthesis.pause();
          setIsPlaying(false);
        } else {
          window.speechSynthesis.resume();
          setIsPlaying(true);
        }
        return;
      }

      // Resume if paused on same loaded clip
      if (!forceReplay && audioRef.current && audioRef.current.src) {
        if (isPlaying) {
          audioRef.current.pause();
          setIsPlaying(false);
          return;
        }
        try {
          await audioRef.current.play();
          setIsPlaying(true);
          return;
        } catch {
          // Reload fresh below
        }
      }

      stopAudio();
      setAudioError(null);
      setAudioLoading(true);

      const speakWithBrowser = (): boolean => {
        const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
        if (!synth || typeof SpeechSynthesisUtterance === 'undefined' || !activeText) return false;
        const lang = readingLanguage === 'ar' ? 'ar' : 'en';
        const voices = synth.getVoices();
        const voice =
          voices.find((v) => v.lang.toLowerCase().startsWith(lang === 'ar' ? 'ar-lb' : 'en-gb')) ||
          voices.find((v) => v.lang.toLowerCase().startsWith(lang));
        if (lang === 'ar' && voices.length > 0 && !voice) {
          setAudioError('This device has no Arabic reading voice. Add one in your phone or computer language settings.');
          return true;
        }
        synth.cancel();
        const utter = new SpeechSynthesisUtterance(activeText);
        utter.lang = voice?.lang || (lang === 'ar' ? 'ar-SA' : 'en-US');
        if (voice) utter.voice = voice;
        utter.rate = 0.9;
        utter.onboundary = (e) => setAudioProgress(Math.min(1, (e.charIndex + 1) / activeText.length));
        utter.onend = () => {
          if (!browserSpeechRef.current) return;
          browserSpeechRef.current = false;
          setIsPlaying(false);
          setAudioProgress(0);
        };
        utter.onerror = () => {
          if (!browserSpeechRef.current) return;
          browserSpeechRef.current = false;
          setIsPlaying(false);
        };
        browserSpeechRef.current = true;
        synth.speak(utter);
        setIsPlaying(true);
        setAudioProgress(0.01);
        return true;
      };

      // 1) A recorded narration for this page, when one exists.
      const recordingUrl = await narrationUrlFor(story.id, activePage.pageNumber, readingLanguage);
      if (recordingUrl) {
        const audio = new Audio(recordingUrl);
        audioRef.current = audio;
        audio.ontimeupdate = () => {
          if (audio.duration > 0) setAudioProgress(audio.currentTime / audio.duration);
        };
        audio.onended = () => {
          setIsPlaying(false);
          setAudioProgress(0);
        };
        try {
          await audio.play();
          if (audioRef.current === audio) setIsPlaying(true);
          setAudioLoading(false);
          return;
        } catch {
          // Could not play the recording (blocked or failed to load): fall back to the device voice below.
          if (audioRef.current === audio) audioRef.current = null;
        }
      }

      // 2) Otherwise read aloud with the device's own voice (no online voice service is used).
      if (!speakWithBrowser()) setAudioError('Read-aloud is not available in this browser.');
      setAudioLoading(false);
    },
    [story, activePage, activeText, readingLanguage, isPlaying, stopAudio]
  );

  function goToPage(nextIndex: number) {
    if (nextIndex < 0 || nextIndex >= pages.length) return;
    setTurnDirection(nextIndex > pageIndex ? 1 : -1);
    setPageIndex(nextIndex);
  }

  function handleNextAction() {
    if (pageIndex + 1 < pages.length) {
      goToPage(pageIndex + 1);
    } else if (story && story.questions.length > 0) {
      stopAudio();
      handleRetake();
    }
  }

  function handleRetake() {
    stopAudio();
    setStage('quiz');
    setCurrentIndex(0);
    setSelectedOption(null);
    setCheckedCurrent(false);
    setAnswers([]);
    setSavedScore(null);
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="h-96 animate-pulse rounded-2xl border border-slate-200 bg-white" />
      </div>
    );
  }

  if (error || !story) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-sm font-medium text-red-800">{error || 'Story not found'}</p>
          <button
            type="button"
            onClick={onBack}
            className="mt-4 min-h-[44px] rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
          >
            Back to Library
          </button>
        </div>
      </div>
    );
  }

  const isBookRtl = readingLanguage === 'ar';
  const quizIsArabic = story.language === 'ar';
  const questions = story.questions;
  const activeQuestion = questions[currentIndex];
  const displayTitle = readingLanguage === 'ar' ? story.titleAr : story.titleEn;
  const displaySummary = readingLanguage === 'ar' ? story.summaryAr : story.summaryEn;
  const displayMoral = readingLanguage === 'ar' ? story.moralAr : story.moralEn;

  function handleCheckAnswer() {
    if (selectedOption === null) return;
    setCheckedCurrent(true);
  }

  async function handleAdvanceQuestion() {
    if (selectedOption === null || !story) return;
    const nextAnswers = [...answers, selectedOption];
    setAnswers(nextAnswers);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setCheckedCurrent(false);
      return;
    }

    const localScore = questions.reduce(
      (sum, q, idx) => sum + (nextAnswers[idx] === q.correctIndex ? 1 : 0),
      0
    );
    const localTotal = questions.length;
    const localPct = localTotal > 0 ? Math.round((localScore / localTotal) * 100) : 0;

    if (user && token) {
      setSubmitting(true);
      try {
        const res = await api.submitQuizProgress(token, {
          storyId: story.id,
          answers: nextAnswers,
        });
        setSavedScore({
          score: res.quizScore,
          total: res.quizTotal,
          percentage: res.percentage,
          saved: true,
        });
        onProgressSaved(res.profile);
      } catch {
        setSavedScore({
          score: localScore,
          total: localTotal,
          percentage: localPct,
          saved: false,
        });
      } finally {
        setSubmitting(false);
        setStage('summary');
      }
    } else {
      setSavedScore({
        score: localScore,
        total: localTotal,
        percentage: localPct,
        saved: false,
      });
      setStage('summary');
    }
  }

  // STAGE 1: FULL-SCREEN INTERACTIVE BOOK READER
  if (stage === 'read' && activePage) {
    const progressPct = ((pageIndex + 1) / Math.max(1, pages.length)) * 100;

    return (
      <div
        className="fixed inset-0 z-50 flex flex-col bg-[#0B1120] text-white"
        role="region"
        aria-label="Interactive Illustrated Book Reader"
      >
        {/* Top Reader Control Strip */}
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-slate-950/90 px-3 py-2.5 sm:px-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                stopAudio();
                onBack();
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15 transition-colors"
            >
              <Home className="h-4 w-4" />
              <span className="hidden sm:inline">Library</span>
            </button>

            <button
              type="button"
              onClick={() => setStage('cover')}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/15 transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Cover</span>
            </button>

            <div className="hidden lg:block max-w-[260px] truncate text-xs font-semibold text-slate-200">
              {displayTitle}
            </div>
          </div>

          {/* Bilingual Narration & Text Controls */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Language Selector */}
            <div className="inline-flex rounded-lg border border-white/15 bg-white/5 p-0.5">
              <button
                type="button"
                onClick={() => setReadingLanguage('en')}
                className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  readingLanguage === 'en'
                    ? 'bg-[#2B5D8F] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setReadingLanguage('ar')}
                className={`font-arabic min-h-[34px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  readingLanguage === 'ar'
                    ? 'bg-[#137347] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                عربي
              </button>
            </div>

            {/* Play / Pause Voice Button (video pages use the video's own sound) */}
            <button
              type="button"
              disabled={audioLoading || Boolean(pageVideo)}
              onClick={() => loadAndPlayAudio(false)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#8B1E24] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#a1242b] disabled:opacity-70 transition-colors"
            >
              {audioLoading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
              <span>{audioLoading ? 'Loading...' : isPlaying ? 'Pause' : 'Listen'}</span>
            </button>

            {/* Replay Voice Button */}
            <button
              type="button"
              disabled={audioLoading}
              onClick={() => loadAndPlayAudio(true)}
              aria-label="Replay page narration"
              title="Replay narration"
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-white/15 bg-white/5 px-2.5 text-xs font-semibold text-slate-200 hover:bg-white/15 disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            {/* Text Size Toggle */}
            <button
              type="button"
              onClick={() => setLargeText((v) => !v)}
              aria-label="Toggle large story text"
              className={`min-h-[38px] rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
                largeText
                  ? 'border-amber-400/60 bg-amber-400/20 text-amber-200'
                  : 'border-white/15 bg-white/5 text-slate-300'
              }`}
            >
              A+
            </button>
          </div>
        </header>

        {/* Read-aloud error message */}
        {audioError && (
          <div className="bg-amber-950/90 border-b border-amber-500/30 px-4 py-2 text-center text-xs text-amber-200">
            <span className="inline-flex items-center gap-1.5">
              <Volume2 className="h-3.5 w-3.5 shrink-0" />
              <span>{audioError}</span>
            </span>
          </div>
        )}

        {/* Center Physical Book Page Stage */}
        <main className="book-stage-perspective relative flex flex-1 items-center justify-center overflow-hidden p-2 sm:p-5 lg:p-6">
          <AnimatePresence mode="wait" custom={turnDirection}>
            <motion.div
              key={`${story.id}-${activePage.pageNumber}`}
              custom={turnDirection}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      rotateY: turnDirection * (isBookRtl ? -24 : 24),
                      scale: 0.97,
                    }
              }
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      rotateY: turnDirection * (isBookRtl ? 20 : -20),
                      scale: 0.97,
                    }
              }
              transition={{ duration: prefersReducedMotion ? 0.05 : 0.36, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: isBookRtl ? 'right center' : 'left center' }}
              className="relative h-full w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl"
            >
              {/* Page video with its transcript underneath, or the full-page illustration */}
              {pageVideo ? (
                <PageVideo
                  videoUrl={pageVideo.videoUrl}
                  transcriptUrl={pageVideo.transcriptUrl}
                  title={`${displayTitle} — ${activePage.pageNumber}`}
                  largeText={largeText}
                  onPlay={stopAudio}
                />
              ) : (
                <StorySceneIllustration
                  page={activePage}
                  storyTitle={displayTitle}
                  coverMotif={story.coverMotif}
                  className="h-full w-full"
                />
              )}

              {/* Subtle Top Page Corner Indicator */}
              <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="rounded-md bg-slate-950/55 px-2.5 py-1 font-mono text-[11px] font-semibold text-white/90 backdrop-blur-sm tabular-nums">
                  {isBookRtl
                    ? `صفحة ${activePage.pageNumber} / ${pages.length}`
                    : `Page ${activePage.pageNumber} / ${pages.length}`}
                </span>
                {isPlaying && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-500/90 px-2.5 py-1 text-[11px] font-semibold text-slate-950">
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>{isBookRtl ? 'جارٍ السرد' : 'Narrating'}</span>
                  </span>
                )}
              </div>

              {/* Real HTML/CSS Story Text Overlay (never baked into image); video pages show their transcript instead */}
              {!pageVideo && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/75 to-transparent px-3 pb-3 pt-16 sm:px-6 sm:pb-6 sm:pt-24">
                <div
                  dir={isBookRtl ? 'rtl' : 'ltr'}
                  className={`pointer-events-auto mx-auto max-w-3xl rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3.5 backdrop-blur-md sm:px-6 sm:py-4 ${
                    isBookRtl ? 'font-arabic text-right' : 'text-left'
                  }`}
                >
                  <p
                    className={`font-medium tracking-wide text-white ${
                      largeText
                        ? 'text-base sm:text-xl lg:text-2xl leading-relaxed'
                        : 'fluid-story-caption'
                    }`}
                  >
                    {sentences.map((sentence, idx) => {
                      const highlighted = idx === activeSentenceIndex;
                      return (
                        <span
                          key={idx}
                          className={`transition-colors duration-200 ${
                            highlighted
                              ? 'rounded bg-amber-300/30 px-1 text-amber-100 underline decoration-amber-300/70 decoration-2 underline-offset-4'
                              : ''
                          }`}
                        >
                          {sentence}
                          {idx < sentences.length - 1 ? ' ' : ''}
                        </span>
                      );
                    })}
                  </p>
                </div>
              </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Book Navigation Bar */}
        <footer className="border-t border-white/10 bg-slate-950/95 px-3 py-3 sm:px-6">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
            <button
              type="button"
              disabled={pageIndex <= 0}
              onClick={() => goToPage(pageIndex - 1)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/15 disabled:opacity-35 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>{isBookRtl ? 'السابق' : 'Previous'}</span>
            </button>

            {/* Page Indicator + Visual 6-Step Progress */}
            <div className="flex flex-1 flex-col items-center gap-1.5 max-w-md px-2">
              <div className="flex items-center gap-1.5 sm:gap-2">
                {pages.map((p, idx) => (
                  <button
                    key={p.pageNumber}
                    type="button"
                    aria-label={`Go to page ${p.pageNumber}`}
                    onClick={() => goToPage(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === pageIndex
                        ? 'w-7 bg-amber-400'
                        : idx < pageIndex
                          ? 'w-2.5 bg-emerald-400/80 hover:bg-emerald-300'
                          : 'w-2.5 bg-white/25 hover:bg-white/45'
                    }`}
                  />
                ))}
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-amber-400 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {pageIndex + 1 < pages.length ? (
              <button
                type="button"
                onClick={handleNextAction}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-white px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold text-slate-950 hover:bg-amber-100 transition-colors"
              >
                <span>{isBookRtl ? 'التالي' : 'Next'}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNextAction}
                disabled={questions.length === 0}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#137347] px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#178a56] disabled:opacity-50 transition-colors"
              >
                <BookOpenCheck className="h-4 w-4" />
                <span>{isBookRtl ? 'ابدأ الاختبار' : 'Take Quiz'}</span>
              </button>
            )}
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Top Reader Controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Library</span>
        </button>

        <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setStage('cover')}
            className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
              stage === 'cover' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Book Cover
          </button>
          <button
            type="button"
            onClick={() => {
              setPageIndex(0);
              setStage('read');
            }}
            className="min-h-[36px] rounded-md px-3 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            Read Story
          </button>
          <button
            type="button"
            onClick={() => {
              if (stage === 'cover') handleRetake();
            }}
            disabled={questions.length === 0}
            className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-semibold transition-colors disabled:opacity-50 ${
              stage === 'quiz' || stage === 'summary'
                ? 'bg-[#8B1E24] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Quiz ({questions.length})
          </button>
        </div>
      </div>

      {/* STAGE 0: ILLUSTRATED COVER SHOWCASE */}
      {stage === 'cover' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="flex justify-center md:col-span-5">
              <StoryCoverArt
                motif={story.coverMotif}
                grade={story.grade}
                language={readingLanguage}
                title={displayTitle}
                coverImageUrl={story.coverImageUrl}
                size="showcase"
              />
            </div>

            <div
              dir={isBookRtl ? 'rtl' : 'ltr'}
              className={`md:col-span-7 ${isBookRtl ? 'font-arabic text-right' : ''}`}
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-[#8B1E24]">
                  {isBookRtl ? `الصف ${story.grade}` : `Grade ${story.grade}`}
                </span>
                <span aria-hidden="true">·</span>
                <span>{story.theme}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {isBookRtl ? '٦ صفحات مصوّرة' : `${pages.length} illustrated pages`}
                </span>
              </div>

              <h1
                className={`mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance] ${
                  isBookRtl ? 'font-arabic leading-snug' : 'font-display'
                }`}
              >
                {displayTitle}
              </h1>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                {displaySummary}
              </p>

              <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8F9FB] p-4">
                <p className="text-xs font-semibold text-[#137347]">
                  {isBookRtl ? 'رسالة القصة' : 'Story Takeaway'}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-800">{displayMoral}</p>
              </div>

              {/* Language selector before opening */}
              <div dir="ltr" className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">Narration &amp; Text:</span>
                <button
                  type="button"
                  onClick={() => setReadingLanguage('en')}
                  className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    readingLanguage === 'en'
                      ? 'border-[#2B5D8F] bg-[#2B5D8F] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setReadingLanguage('ar')}
                  className={`font-arabic min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    readingLanguage === 'ar'
                      ? 'border-[#137347] bg-[#137347] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  العربية الفصحى
                </button>
              </div>

              <div dir="ltr" className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPageIndex(0);
                    setStage('read');
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#8B1E24] px-6 py-3 text-sm font-bold text-white hover:bg-[#73171C] transition-colors shadow-sm"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>{isBookRtl ? 'اقرأ القصة · Read Story' : 'Read Story'}</span>
                </button>

                {questions.length > 0 && (
                  <button
                    type="button"
                    onClick={handleRetake}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                  >
                    <BookOpenCheck className="h-4 w-4" />
                    <span>Comprehension Quiz ({questions.length})</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* STAGE 2: INTERACTIVE QUIZ */}
      {stage === 'quiz' && activeQuestion && (
        <section
          dir={quizIsArabic ? 'rtl' : 'ltr'}
          className={`rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 ${
            quizIsArabic ? 'font-arabic text-right' : ''
          }`}
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
              {quizIsArabic
                ? `السؤال ${currentIndex + 1} من ${questions.length}`
                : `Question ${currentIndex + 1} of ${questions.length}`}
            </span>
            <span className="text-xs font-semibold text-slate-700">{story.title}</span>
          </div>

          <div className="mb-8 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full bg-[#8B1E24] transition-all duration-200"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          <h2
            className={`text-xl font-bold text-slate-900 sm:text-2xl ${
              quizIsArabic ? 'font-arabic leading-relaxed' : 'font-display'
            }`}
          >
            {activeQuestion.prompt}
          </h2>

          <div className="mt-6 space-y-3">
            {activeQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectChoice = idx === activeQuestion.correctIndex;

              let stateClasses =
                'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50';
              if (checkedCurrent) {
                if (isCorrectChoice) {
                  stateClasses = 'border-[#137347] bg-emerald-50/70 text-slate-900';
                } else if (isSelected && !isCorrectChoice) {
                  stateClasses = 'border-red-300 bg-red-50/70 text-slate-900';
                } else {
                  stateClasses = 'border-slate-200 bg-white text-slate-500';
                }
              } else if (isSelected) {
                stateClasses = 'border-[#8B1E24] bg-[#8B1E24]/5 text-slate-900';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={checkedCurrent}
                  onClick={() => setSelectedOption(idx)}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors min-h-[48px] ${
                    quizIsArabic ? 'text-right' : ''
                  } ${stateClasses}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-mono font-semibold ${
                        isSelected
                          ? 'border-[#8B1E24] bg-[#8B1E24] text-white'
                          : 'border-slate-300 bg-slate-50 text-slate-600'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm font-medium sm:text-base">{opt}</span>
                  </div>

                  {checkedCurrent && isCorrectChoice && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#137347] shrink-0">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{quizIsArabic ? 'صحيح' : 'Correct'}</span>
                    </span>
                  )}
                  {checkedCurrent && isSelected && !isCorrectChoice && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                      <XCircle className="h-4 w-4" />
                      <span>{quizIsArabic ? 'غير صحيح' : 'Incorrect'}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {checkedCurrent && activeQuestion.explanation && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8F9FB] p-4">
              <p className="text-xs font-semibold text-slate-700">
                {quizIsArabic ? 'التوضيح' : 'Comprehension Note'}
              </p>
              <p className="mt-1 text-sm text-slate-700">{activeQuestion.explanation}</p>
            </div>
          )}

          <div
            dir="ltr"
            className="mt-8 flex items-center justify-between gap-4 border-t border-slate-200 pt-6"
          >
            <button
              type="button"
              onClick={() => {
                setPageIndex(0);
                setStage('read');
              }}
              className="min-h-[42px] text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              Re-read Storybook
            </button>

            {!checkedCurrent ? (
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleCheckAnswer}
                className="min-h-[44px] rounded-lg bg-[#8B1E24] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#73171C] disabled:opacity-40 transition-colors"
              >
                Check Answer
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={handleAdvanceQuestion}
                className="min-h-[44px] rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60 transition-colors"
              >
                {submitting
                  ? 'Saving Score...'
                  : currentIndex + 1 < questions.length
                    ? 'Next Question'
                    : 'Finish & See Score'}
              </button>
            )}
          </div>
        </section>
      )}

      {/* STAGE 3: QUIZ SUMMARY */}
      {stage === 'summary' && savedScore && (
        <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-[#137347]">
            <Award className="h-7 w-7" />
          </div>

          <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Quiz Complete
          </h2>
          <p className="mt-1 text-sm text-slate-600">{story.title}</p>

          <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-[#F8F9FB] p-5">
            <div>
              <p className="text-xs font-medium text-slate-500">Score</p>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {savedScore.score} / {savedScore.total}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Accuracy</p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#137347] tabular-nums">
                {savedScore.percentage}%
              </p>
            </div>
          </div>

          {savedScore.saved ? (
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#137347]">
              <Sparkles className="h-4 w-4" />
              <span>Progress recorded to your student profile and achievements updated.</span>
            </p>
          ) : (
            <div className="mx-auto mt-5 max-w-md rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-600">
                Sign in with your academy username and password to save reading history and unlock
                achievements.
              </p>
              {!user && (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="mt-3 min-h-[40px] rounded-lg bg-[#8B1E24] px-4 py-2 text-xs font-semibold text-white hover:bg-[#73171C]"
                >
                  Sign In to Save Progress
                </button>
              )}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setPageIndex(0);
                setStage('read');
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Read Book Again</span>
            </button>
            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Retake Quiz</span>
            </button>
            <button
              type="button"
              onClick={onBack}
              className="min-h-[42px] rounded-lg bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-[#8B1E24] transition-colors"
            >
              Back to Library
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
