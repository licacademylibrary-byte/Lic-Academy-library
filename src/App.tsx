import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from 'motion/react';
import { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { WinnerPhotoPrompt, WinnersAutoShow, WinnersBanner, WinnersCountdown, WinnersLoop, seasonClosedFor } from './components/Winners';
import { DUR, EASE_IN_SCENE, EASE_OUT_SCENE, LITE, aimZoom, pageOffset, sceneVariants, type SceneTransition } from './cinema';
import { SceneSweep, StoryBook } from './components/Cinema';
import { useIntroStage } from './intro';
import { api } from './api';
import { AdminPanelView } from './components/AdminPanelView';
import { AuthModal } from './components/AuthModal';
import { JourneyView } from './journey/JourneyView';
import { SEASON } from './season';
import { loadConfig } from './quizzes';

// This copy of the old library opens only for the students named (by a one-way code of their username) in
// site-config.json "libraryUsers", and for staff. Anyone else goes back to the journey.
async function libraryAllowed(u: UserAccount): Promise<boolean> {
  if (u.role !== 'student') return true;
  const c = (await loadConfig()) as { libraryUsers?: unknown };
  const list = Array.isArray(c.libraryUsers) ? c.libraryUsers.map(String) : [];
  if (!list.length) return false;
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`lic-library:${u.username.toLowerCase()}`));
  const id = [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return list.includes(id);
}
function LibraryGate({ user, children }: { user: UserAccount; children: ReactNode }) {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    let on = true;
    libraryAllowed(user)
      .then((v) => {
        if (v && user.role === 'student') (globalThis as { __licAllGrades?: boolean }).__licAllGrades = true;
        if (on) setOk(v);
      })
      .catch(() => on && setOk(false));
    return () => {
      on = false;
    };
  }, [user]);
  useEffect(() => {
    if (ok === false) window.location.replace('./');
  }, [ok]);
  if (!ok) return <div className="flex min-h-screen items-center justify-center bg-[#0b1026] text-sm font-semibold text-slate-300">Opening the library… · جارٍ فتح المكتبة…</div>;
  return (
    <>
      {children}
      <a href="./" className="lib-to-journey">🎄 Journey · الرحلة</a>
    </>
  );
}
import './journey/journey.css';
import { VideoLibraryView } from './components/VideoLibraryView';
import { VideoPlayerView } from './components/VideoPlayerView';
import { QuizPage } from './components/QuizPage';
import { RetellPage, RetellSafe } from './components/RetellPage';
import { inShelfOrder, isPlayable, loadCatalog, type LibraryVideo } from './videoLibrary';
import { StudentDashboardView } from './components/StudentDashboardView';
import { MarksDashboardView } from './components/MarksDashboardView';
import { startProgressSync } from './leaderboard';
import { TopBar, type AppView } from './components/TopBar';
import type { Story, StudentProfileData, UserAccount } from './types';
import { gradeLabel, gradesLabel, managedGrades, studentGrades } from './grades';
import { LabView } from './science/LabView';
import { KgsWorld } from './kgs/KgsWorld';
// Worksheets (all grades' content) download only when someone opens them.
const WorksheetsView = lazy(() => import('./worksheets/WorksheetsView').then((m) => ({ default: m.WorksheetsView })));
import { FloatingBack } from './components/FloatingBack';
import { runBackStep, useHasBackStep } from './back';
import type { Experiment } from './science/types';

