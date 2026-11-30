// Shared settings for the site's cinematic transitions, and story preloading.
import type { TargetAndTransition, Variants } from 'motion/react';
import { loadQuiz } from './quizzes';
import { loadVideoTranscript, thumbnailFor, type LibraryVideo } from './videoLibrary';
import { loadYouTubeApi } from './youtube';

/** Phones with few cores, little memory, or data saver on get shorter, cheaper animations (no clip-path, no blur-like effects). */
export const LITE: boolean = (() => {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (
    (nav.hardwareConcurrency ?? 8) <= 2 ||
    (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) ||
    Boolean(nav.connection?.saveData)
  );
})();

/** Slow-in, long settle: the cinematic ease used for every entrance. */
export const EASE_IN_SCENE: [number, number, number, number] = [0.22, 1, 0.36, 1];
/** Quick acceleration away: used when a scene leaves. */
export const EASE_OUT_SCENE: [number, number, number, number] = [0.55, 0, 0.75, 0.2];
/** A page turning over its spine. */
export const EASE_PAGE: [number, number, number, number] = [0.645, 0.045, 0.355, 1];

const k = LITE ? 0.75 : 1;
export const DUR = {
  enter: 0.7 * k,
  exit: 0.32 * k,
  zoomIn: 0.75 * k,
  zoomOut: 0.45 * k,
  page: 1.0 * k,
  reveal: 1.05 * k,
};

/** How a scene change should look, set when the person navigates. */
export type SceneTransition = 'section' | 'open' | 'close' | 'turn';

/** Scene variants; `custom` is { tx, reduced } so an exiting scene can match the next one. */
export const sceneVariants: Variants = {
  initial: ({ tx, reduced }: { tx: SceneTransition; reduced: boolean }): TargetAndTransition => {
    if (reduced) return { opacity: 0 };
    if (tx === 'open') return { opacity: 0, scale: 0.32 };
    if (tx === 'close') return { opacity: 0, scale: 1.08 };
    return LITE
      ? { opacity: 0, y: 20 }
      : { opacity: 0, y: 32, clipPath: 'inset(8% 3% 0% 3% round 28px)' };
  },
  enter: ({ tx, reduced }: { tx: SceneTransition; reduced: boolean }): TargetAndTransition => {
    if (reduced) return { opacity: 1, transition: { duration: 0.2 } };
    if (tx === 'open' || tx === 'close')
      return {
        opacity: 1,
        scale: 1,
        transition: { duration: tx === 'open' ? DUR.zoomIn : DUR.enter, ease: EASE_IN_SCENE },
      };
    return {
      opacity: 1,
      y: 0,
      ...(LITE ? {} : { clipPath: 'inset(0% 0% 0% 0% round 0px)' }),
      transition: { duration: DUR.enter, ease: EASE_IN_SCENE },
      // Leave no clip or transform behind: they would trap fixed-position pop-ups inside the scene.
      ...(LITE ? {} : { transitionEnd: { clipPath: 'none' } }),
    };
  },
  exit: ({ tx, reduced }: { tx: SceneTransition; reduced: boolean }): TargetAndTransition => {
    if (reduced) return { opacity: 0, transition: { duration: 0.15 } };
    if (tx === 'open') return { opacity: 0, scale: 1.12, transition: { duration: DUR.exit, ease: EASE_OUT_SCENE } };
    if (tx === 'close') return { opacity: 0, scale: 0.32, transition: { duration: DUR.zoomOut, ease: EASE_OUT_SCENE } };
    return { opacity: 0, y: -16, transition: { duration: DUR.exit, ease: EASE_OUT_SCENE } };
  },
};

/** Page offset of an element, ignoring CSS transforms (so it is right even mid-animation). */
export function pageOffset(el: HTMLElement): { left: number; top: number } {
  let left = 0;
  let top = 0;
  let n: HTMLElement | null = el;
  while (n) {
    left += n.offsetLeft;
    top += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return { left, top };
}

/** Point the scene's zoom at a spot on screen (viewport coordinates). */
export function aimZoom(scene: HTMLElement | null, point: { x: number; y: number } | null) {
  if (!scene) return;
  if (!point) {
    scene.style.transformOrigin = '50% 30vh';
    return;
  }
  const o = pageOffset(scene);
  scene.style.transformOrigin = `${point.x - o.left}px ${point.y + window.scrollY - o.top}px`;
}

let warmed = false;
/** Open connections to YouTube early and start its player script, so the first video starts quickly. */
export function warmYouTube() {
  if (warmed || typeof document === 'undefined') return;
  warmed = true;
  for (const href of ['https://www.youtube-nocookie.com', 'https://www.youtube.com', 'https://i.ytimg.com']) {
    const l = document.createElement('link');
    l.rel = 'preconnect';
    l.href = href;
    l.crossOrigin = '';
    document.head.appendChild(l);
  }
  loadYouTubeApi().catch(() => undefined);
}

const preloaded = new Set<string>();
/** Fetch a story's transcript, quiz and picture ahead of time so opening or turning to it never stutters. */
export function preloadStory(v: LibraryVideo | null | undefined) {
  if (!v || preloaded.has(v.id)) return;
  preloaded.add(v.id);
  void loadVideoTranscript(v.id);
  void loadQuiz(v.id);
  const thumb = thumbnailFor(v);
  if (thumb) {
    const img = new Image();
    img.decoding = 'async';
    img.src = thumb;
  }
}
