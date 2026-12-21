// Motion timing for the sign-in → journey change (lighter on low-power phones).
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