export default function App() {
  const [view, setView] = useState<AppView>('profile');
  const [selectedStoryId, setSelectedStoryId] = useState<number | null>(null);
  const [openVideo, setOpenVideo] = useState<LibraryVideo | null>(null);
  const [openQuiz, setOpenQuiz] = useState<LibraryVideo | null>(null);
  const [openRetell, setOpenRetell] = useState<number | null>(null);
  const [openLab, setOpenLab] = useState<Experiment | null>(null);

  // Cinematic scene changes: how the next change should look, where a story zooms from, and the card to return to.
  const reduced = Boolean(useReducedMotion());
  const introStage = useIntroStage(); // sign-in page waits for the intro video, then reveals
  const [tx, setTx] = useState<SceneTransition>('section');
  const [zoomPoint, setZoomPoint] = useState<{ x: number; y: number } | null>(null);
  const [returnTo, setReturnTo] = useState<{ id: string; y: number } | null>(null);
  const [sweep, setSweep] = useState(0);
  const sceneRef = useRef<HTMLElement | null>(null);
  const [catalog, setCatalog] = useState<LibraryVideo[]>([]);

  // Auth held strictly in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserAccount | null>(null);
  const [, setHashTick] = useState(0);
  useEffect(() => {
    const onHash = () => setHashTick((t) => t + 1);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const [needsAdminSetup, setNeedsAdminSetup] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  // Stay signed in: a device that remembers an account signs it back in on load (see web/boot.ts).
  const [resuming, setResuming] = useState(() => {
    try { return Boolean(localStorage.getItem('lic-remember')); } catch { return false; }
  });

  const [stories, setStories] = useState<Story[]>([]);
  const [storiesLoading, setStoriesLoading] = useState(true);
  const [storiesError, setStoriesError] = useState<string | null>(null);

  const [studentProfile, setStudentProfile] = useState<StudentProfileData | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);

  const loadStories = useCallback(async (activeToken?: string | null) => {
    setStoriesLoading(true);
    setStoriesError(null);
    try {
      const res = await api.getStories(undefined, activeToken);
      setStories(res.stories);
    } catch (err) {
      setStoriesError(err instanceof Error ? err.message : 'Failed to load stories');
    } finally {
      setStoriesLoading(false);
    }
  }, []);

  const loadAuthStatus = useCallback(async () => {
    try {
      const status = await api.getAuthStatus();
      setNeedsAdminSetup(status.needsAdminSetup);
    } catch {
      // Ignore transient status fetch failure
    }
  }, []);

  const loadProfile = useCallback(async (activeToken: string) => {
    setProfileLoading(true);
    try {
      const profile = await api.getStudentProfile(activeToken);
      setStudentProfile(profile);
    } catch {
      setStudentProfile(null);
    } finally {
      setProfileLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStories(token);
  }, [loadStories, token]);

  useEffect(() => {
    loadAuthStatus();
  }, [loadAuthStatus]);

  useEffect(() => {
    if (!resuming) return;
    api.resume()
      .then((r) => handleAuthenticated(r.token, r.user))
      .catch(() => undefined)
      .finally(() => setResuming(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleAuthenticated(newToken: string, loggedInUser: UserAccount) {
    setToken(newToken);
    setUser(loggedInUser);
    setNeedsAdminSetup(false);
    setAuthModalOpen(false);
    loadProfile(newToken);

    // Everyone lands on their dashboard, which has a button for each section.
    setView('profile');
    viewHistory.current = [];
    setSelectedStoryId(null);
  }

  function handleLogout() {
    try { localStorage.removeItem('lic-remember'); } catch { /* storage unavailable */ }
    (globalThis as { __licMarksKey?: string }).__licMarksKey = undefined; // the marks key leaves with the teacher
    (globalThis as { __licRetellKey?: string }).__licRetellKey = undefined;
    setOpenVideo(null);
    setOpenQuiz(null);
    setOpenRetell(null);
    setOpenLab(null);
    setToken(null);
    setUser(null);
    setStudentProfile(null);
    setView('profile');
    setSelectedStoryId(null);
  }

  useEffect(() => {
    if (user) loadCatalog().then(setCatalog);
  }, [user]);
  // Students' progress goes to the marks sheet in the background, for the grade leaderboard.
  useEffect(() => startProgressSync(user), [user]);

  // The stories you can turn through from an open story: the same grade, language and subject shelf, in shelf order.
  const playlist = useMemo(
    () =>
      openVideo
        ? inShelfOrder(catalog.filter((v) => v.grade === openVideo.grade && isPlayable(v) && v.language === openVideo.language && (v.subject ?? '') === (openVideo.subject ?? '')))
        : [],
    [catalog, openVideo],
  );

  function handleOpenVideo(v: LibraryVideo, from: { x: number; y: number }) {
    aimZoom(sceneRef.current, from); // the library dives into the card...
    setTx('open'); // ...and the story grows out of it
    setZoomPoint(from);
    setReturnTo(null);
    setSweep((n) => n + 1);
    setOpenVideo(v);
  }

  function handleCloseVideo() {
    if (!openVideo) return;
    aimZoom(sceneRef.current, zoomPoint); // the story shrinks back towards its card
    setTx('close');
    setReturnTo({ id: openVideo.id, y: zoomPoint?.y ?? window.innerHeight / 2 });
    setSweep((n) => n + 1);
    setOpenVideo(null);
    setOpenQuiz(null);
    setOpenRetell(null);
  }

  function handleOpenLab(ex: Experiment, from: { x: number; y: number }) {
    aimZoom(sceneRef.current, from); // the library dives into the experiment's card...
    setTx('open');
    setZoomPoint(from);
    setReturnTo(null);
    setSweep((n) => n + 1);
    setOpenLab(ex);
  }

  function handleCloseLab() {
    if (!openLab) return;
    aimZoom(sceneRef.current, zoomPoint);
    setTx('close');
    setReturnTo({ id: openLab.id, y: zoomPoint?.y ?? window.innerHeight / 2 });
    setSweep((n) => n + 1);
    setOpenLab(null);
  }

  // Sections visited before this one, for the floating Back button.
  const viewHistory = useRef<AppView[]>([]);
  const hasInnerStep = useHasBackStep();

  function handleNavigate(nextView: AppView, opts?: { back?: boolean }) {
    if (!opts?.back && nextView !== view) {
      viewHistory.current = [...viewHistory.current.filter((v) => v !== nextView), view].slice(-20);
    }
    if (nextView !== view || openVideo || openLab) {
      setTx('section');
      setReturnTo(null);
      setSweep((n) => n + 1);
    }
    setSelectedStoryId(null);
    setOpenVideo(null);
    setOpenQuiz(null);
    setOpenRetell(null);
    setOpenLab(null);
    setView(nextView);
  }

  // Back one step: close what is open on top, then a page's own inner level, then the previous section.
  function handleBack() {
    if (openRetell !== null) return setOpenRetell(null);
    if (openQuiz) return setOpenQuiz(null);
    if (openVideo) return handleCloseVideo();
    if (openLab) return handleCloseLab();
    if (runBackStep()) return;
    const prev = viewHistory.current.pop();
    handleNavigate(prev && prev !== view ? prev : 'profile', { back: true });
  }
  const canGoBack = openRetell !== null || Boolean(openQuiz || openVideo || openLab) || hasInnerStep || view !== 'profile';

  const sceneKey = openRetell !== null ? `retell-${openRetell}` : openQuiz ? `quiz-${openQuiz.id}` : openVideo ? 'player' : openLab ? `lab-${openLab.id}` : view;
  let scene: ReactNode;
  if (openRetell !== null) {
    scene = <RetellSafe onBack={() => setOpenRetell(null)}><RetellPage grade={openRetell} user={user} onBack={() => setOpenRetell(null)} /></RetellSafe>;
  } else if (openQuiz) {
    scene = <QuizPage video={openQuiz} user={user} onBack={() => setOpenQuiz(null)} />;
  } else if (openVideo) {
    scene = (
      <StoryBook video={openVideo} playlist={playlist} onTurn={setOpenVideo}>
        {(nav) => <VideoPlayerView key={openVideo.id} video={openVideo} user={user} onBack={handleCloseVideo} nav={nav} onOpenQuiz={() => setOpenQuiz(openVideo)} />}
      </StoryBook>
    );
  } else if (openLab) {
    scene = <LabView experiment={openLab} user={user} onBack={handleCloseLab} />;
  } else if (view === 'kgs' && user) {
    scene = <KgsWorld user={user} />;
  } else if (view === 'worksheets' && user) {
    scene = (
      <Suspense fallback={<div className="py-24 text-center text-sm font-semibold text-slate-500">Loading worksheets…</div>}>
        <WorksheetsView user={user} />
      </Suspense>
    );
  } else if (view === 'profile') {
    scene = user ? (
      <StudentDashboardView user={user} onOpenVideo={handleOpenVideo} onBrowse={() => handleNavigate('library')} onOpenLab={handleOpenLab} onNavigate={handleNavigate} />
    ) : null;
  } else if (view === 'teacher' && token && (user?.role === 'teacher' || user?.role === 'admin')) {
    scene = <MarksDashboardView token={token} user={user} managed={managedGrades(user)} />;
  } else if (view === 'admin' && token && user?.role === 'admin') {
    scene = (
      <AdminPanelView token={token} currentUserId={user.id} managed={managedGrades(user)} stories={stories} onStoriesChanged={() => loadStories(token)} />
    );
  } else {
    scene = (
      <VideoLibraryView
        userRole={user?.role ?? null}
        studentGrade={user?.grade ?? null}
        onOpenVideo={handleOpenVideo}
        returnTo={returnTo}
        username={user?.username ?? null}
        onOpenLab={handleOpenLab}
        onOpenKgs={() => handleNavigate('kgs')}
        allowedGrades={user?.role === 'teacher' ? managedGrades(user) : (studentGrades(user)?.length ?? 0) > 1 ? studentGrades(user) : null}
        onOpenRetell={user ? (g) => { setOpenRetell(g); window.scrollTo({ top: 0 }); } : undefined}
        user={user}
      />
    );
  }

  // The sign-in page comes first; the library opens after signing in.
  const signIn = (
    <div className="flex min-h-screen flex-col bg-[#F8F9FB] text-slate-900">
      <AuthModal
        variant="page"
        introStage={introStage}
        isOpen
        needsAdminSetup={needsAdminSetup}
        onClose={() => undefined}
        onAuthenticated={handleAuthenticated}
      />
    </div>
  );

  const isStudent = !!user && user.role === 'student';
  const journeyHash = typeof location !== 'undefined' && location.hash === '#journey';
  void SEASON;
  void seasonClosedFor;
  void WinnersLoop;
  const app = user && !isStudent && journeyHash ? (
    // Grades 1–9: the 30-level map; KG1–KG3: one interactive game a day (same world).
    <JourneyView key={`journey-${user.username}`} user={user} onLogout={handleLogout} />
  ) : user && (
    <div className={`flex min-h-screen flex-col bg-[#F8F9FB] text-slate-900 ${LITE ? 'lite-motion' : ''}`}>
      <SceneSweep token={sweep} dip={tx === 'open' || tx === 'close'} />
      <TopBar
        currentView={view}
        onNavigate={handleNavigate}
        user={user}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
      />
      <WinnerPhotoPrompt key={`photo-${user.username}`} user={user} />
      <WinnersAutoShow key={`show-${user.username}`} user={user} />

      {user && (
        <div className="welcome-bar">
          <div className="mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 pt-3 sm:px-6 lg:px-8">
            <div className="welcome-glass flex items-center gap-3 px-3.5 py-2.5 sm:px-4">
              <span aria-hidden="true" className="welcome-orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold">
                {user.fullName.trim().slice(0, 1).toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="welcome-label text-xs font-medium">Welcome · أهلاً</p>
                <p dir="auto" className="welcome-name truncate text-lg font-bold leading-tight sm:text-xl">
                  {user.fullName}
                </p>
              </div>
              {user.role === 'student' && user.grade !== null && user.grade !== undefined ? (
                <span className="welcome-chip ms-auto shrink-0 rounded-full px-3 py-1 text-xs font-semibold">{gradeLabel(user.grade)}</span>
              ) : user.role !== 'student' ? (
                <span className="welcome-chip ms-auto shrink-0 rounded-full px-3 py-1 text-xs font-semibold capitalize">
                  {user.role}
                  {managedGrades(user) ? ` · ${gradesLabel(managedGrades(user)!)}` : ''}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      )}

      {(view === 'profile' || view === 'library') && !openVideo && !openQuiz && !openLab && openRetell === null && (
        <WinnersCountdown />
      )}
      {(view === 'profile' || view === 'library') && !openVideo && !openQuiz && !openLab && openRetell === null && (
        <WinnersBanner key={`win-${user.username}`} user={user} />
      )}

      {/* Inline non-blocking first-run admin setup prompt */}
      {needsAdminSetup && !user && (
        <div className="border-b border-amber-200 bg-amber-50/90">
          <div className="mx-auto flex max-w-7xl 2xl:max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
            <p className="text-xs font-medium text-amber-950">
              First-run setup: Claim the initial Administrator account to manage student logins,
              stories, and quizzes.
            </p>
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="rounded-md bg-[#8B1E24] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#73171C] whitespace-nowrap shrink-0"
            >
              Setup Admin Account
            </button>
          </div>
        </div>
      )}

      <main className="flex-1 overflow-x-clip">
        <AnimatePresence mode="wait" initial={false} custom={{ tx, reduced }}>
          <Scene key={sceneKey} tx={tx} reduced={reduced} zoomPoint={zoomPoint} returnId={returnTo?.id ?? null} sceneRef={sceneRef}>
            {scene}
          </Scene>
        </AnimatePresence>
      </main>

      {canGoBack && <FloatingBack onBack={handleBack} />}

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl 2xl:max-w-[1600px] flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>Phoenix Academy · Rise. Learn. Achieve. · KG–Grade 9 Bilingual Library</p>
          <p>English &amp; Arabic Reading Comprehension Portal</p>
        </div>
      </footer>

      <AuthModal
        isOpen={authModalOpen}
        needsAdminSetup={needsAdminSetup}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={handleAuthenticated}
      />
    </div>
  );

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
              exit={
                reduced
                  ? { opacity: 0, transition: { duration: 0.15 } }
                  : { opacity: 0, scale: 1.05, transition: { duration: 0.45, ease: EASE_OUT_SCENE } }
              }
            >
              {resuming ? (
                <div className="flex min-h-screen items-center justify-center bg-[#F8F9FB] text-sm font-semibold text-slate-500">
                  Signing you in… · جارٍ تسجيل الدخول…
                </div>
              ) : (
                signIn
              )}
            </m.div>
          ) : (
            // After signing in the library opens like an iris from the centre of the screen.
            <m.div
              key="app"
              initial={
                reduced || LITE ? { opacity: 0 } : { opacity: 1, clipPath: `circle(0px at 50% 42vh)` }
              }
              animate={{
                opacity: 1,
                ...(reduced || LITE ? {} : { clipPath: `circle(${irisR}px at 50% 42vh)` }),
                transition: { duration: reduced ? 0.2 : DUR.reveal, ease: EASE_IN_SCENE },
                ...(reduced || LITE ? {} : { transitionEnd: { clipPath: 'none' } }),
              }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
            >
              {user && <LibraryGate user={user}>{app}</LibraryGate>}
            </m.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  );
}

interface SceneProps {
  tx: SceneTransition;
  reduced: boolean;
  zoomPoint: { x: number; y: number } | null;
  returnId: string | null;
  sceneRef: React.MutableRefObject<HTMLElement | null>;
  children: ReactNode;
}

/** One "shot": a page of the site that enters and leaves with the transition chosen when navigating. */
function Scene({ tx, reduced, zoomPoint, returnId, sceneRef, children }: SceneProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    sceneRef.current = el;
    if (!el) return;
    if (tx === 'open') {
      window.scrollTo({ top: 0, behavior: 'instant' });
      aimZoom(el, zoomPoint);
    } else if (tx === 'close' && returnId) {
      // The library has already scrolled its card back into place: grow back out of that card.
      const card = el.querySelector<HTMLElement>(`[data-video-id="${CSS.escape(returnId)}"]`);
      if (card) {
        const o = pageOffset(card);
        aimZoom(el, { x: o.left + card.offsetWidth / 2, y: o.top + card.offsetHeight / 2 - window.scrollY });
      } else aimZoom(el, zoomPoint);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    // Only when this scene first appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <m.div ref={ref} custom={{ tx, reduced }} variants={sceneVariants} initial="initial" animate="enter" exit="exit">
      {children}
    </m.div>
  );
}
