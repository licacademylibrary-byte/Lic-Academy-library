import { useEffect, useRef, useState } from 'react';
import { loadTranscript, type PageTranscript } from '../pageVideos';

interface PageVideoProps {
  videoUrl: string;
  transcriptUrl: string;
  title: string;
  largeText: boolean;
  onPlay?: () => void;
}

/** A page's video with its transcript underneath: the spoken line is highlighted, and tapping a line jumps to it. */
export function PageVideo({ videoUrl, transcriptUrl, title, largeText, onPlay }: PageVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const activeRef = useRef<HTMLButtonElement | null>(null);
  const [transcript, setTranscript] = useState<PageTranscript | null>(null);
  const [time, setTime] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    setTranscript(null);
    setTime(0);
    setFailed(false);
    loadTranscript(transcriptUrl).then((t) => alive && setTranscript(t));
    return () => {
      alive = false;
    };
  }, [transcriptUrl]);

  const segments = transcript?.segments ?? [];
  const activeIndex = segments.findIndex((s) => time >= s.start && time < s.end + 0.15);
  const isArabic = transcript?.language === 'ar';

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [activeIndex]);

  function seek(t: number) {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = t + 0.01;
    v.play().catch(() => undefined);
  }

  return (
    <div className="flex h-full w-full flex-col bg-black">
      <div className="relative min-h-0 flex-1">
        {failed ? (
          <p className="flex h-full items-center justify-center px-6 text-center text-sm text-white/70">
            This video could not be played on this device.
          </p>
        ) : (
          <video
            ref={videoRef}
            key={videoUrl}
            src={videoUrl}
            controls
            playsInline
            preload="metadata"
            aria-label={title}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onPlay={onPlay}
            onError={() => setFailed(true)}
            className="h-full w-full object-contain"
          />
        )}
      </div>

      {/* Transcript under the video */}
      <div
        dir={isArabic ? 'rtl' : 'ltr'}
        className={`max-h-[34%] shrink-0 overflow-y-auto border-t border-white/10 bg-slate-950 px-4 py-3 sm:px-6 sm:py-4 ${
          isArabic ? 'font-arabic text-right' : 'text-left'
        }`}
        aria-label="Video transcript"
      >
        {segments.length === 0 ? (
          <p className="text-sm text-white/60">{transcript ? 'No speech in this video.' : 'Loading transcript…'}</p>
        ) : (
          <p className={`text-white ${largeText ? 'text-base sm:text-xl leading-relaxed' : 'text-sm sm:text-base leading-relaxed'}`}>
            {segments.map((s, i) => (
              <span key={i}>
              <button
                ref={i === activeIndex ? activeRef : undefined}
                type="button"
                onClick={() => seek(s.start)}
                className={`inline rounded px-0.5 text-start transition-colors ${
                  i === activeIndex
                    ? 'bg-amber-300/30 text-amber-100 underline decoration-amber-300/70 decoration-2 underline-offset-4'
                    : 'hover:bg-white/10'
                }`}
              >
                {s.text}
              </button>{' '}
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}
