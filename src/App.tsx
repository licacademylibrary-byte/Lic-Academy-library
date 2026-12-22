// The Phoenix library is now one thing: the season journey. Sign in, then:
//   • students see the past season's winners reveal (on a loop) until the journey opens (SEASON in season.ts),
//   • everyone else, and students once it opens, land straight on the journey
//     (Grades 1–9: the 30-level map; KG1–KG3: one interactive game a day).
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { api } from './api';
import { DUR, EASE_IN_SCENE, EASE_OUT_SCENE, LITE } from './cinema';
import { AuthModal } from './components/AuthModal';
import { WinnersLoop } from './components/Winners';
import { useIntroStage } from './intro';
import { JourneyView } from './journey/JourneyView';
import './journey/journey.css';
import { SEASON } from './season';
import { SeasonPopup } from './journey/SeasonPopup';
import type { UserAccount } from './types';

export default function App() {
  const reduced = Boolean(useReducedMotion());
  const introStage = useIntroStage(); // the sign-in page waits for the intro video, then reveals
  // Auth held strictly in React memory (never localStorage/sessionStorage)
  const [user, setUser] = useState<UserAccount | null>(null);
  const [needsAdminSetup, setNeedsAdminSetup] = useState(false);
  // Stay signed in: a device that remembers an account signs it back in on load (see web/boot.ts).
  const [resuming, setResuming] = useState(() => {
    try {
      return Boolean(localStorage.getItem('lic-remember'));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    api.getAuthStatus().then((s) => setNeedsAdminSetup(s.needsAdminSetup)).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!resuming) return;
    api
      .resume()
      .then((r) => setUser(r.user))
      .catch(() => undefined)
      .finally(() => setResuming(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleAuthenticated(_token: string, u: UserAccount) {
    setNeedsAdminSetup(false);
    setUser(u);
  }

  function handleLogout() {
    try {
      localStorage.removeItem('lic-remember');
    } catch {
      /* storage unavailable */
    }
    (globalThis as { __licMarksKey?: string }).__licMarksKey = undefined;
    (globalThis as { __licRetellKey?: string }).__licRetellKey = undefined;
    setUser(null);
  }

  const studentWaiting = !!user && user.role === 'student' && SEASON === 'closed';
  const irisR = typeof window === 'undefined' ? 2000 : Math.ceil(Math.hypot(window.innerWidth, window.innerHeight));
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait" initial={false}>
          {!user ? (
            <m.div
              key="sign-in"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0, transition: { duration: DUR.enter, ease: EASE_IN_SCENE } }}
              exit={reduced ? { opacity: 0, transition: { duration: 0.15 } } : { opacity: 0, scale: 1.05, transition: { duration: 0.45, ease: EASE_OUT_SCENE } }}
            >
              {resuming ? (
                <div className="flex min-h-screen items-center justify-center bg-[#0b1026] text-sm font-semibold text-slate-300">Signing you in… · جارٍ تسجيل الدخول…</div>
              ) : (
                <div className="flex min-h-screen flex-col bg-[#F8F9FB] text-slate-900">
                  <AuthModal variant="page" introStage={introStage} isOpen needsAdminSetup={needsAdminSetup} onClose={() => undefined} onAuthenticated={handleAuthenticated} />
                </div>
              )}
            </m.div>
          ) : (
            // After signing in the journey opens like an iris from the centre of the screen.
            <m.div
              key="app"
              initial={reduced || LITE ? { opacity: 0 } : { opacity: 1, clipPath: `circle(0px at 50% 42vh)` }}
              animate={{
                opacity: 1,
                ...(reduced || LITE ? {} : { clipPath: `circle(${irisR}px at 50% 42vh)` }),
                transition: { duration: reduced ? 0.2 : DUR.reveal, ease: EASE_IN_SCENE },
                ...(reduced || LITE ? {} : { transitionEnd: { clipPath: 'none' } }),
              }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
            >
              {studentWaiting ? (
                <WinnersLoop key={`loop-${user.username}`} user={user} onLogout={handleLogout} />
              ) : (
                <>
                  <JourneyView key={`journey-${user.username}`} user={user} onLogout={handleLogout} />
                  <SeasonPopup user={user} />
                </>
              )}
            </m.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  );
}
