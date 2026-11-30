import { ChevronLeft, ChevronRight } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { DUR, EASE_PAGE, LITE, pageOffset, preloadStory } from '../cinema';
import { thumbnailFor, type LibraryVideo } from '../videoLibrary';

/**
 * A light sweep across the top of the screen (and, for zooms, a brief dip toward dark)
 * each time the scene changes — the "cut" between cinematic shots.
 */
export function SceneSweep({ token, dip }: { token: number; dip: boolean }) {
  const reduced = useReducedMotion();
  if (token === 0 || reduced) return null;
  return (
    <>
      <m.div
        key={`sweep-${token}`}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#8B1E24] via-[#C2410C] to-[#E0A93B]"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: [1, 1, 0] }}
        transition={{ scaleX: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 1.1, times: [0, 0.7, 1] } }}
      />
      {dip && (
        <m.div
          key={`dip-${token}`}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[65] bg-slate-950"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, LITE ? 0.12 : 0.2, 0] }}
          transition={{ duration: 0.85, times: [0, 0.35, 1] }}
        />
      )}
    </>
  );
}

interface Leaf {
  key: number;
  dir: 1 | -1;
  top: number;
  left: number;
  width: number;
  height: number;
  snapshot: HTMLElement;
}

interface StoryBookProps {
  video: LibraryVideo;
  playlist: LibraryVideo[];
  onTurn: (next: LibraryVideo) => void;
  /** Renders the story page; `nav` is the previous/next row to place under the video. */
  children: (nav: ReactNode) => ReactNode;
}

/**
 * Holds the open story like a book: "Previous story" / "Next story" turn a 3D page over its spine.
 * The turning page is a still copy of the story that was showing (its video swapped for its picture),
 * so nothing heavy is animated and the new video loads underneath while the page turns.
 */
