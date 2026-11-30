import { useEffect, useState } from 'react';
import type { StoryPage, StorySceneMeta } from '../types';

interface StorySceneIllustrationProps {
  page: StoryPage;
  storyTitle: string;
  coverMotif: string;
  className?: string;
}

const SKY_PALETTES: Record<
  StorySceneMeta['timeOfDay'],
  { top: string; bottom: string; hillBack: string; hillFront: string; orbColor: string; stars: boolean }
> = {
  morning: {
    top: '#93C5FD',
    bottom: '#FEF3C7',
    hillBack: '#6EE7B7',
    hillFront: '#34D399',
    orbColor: '#FDE047',
    stars: false,
  },
  noon: {
    top: '#60A5FA',
    bottom: '#E0F2FE',
    hillBack: '#4ADE80',
    hillFront: '#16A34A',
    orbColor: '#FACC15',
    stars: false,
  },
  afternoon: {
    top: '#38BDF8',
    bottom: '#FDE68A',
    hillBack: '#34D399',
    hillFront: '#15803D',
    orbColor: '#FB923C',
    stars: false,
  },
  golden: {
    top: '#F59E0B',
    bottom: '#FDE68A',
    hillBack: '#10B981',
    hillFront: '#065F46',
    orbColor: '#FEF08A',
    stars: false,
  },
  dusk: {
    top: '#4338CA',
    bottom: '#F472B6',
    hillBack: '#1E3A5F',
    hillFront: '#0F2942',
    orbColor: '#FDBA74',
    stars: true,
  },
  starlight: {
    top: '#0F172A',
    bottom: '#1E3A8A',
    hillBack: '#134E4A',
    hillFront: '#064E3B',
    orbColor: '#FEF9C3',
    stars: true,
  },
};

function defaultMetaForPage(page: StoryPage, coverMotif: string): StorySceneMeta {
  const stage = Math.min(6, Math.max(1, page.pageNumber)) as 1 | 2 | 3 | 4 | 5 | 6;
  const times: StorySceneMeta['timeOfDay'][] = [
    'morning',
    'noon',
    'afternoon',
    'golden',
    'dusk',
    'starlight',
  ];
  return {
    stage,
    motif: coverMotif || 'book',
    timeOfDay: times[stage - 1],
    mood: 'wonder',
    protagonistColor: '#8B1E24',
    companionType: coverMotif === 'sparrow' ? 'sparrow' : coverMotif === 'cedar' ? 'rabbit' : 'owl',
    propType:
      coverMotif === 'compass'
        ? 'compass'
        : coverMotif === 'lantern'
          ? 'lantern'
          : coverMotif === 'palette'
            ? 'palette'
            : coverMotif === 'garden' || coverMotif === 'cedar'
              ? 'plant'
              : coverMotif === 'stars'
                ? 'stars'
                : coverMotif === 'bridge'
                  ? 'bridge'
                  : 'book',
    accentColor: '#D97706',
  };
}

