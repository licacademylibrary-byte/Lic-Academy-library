import { useEffect, useState } from 'react';
import type { StoryLanguage } from '../types';

interface StoryCoverArtProps {
  motif: string;
  grade: number;
  language: StoryLanguage;
  title?: string;
  coverImageUrl?: string | null;
  size?: 'card' | 'showcase';
}

const COVER_PALETTES: Record<string, { top: string; bottom: string; gold: string; crest: string }> = {
  sparrow: { top: '#1E3A8A', bottom: '#0F172A', gold: '#FDE68A', crest: '#60A5FA' },
  garden: { top: '#065F46', bottom: '#022C22', gold: '#FEF08A', crest: '#34D399' },
  palette: { top: '#8B1E24', bottom: '#450A0A', gold: '#FDE68A', crest: '#FDA4AF' },
  book: { top: '#1E3A5F', bottom: '#0F172A', gold: '#FCD34D', crest: '#93C5FD' },
  compass: { top: '#115E59', bottom: '#042F2E', gold: '#FDE68A', crest: '#5EEAD4' },
  cedar: { top: '#14532D', bottom: '#052E16', gold: '#FEF08A', crest: '#86EFAC' },
  lantern: { top: '#7C2D12', bottom: '#431407', gold: '#FDE047', crest: '#FDBA74' },
  bridge: { top: '#1D4ED8', bottom: '#1E293B', gold: '#FEF08A', crest: '#93C5FD' },
  stars: { top: '#312E81', bottom: '#0F172A', gold: '#FEF08A', crest: '#C7D2FE' },
  architecture: { top: '#8B1E24', bottom: '#3B0712', gold: '#FDE68A', crest: '#FBCFE8' },
};

export function StoryCoverArt({
  motif,
  grade,
  language,
  title,
  coverImageUrl,
  size = 'card',
}: StoryCoverArtProps) {
  // Remember WHICH picture loaded or failed: a cached cover can finish loading before a reset would run.
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const imgLoaded = Boolean(coverImageUrl) && loadedUrl === coverImageUrl;
  const imgFailed = Boolean(coverImageUrl) && failedUrl === coverImageUrl;
  const markIfComplete = (img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth > 0 && coverImageUrl) setLoadedUrl(coverImageUrl);
  };
  const palette = COVER_PALETTES[motif] || COVER_PALETTES.book;
  const isArabic = language === 'ar';

  const showImage = Boolean(coverImageUrl) && !imgFailed;
  const showDrawn = !showImage || !imgLoaded; // drawn cover stays visible while the painted one loads

  const aspectClass =
    size === 'showcase'
      ? 'aspect-[3/4] w-full max-w-[300px] sm:max-w-[340px]'
      : 'aspect-[3/4] w-full';

  return (
    <div className={`book-cover-3d relative overflow-hidden bg-slate-900 ${aspectClass}`}>
      {showImage && (
        <img
          src={coverImageUrl as string}
          alt={title || `Grade ${grade} Storybook Cover`}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          ref={markIfComplete}
          onLoad={() => setLoadedUrl(coverImageUrl ?? null)}
          onError={() => setFailedUrl(coverImageUrl ?? null)}
          className={`absolute inset-0 z-[1] h-full w-full object-cover object-center select-none transition-[opacity,transform] duration-700 group-hover:scale-[1.03] ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
      {showDrawn && (
        <div
          className="relative flex h-full w-full flex-col justify-between p-5"
          style={{
            background: `linear-gradient(155deg, ${palette.top} 0%, ${palette.bottom} 100%)`,
          }}
        >
          {/* Inner gold foil frame */}
          <div
            className="pointer-events-none absolute inset-3 rounded border"
            style={{ borderColor: `${palette.gold}44` }}
          />

          <div className="relative z-10 flex items-center justify-between text-[10px] font-semibold tracking-wider uppercase text-white/80">
            <span>LIC Adam Academy</span>
            <span className="font-mono tabular-nums">G{grade}</span>
          </div>

          <div className="relative z-10 my-auto flex items-center justify-center">
            <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none" aria-hidden="true">
              <circle cx="60" cy="60" r="48" fill="#FFFFFF" fillOpacity="0.1" stroke={palette.gold} strokeWidth="1.5" />
              <circle cx="60" cy="60" r="36" stroke={palette.crest} strokeWidth="1" strokeDasharray="3 4" />
              <path
                d="M35 46 C45 40, 56 43, 60 50 C64 43, 75 40, 85 46 V76 C75 70, 64 73, 60 80 C56 73, 45 70, 35 76 Z"
                fill={palette.gold}
                fillOpacity="0.22"
                stroke={palette.gold}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M60 50 V80" stroke={palette.gold} strokeWidth="1.75" />
            </svg>
          </div>

          <div
            dir={isArabic ? 'rtl' : 'ltr'}
            className={`relative z-10 ${isArabic ? 'font-arabic text-right' : 'text-left'}`}
          >
            <p className="line-clamp-2 font-display text-sm font-bold leading-snug text-white">
              {title || 'Storybook'}
            </p>
          </div>
        </div>
      )}

      {/* Subtle hardcover book spine sheen along left edge */}
      <div className="book-spine-sheen pointer-events-none absolute inset-y-0 left-0 w-7" />

      {/* Crisp title & bottom gradient band on photographic covers for bookstore readability */}
      {showImage && imgLoaded && title && size === 'card' && (
        <div
          dir={isArabic ? 'rtl' : 'ltr'}
          className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent px-4 pb-3.5 pt-10 ${
            isArabic ? 'font-arabic text-right' : 'text-left'
          }`}
        >
          <p className="line-clamp-2 text-sm font-bold leading-snug text-white drop-shadow-sm">
            {title}
          </p>
        </div>
      )}
    </div>
  );
}