export function StoryBook({ video, playlist, onTurn, children }: StoryBookProps) {
  const reduced = useReducedMotion();
  const bookRef = useRef<HTMLDivElement | null>(null);
  const [leaf, setLeaf] = useState<Leaf | null>(null);
  const index = playlist.findIndex((v) => v.id === video.id);
  // Arabic books open the other way: their pages turn over a spine on the right.
  const ar = video.language === 'ar';
  const T = ar
    ? { prev: 'القصة السابقة', next: 'القصة التالية', label: 'التنقّل بين القصص' }
    : { prev: 'Previous story', next: 'Next story', label: 'Story pages' };
  const prev = index > 0 ? playlist[index - 1] : null;
  const next = index >= 0 && index < playlist.length - 1 ? playlist[index + 1] : null;

  // Preload the stories on either side (and the one after next), so turning never waits.
  useEffect(() => {
    const t = window.setTimeout(() => {
      preloadStory(next);
      preloadStory(prev);
      if (index >= 0) preloadStory(playlist[index + 2]);
    }, 600);
    return () => window.clearTimeout(t);
  }, [video.id, next, prev, index, playlist]);

  const turn = useCallback(
    (target: LibraryVideo, dir: 1 | -1) => {
      const book = bookRef.current;
      const stage = book?.querySelector<HTMLElement>('[data-stage]');
      if (book && stage && !reduced) {
        // Bring the page fully into view first, then take its picture.
        const stageTop = pageOffset(stage).top;
        if (stage.getBoundingClientRect().top < 0) window.scrollTo({ top: Math.max(0, stageTop - 72), behavior: 'instant' });
        const snapshot = stage.cloneNode(true) as HTMLElement;
        snapshot.removeAttribute('data-stage');
        snapshot.querySelectorAll('[aria-live]').forEach((n) => n.removeAttribute('aria-live'));
        const holder = snapshot.querySelector<HTMLElement>('[data-video-holder]');
        if (holder) {
          holder.innerHTML = '';
          const thumb = thumbnailFor(video);
          if (thumb) {
            const img = document.createElement('img');
            img.src = thumb;
            img.alt = '';
            img.className = 'h-full w-full object-cover';
            img.onerror = () => img.remove();
            holder.appendChild(img);
          }
        }
        setLeaf({
          key: Date.now(),
          dir: ar ? (-dir as 1 | -1) : dir,
          top: stageTop - pageOffset(book).top,
          left: pageOffset(stage).left - pageOffset(book).left,
          width: stage.offsetWidth,
          height: stage.offsetHeight,
          snapshot,
        });
      }
      onTurn(target);
    },
    [onTurn, reduced, video, ar],
  );

  const nav =
    playlist.length > 1 && index >= 0 ? (
      <nav aria-label={T.label} className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <button
          type="button"
          disabled={!prev}
          onClick={() => prev && turn(prev, -1)}
          onPointerEnter={() => preloadStory(prev)}
          className="group inline-flex min-h-[44px] min-w-0 items-center gap-1.5 justify-self-start rounded-xl border border-slate-300 bg-white px-3 text-start text-sm font-semibold text-slate-700 transition hover:border-[#8B1E24]/40 hover:bg-slate-50 disabled:invisible"
        >
          <ChevronLeft className="h-4 w-4 shrink-0 transition-transform rtl:rotate-180" />
          <span className="min-w-0">
            <span className="block">{T.prev}</span>
            {prev && (
              <span dir="auto" className="hidden max-w-[14rem] truncate text-[11px] font-medium text-slate-500 sm:block">
                {prev.title}
              </span>
            )}
          </span>
        </button>
        <p dir="ltr" className="text-center text-xs font-semibold tabular-nums text-slate-500">
          {index + 1} / {playlist.length}
        </p>
        <button
          type="button"
          disabled={!next}
          onClick={() => next && turn(next, 1)}
          onPointerEnter={() => preloadStory(next)}
          className="group inline-flex min-h-[44px] min-w-0 items-center gap-1.5 justify-self-end rounded-xl bg-[#8B1E24] px-3 text-end text-sm font-semibold text-white shadow-sm transition hover:bg-[#73171C] disabled:invisible"
        >
          <span className="min-w-0">
            <span className="block">{T.next}</span>
            {next && (
              <span dir="auto" className="hidden max-w-[14rem] truncate text-[11px] font-medium text-white/75 sm:block">
                {next.title}
              </span>
            )}
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 transition-transform rtl:rotate-180" />
        </button>
      </nav>
    ) : null;

  return (
    <div ref={bookRef} className="relative">
      <m.div
        key={video.id}
        initial={reduced ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        {children(nav)}
      </m.div>
      {leaf && <TurningPage leaf={leaf} onDone={() => setLeaf((l) => (l?.key === leaf.key ? null : l))} />}
    </div>
  );
}

function TurningPage({ leaf, onDone }: { leaf: Leaf; onDone: () => void }) {
  const frontRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const front = frontRef.current;
    if (!front) return;
    front.appendChild(leaf.snapshot);
    return () => leaf.snapshot.remove();
  }, [leaf]);

  const forward = leaf.dir === 1;
  const face = 'absolute inset-0 overflow-hidden [backface-visibility:hidden] [-webkit-backface-visibility:hidden]';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute z-20"
      style={{ top: leaf.top, left: leaf.left, width: leaf.width, height: leaf.height, perspective: LITE ? 1600 : 2400 }}
    >
      {/* Shadow the turning page casts on the new page underneath. */}
      <m.div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: forward
            ? 'linear-gradient(to right, rgba(15,23,42,0.35), rgba(15,23,42,0) 70%)'
            : 'linear-gradient(to left, rgba(15,23,42,0.35), rgba(15,23,42,0) 70%)',
        }}
        initial={{ opacity: 0.9 }}
        animate={{ opacity: 0 }}
        transition={{ duration: DUR.page, ease: 'easeIn' }}
      />
      <div className="relative h-full">
        <m.div
          className="absolute inset-0 will-change-transform"
          style={{ transformStyle: 'preserve-3d', transformOrigin: forward ? 'left center' : 'right center' }}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: forward ? -180 : 180 }}
          transition={{ duration: DUR.page, ease: EASE_PAGE }}
          onAnimationComplete={onDone}
        >
          {/* Front: the story that was showing. */}
          <div ref={frontRef} className={`${face} rounded-2xl bg-[#F8F9FB] shadow-[0_20px_60px_-20px_rgba(15,23,42,0.45)]`}>
            <m.div
              className="absolute inset-0 z-10"
              style={{
                background: forward
                  ? 'linear-gradient(to left, rgba(15,23,42,0.55), rgba(15,23,42,0.1))'
                  : 'linear-gradient(to right, rgba(15,23,42,0.55), rgba(15,23,42,0.1))',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9] }}
              transition={{ duration: DUR.page / 2, ease: 'easeIn' }}
            />
          </div>
          {/* Back: the paper side of the page. */}
          <div
            className={`${face} rounded-2xl`}
            style={{
              transform: 'rotateY(180deg)',
              background:
                'linear-gradient(to right, rgba(139,30,36,0.06), rgba(255,255,255,0) 12%, rgba(255,255,255,0) 88%, rgba(139,30,36,0.06)), repeating-linear-gradient(to bottom, #FBF6EA 0 27px, #F1E7D3 27px 28px)',
            }}
          >
            <m.div
              className="absolute inset-0 bg-slate-900"
              initial={{ opacity: 0.5 }}
              animate={{ opacity: [0.5, 0.5, 0] }}
              transition={{ duration: DUR.page, times: [0, 0.5, 1] }}
            />
          </div>
        </m.div>
      </div>
    </div>
  );
}
