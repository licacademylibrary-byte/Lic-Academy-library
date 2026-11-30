// The cinematic intro video lives in index.html (so it starts at first paint, before the app has loaded).
// Its small inline script sets window.__licIntro and fires 'lic-intro-end' when the video ends, fails or is skipped.
// This hook turns that into React state for the sign-in page: hidden while the video plays, then a staggered reveal.
import { useEffect, useState } from 'react';

export type IntroStage = 'hidden' | 'reveal' | 'shown';
type Flag = 'playing' | 'ended' | 'skipped' | undefined;

let revealedOnce = false; // per page load: signing out later shows the sign-in page straight away

const flag = (): Flag => (globalThis as { __licIntro?: Flag }).__licIntro;

export function useIntroStage(): IntroStage {
  const [stage, setStage] = useState<IntroStage>(() => {
    if (revealedOnce) return 'shown';
    const f = flag();
    if (f === 'playing') return 'hidden';
    if (f === 'ended') return 'reveal';
    return 'shown'; // no intro on this page (or reduced motion)
  });

  useEffect(() => {
    let timer: number | undefined;
    const reveal = () => {
      revealedOnce = true;
      setStage('reveal');
      timer = window.setTimeout(() => setStage('shown'), 2200); // after the staggered entrance has finished
    };
    if (stage === 'reveal') reveal();
    else if (stage === 'hidden') {
      window.addEventListener('lic-intro-end', reveal, { once: true });
      // The intro may have ended between the first render and this effect.
      if (flag() === 'ended') reveal();
    } else revealedOnce = true;
    return () => {
      window.removeEventListener('lic-intro-end', reveal);
      if (timer) window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return stage;
}