export function StorySceneIllustration({
  page,
  storyTitle,
  coverMotif,
  className = 'h-full w-full',
}: StorySceneIllustrationProps) {
  // Remember WHICH picture loaded or failed (not a yes/no flag): a cached picture can finish loading before a reset
  // would run, which used to leave "Painting this page…" on screen forever.
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const imgLoaded = Boolean(page.imageUrl) && loadedUrl === page.imageUrl;
  const imgFailed = Boolean(page.imageUrl) && failedUrl === page.imageUrl;
  const markIfComplete = (img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth > 0 && page.imageUrl) setLoadedUrl(page.imageUrl);
  };

  if (!page.imageUrl || imgFailed) {
    return <DrawnScene page={page} storyTitle={storyTitle} coverMotif={coverMotif} className={className} />;
  }

  // Painted illustration fades in over the drawn scene; the first visit to a page may take a few seconds
  // while the picture is painted, after that it loads instantly.
  return (
    <div className={`${className} relative overflow-hidden`}>
      {!imgLoaded && (
        <>
          <DrawnScene page={page} storyTitle={storyTitle} coverMotif={coverMotif} className="absolute inset-0 h-full w-full" />
          <div className="pointer-events-none absolute inset-0 animate-pulse bg-slate-950/15" />
          <span
            role="status"
            className="pointer-events-none absolute left-1/2 top-12 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-slate-950/65 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm"
          >
            <span className="h-2 w-2 animate-ping rounded-full bg-amber-300" />
            Painting this page…
          </span>
        </>
      )}
      <img
        src={page.imageUrl}
        alt={`${storyTitle} — Page ${page.pageNumber}`}
        referrerPolicy="no-referrer"
        decoding="async"
        ref={markIfComplete}
        onLoad={() => setLoadedUrl(page.imageUrl)}
        onError={() => setFailedUrl(page.imageUrl)}
        className={`absolute inset-0 h-full w-full object-cover object-center select-none transition-opacity duration-700 ${
          imgLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

function DrawnScene({
  page,
  storyTitle,
  coverMotif,
  className = 'h-full w-full',
}: StorySceneIllustrationProps) {
  const meta = page.sceneMeta || defaultMetaForPage(page, coverMotif);
  const sky = SKY_PALETTES[meta.timeOfDay] || SKY_PALETTES.morning;
  const stage = meta.stage;

  // Stage-driven character & prop coordinates so every page 1..6 shows clear visual progression
  const heroX = 160 + (stage - 1) * 85;
  const heroY = stage === 4 ? 328 : 315;
  const companionX = stage >= 5 ? heroX + 108 : heroX - 96;
  const propX = stage % 2 === 0 ? heroX + 52 : heroX + 42;
  const orbX = 140 + (stage - 1) * 140;
  const orbY = stage === 3 || stage === 4 ? 95 : stage >= 5 ? 88 : 115;

  const gradId = `sky-p${page.pageNumber}-${coverMotif}`;
  const glowId = `glow-p${page.pageNumber}-${coverMotif}`;

  return (
    <svg
      viewBox="0 0 960 640"
      className={`${className} select-none`}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`${storyTitle} — Scene ${page.pageNumber}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky.top} />
          <stop offset="100%" stopColor={sky.bottom} />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={sky.orbColor} stopOpacity="0.95" />
          <stop offset="55%" stopColor={sky.orbColor} stopOpacity="0.35" />
          <stop offset="100%" stopColor={sky.orbColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky backdrop */}
      <rect width="960" height="640" fill={`url(#${gradId})`} />

      {/* Twinkling stars for dusk/starlight */}
      {sky.stars && (
        <g fill="#FEF9C3" opacity="0.85">
          <circle cx="110" cy="70" r="3" />
          <circle cx="240" cy="110" r="2.2" />
          <circle cx="390" cy="58" r="3.4" />
          <circle cx="520" cy="95" r="2.5" />
          <circle cx="690" cy="65" r="3" />
          <circle cx="830" cy="115" r="2.4" />
          <circle cx="890" cy="55" r="3.2" />
        </g>
      )}

      {/* Sun or Moon with halo */}
      <circle cx={orbX} cy={orbY} r="96" fill={`url(#${glowId})`} />
      <circle cx={orbX} cy={orbY} r={sky.stars ? 28 : 38} fill={sky.orbColor} />

      {/* Soft storybook clouds (daytime/golden) */}
      {!sky.stars && (
        <g fill="#FFFFFF" opacity="0.72">
          <ellipse cx={160 + stage * 18} cy="110" rx="68" ry="22" />
          <ellipse cx={200 + stage * 18} cy="100" rx="44" ry="20" />
          <ellipse cx={720 - stage * 20} cy="135" rx="76" ry="24" />
          <ellipse cx={760 - stage * 20} cy="124" rx="48" ry="20" />
        </g>
      )}

      {/* Rolling mountains & meadows */}
      <path
        d="M0 400 Q220 310 470 385 T960 365 L960 640 L0 640 Z"
        fill={sky.hillBack}
      />
      <path
        d="M0 450 Q280 390 560 445 T960 430 L960 640 L0 640 Z"
        fill={sky.hillFront}
      />

      {/* Winding forest path */}
      <path
        d="M80 640 C260 560, 420 510, 540 480 C650 455, 760 465, 920 520 L960 640 Z"
        fill="#FDE68A"
        opacity="0.38"
      />

      {/* Framing trees / architecture */}
      <g>
        <rect x="64" y="250" width="38" height="235" rx="14" fill="#5C3A21" />
        <circle cx="83" cy="220" r="88" fill="#15803D" />
        <circle cx="38" cy="250" r="56" fill="#166534" />
        <circle cx="132" cy="245" r="62" fill="#22C55E" opacity="0.85" />
      </g>
      <g>
        <rect x="852" y="265" width="36" height="215" rx="14" fill="#5C3A21" />
        <circle cx="870" cy="235" r="82" fill="#166534" />
        <circle cx="820" cy="255" r="54" fill="#15803D" />
        <circle cx="915" cy="260" r="52" fill="#22C55E" opacity="0.82" />
      </g>

      {/* Story-stage prop (bridge / treehouse / book / lantern / compass / plant) */}
      {meta.propType === 'bridge' && (
        <g transform="translate(520, 410)" stroke="#78350F" strokeWidth="6" fill="#B45309">
          <path d="M0 45 Q110 -15 220 45" fill="none" stroke="#92400E" strokeWidth="10" />
          <line x1="30" y1="32" x2="30" y2="62" />
          <line x1="110" y1="14" x2="110" y2="62" />
          <line x1="190" y1="32" x2="190" y2="62" />
        </g>
      )}

      {meta.propType === 'lantern' && (
        <g transform={`translate(${propX}, 270)`}>
          <circle cx="18" cy="36" r="34" fill="#FDE047" opacity="0.35" />
          <rect x="8" y="20" width="20" height="30" rx="6" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
          <circle cx="18" cy="35" r="7" fill="#FEF9C3" />
        </g>
      )}

      {/* Consistent Protagonist (same coat/sweater color across pages 1..6) */}
      <g transform={`translate(${heroX}, ${heroY})`}>
        {/* Shadow */}
        <ellipse cx="0" cy="148" rx="44" ry="11" fill="#0F172A" opacity="0.22" />
        {/* Legs */}
        <rect x="-18" y="92" width="13" height="50" rx="6" fill="#1E293B" />
        <rect x="5" y="92" width="13" height="50" rx="6" fill="#1E293B" />
        {/* Boots */}
        <ellipse cx="-12" cy="144" rx="11" ry="6" fill="#78350F" />
        <ellipse cx="12" cy="144" rx="11" ry="6" fill="#78350F" />
        {/* Sweater / Tunic */}
        <path
          d="M-28 32 C-28 20, 28 20, 28 32 L34 94 C34 100, -34 100, -34 94 Z"
          fill={meta.protagonistColor}
        />
        {/* Crisp white collar */}
        <path d="M-14 25 L0 36 L14 25 Z" fill="#FFFFFF" />
        {/* Arms (raised on discovery/celebration pages) */}
        <path
          d={
            stage === 2 || stage === 6
              ? 'M-26 36 L-52 14 M26 36 L52 12'
              : 'M-26 36 L-44 74 M26 36 L48 64'
          }
          stroke={meta.protagonistColor}
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Head */}
        <circle cx="0" cy="-2" r="28" fill="#FDBA74" />
        {/* Curly hair */}
        <path
          d="M-28 -6 C-30 -32, 30 -32, 28 -6 C20 -18, -20 -18, -28 -6 Z"
          fill="#3E2723"
        />
        {/* Expressive eyes & smile */}
        <circle cx="-10" cy="-2" r="3.2" fill="#0F172A" />
        <circle cx="10" cy="-2" r="3.2" fill="#0F172A" />
        <path
          d={stage === 3 ? 'M-6 11 Q0 7 6 11' : 'M-8 9 Q0 17 8 9'}
          stroke="#7C2D12"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Held Prop (book, compass, key, palette, plant) */}
        <g transform="translate(38, 42)">
          {meta.propType === 'compass' ? (
            <>
              <circle cx="10" cy="10" r="14" fill="#FDE047" stroke="#78350F" strokeWidth="2.5" />
              <path d="M10 1 L14 10 L10 19 L6 10 Z" fill="#DC2626" />
            </>
          ) : meta.propType === 'palette' ? (
            <>
              <ellipse cx="10" cy="10" rx="16" ry="12" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
              <circle cx="4" cy="8" r="3" fill="#DC2626" />
              <circle cx="12" cy="6" r="3" fill="#2563EB" />
              <circle cx="16" cy="13" r="3" fill="#16A34A" />
            </>
          ) : meta.propType === 'plant' ? (
            <>
              <rect x="2" y="10" width="16" height="14" rx="2" fill="#C2410C" />
              <path d="M10 10 V-6 M10 2 C0 0, 0 -8, 10 -6 M10 0 C20 -2, 20 -10, 10 -6" stroke="#15803D" strokeWidth="3" fill="none" />
            </>
          ) : (
            <>
              <rect x="-2" y="-2" width="24" height="18" rx="3" fill="#FFFFFF" stroke="#1E3A5F" strokeWidth="2.5" />
              <line x1="10" y1="-2" x2="10" y2="16" stroke="#1E3A5F" strokeWidth="2" />
            </>
          )}
        </g>
      </g>

      {/* Companion Character (consistent across pages) */}
      <g transform={`translate(${companionX}, 405)`}>
        <ellipse cx="0" cy="48" rx="26" ry="7" fill="#0F172A" opacity="0.18" />
        {meta.companionType === 'owl' ? (
          <>
            <ellipse cx="0" cy="18" rx="22" ry="26" fill="#92400E" />
            <ellipse cx="0" cy="24" rx="14" ry="18" fill="#FEF3C7" />
            <circle cx="-8" cy="10" r="6" fill="#FFFFFF" stroke="#78350F" strokeWidth="2" />
            <circle cx="8" cy="10" r="6" fill="#FFFFFF" stroke="#78350F" strokeWidth="2" />
            <circle cx="-8" cy="10" r="2.2" fill="#0F172A" />
            <circle cx="8" cy="10" r="2.2" fill="#0F172A" />
            <polygon points="-3,15 3,15 0,20" fill="#F59E0B" />
          </>
        ) : meta.companionType === 'sparrow' || meta.companionType === 'butterfly' ? (
          <g transform="translate(0, -35)">
            <ellipse cx="0" cy="14" rx="18" ry="13" fill="#2563EB" />
            <path d="M-8 10 Q-26 -8 -4 -2 Z" fill="#60A5FA" />
            <circle cx="10" cy="10" r="2.2" fill="#0F172A" />
            <polygon points="17,11 25,14 17,17" fill="#F59E0B" />
          </g>
        ) : (
          <>
            {/* Friendly Cream Rabbit */}
            <ellipse cx="-6" cy="-16" rx="5.5" ry="18" fill="#FFFBEB" stroke="#D6D3D1" strokeWidth="1.5" />
            <ellipse cx="7" cy="-16" rx="5.5" ry="18" fill="#FFFBEB" stroke="#D6D3D1" strokeWidth="1.5" />
            <ellipse cx="0" cy="20" rx="20" ry="24" fill="#FFFBEB" stroke="#D6D3D1" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="15" fill="#FFFBEB" stroke="#D6D3D1" strokeWidth="1.5" />
            <circle cx="-5" cy="-2" r="2.2" fill="#0F172A" />
            <circle cx="6" cy="-2" r="2.2" fill="#0F172A" />
            <ellipse cx="0.5" cy="3" rx="2.5" ry="1.8" fill="#FB7185" />
            <path d="M-10 13 Q0 18 10 13" stroke="#38BDF8" strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        )}
      </g>

      {/* Subtle ambient foreground wildflowers */}
      <g>
        <circle cx="145" cy="520" r="6" fill="#FDE047" />
        <circle cx="290" cy="548" r="5" fill="#FB7185" />
        <circle cx="660" cy="540" r="6" fill="#93C5FD" />
        <circle cx="790" cy="518" r="5.5" fill="#FDE047" />
      </g>
    </svg>
  );
}
