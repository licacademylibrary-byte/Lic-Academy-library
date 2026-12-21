// Wraps one KGS activity: header with instructions (read aloud), sound controls, progress, celebrations,
// and the finish screen with stars, badges and replay.
import { ArrowLeft, Mic, MicOff, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { submitResult } from '../quizzes';
import type { UserAccount } from '../types';
import { getPrefs, onPrefs, say, setPrefs, sfx, stopSpeaking } from './audio';
import { recordPlay, type KgsBadge, type Level } from './progress';
import { progressId, type GameApi, type GameDef, type Lang } from './types';

const PRAISE = ['Great job!', 'Super!', 'Well done!', 'Amazing!', 'You got it!', 'Fantastic!', 'Brilliant!'];
const PRAISE_AR = ['أحسنت!', 'رائع!', 'ممتاز!', 'برافو!', 'شاطر!'];
export const AR_STARS: Record<number, string> = { 1: 'نجمة واحدة', 2: 'نجمتين', 3: 'ثلاث نجوم' };
export const LEVEL_NAME: Record<Level, string> = { 1: 'KG1', 2: 'KG2', 3: 'KG3' };

export function starsFor(score: number, total: number) {
  const r = total ? score / total : 1;
  return r >= 0.9 ? 3 : r >= 0.6 ? 2 : 1;
}

interface Props {
  game: GameDef;
  level: Level;
  lang: Lang;
  user: UserAccount | null;
  dailyIds: string[];
  onBack: () => void;
  /** Called once when the activity is finished, with the stars won (the season journey records the day). */
  onDone?: (stars: number) => void;
}

export function GameShell({ game, level, lang, user, dailyIds, onBack, onDone }: Props) {
  const [run, setRun] = useState(0);
  const [prog, setProg] = useState<[number, number]>([0, 0]);
  const [burst, setBurst] = useState<{ n: number; text: string } | null>(null);
  const [shake, setShake] = useState(false);
  const [result, setResult] = useState<null | { stars: number; score: number; total: number; badges: KgsBadge[]; daily: boolean; improved: boolean }>(null);
  const [prefs, setP] = useState(getPrefs());
  useEffect(() => onPrefs(() => setP(getPrefs())), []);
  const how = game.howTo[level];
  const finished = useRef(false);

  const api: GameApi = useMemo(
    () => ({
      correct: (praise) => {
        sfx.correct();
        const list = lang === 'ar' ? PRAISE_AR : PRAISE;
        setBurst({ n: Date.now(), text: praise ?? list[Math.floor(Math.random() * list.length)] });
      },
      wrong: () => {
        sfx.wrong();
        setShake(false);
        requestAnimationFrame(() => setShake(true));
      },
      say: (text, l, opts) => {
        say(text, l ?? 'en', opts);
      },
      progress: (d, t) => setProg([d, t]),
      finish: (score, total) => {
        if (finished.current) return;
        finished.current = true;
        const stars = starsFor(score, total);
        const r = recordPlay(user?.username, progressId(game, lang), level, stars, dailyIds);
        onDone?.(stars);
        window.setTimeout(() => {
          sfx.win();
          say(lang === 'ar' ? `أحسنت! ربحت ${AR_STARS[stars]}` : `Hooray! You won ${stars} star${stars > 1 ? 's' : ''}!`, lang);
          setResult({ stars, score, total, badges: r.newBadges, daily: r.dailyComplete, improved: r.improved });
        }, 700);
        // KG teachers see activity results in the Teacher Hub, like story quizzes.
        void submitResult(user, {
          videoId: `kgs-${progressId(game, lang)}-kg${level}`,
          title: `KGS World · ${game.title}${progressId(game, lang) !== game.id ? ' (Arabic)' : ''} (${LEVEL_NAME[level]})`,
          grade: level - 4,
          score: stars,
          total: 3,
          answers: [score, total],
          at: new Date().toISOString(),
        });
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [run, level, lang],
  );

  useEffect(() => {
    if (!shake) return;
    const t = window.setTimeout(() => setShake(false), 450);
    return () => window.clearTimeout(t);
  }, [shake]);

  useEffect(() => {
    if (!burst) return;
    const t = window.setTimeout(() => setBurst(null), 1100);
    return () => window.clearTimeout(t);
  }, [burst]);

  // Read the instructions when the activity starts.
  useEffect(() => {
    const t = window.setTimeout(() => say(lang === 'ar' ? how.ar : how.en, lang), 450);
    return () => {
      window.clearTimeout(t);
      stopSpeaking();
    };
  }, [run, level, lang, how]);

  function replay() {
    finished.current = false;
    setResult(null);
    setProg([0, 0]);
    setRun((n) => n + 1);
  }

  const Game = game.Component;
  const style = { '--kg-a': game.colors[0], '--kg-b': game.colors[1] } as React.CSSProperties;
  return (
    <div className="kgs-game" style={style}>
      <div className="kgs-game-top">
        <button type="button" onClick={() => { stopSpeaking(); onBack(); }} className="kgs-round-btn" aria-label="Back to KGS World">
          <ArrowLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <div className="kgs-game-title">
          <span className="kgs-game-emoji" aria-hidden="true">{game.emoji}</span>
          <div className="min-w-0">
            {lang === 'ar' ? (
              <>
                <h1 lang="ar" dir="rtl" className="kgs-h1 font-arabic">{game.titleAr}</h1>
                <p className="kgs-sub">{game.title} · {LEVEL_NAME[level]}</p>
              </>
            ) : (
              <>
                <h1 className="kgs-h1">{game.title}</h1>
                <p lang="ar" dir="rtl" className="kgs-sub font-arabic">{game.titleAr} · {LEVEL_NAME[level]}</p>
              </>
            )}
          </div>
        </div>
        <div className="kgs-game-tools">
          <button type="button" onClick={() => say(lang === 'ar' ? how.ar : how.en, lang, { force: true })} className="kgs-round-btn kgs-hear" aria-label="Hear the instructions">
            <Volume2 className="h-6 w-6" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setPrefs({ sfx: !prefs.sfx })} className="kgs-round-btn" aria-pressed={!prefs.sfx} aria-label={prefs.sfx ? 'Turn sound effects off' : 'Turn sound effects on'}>
            {prefs.sfx ? <Volume2 className="h-5 w-5" aria-hidden="true" /> : <VolumeX className="h-5 w-5" aria-hidden="true" />}
            <span className="kgs-tool-label">FX</span>
          </button>
          <button type="button" onClick={() => setPrefs({ voice: !prefs.voice })} className="kgs-round-btn" aria-pressed={!prefs.voice} aria-label={prefs.voice ? 'Turn the voice off' : 'Turn the voice on'}>
            {prefs.voice ? <Mic className="h-5 w-5" aria-hidden="true" /> : <MicOff className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <p className="kgs-howto" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {lang === 'ar' ? how.ar : how.en}
      </p>
      {prog[1] > 0 && !result && (
        <div className="kgs-track" role="progressbar" aria-valuemin={0} aria-valuemax={prog[1]} aria-valuenow={prog[0]} aria-label="Progress">
          {Array.from({ length: prog[1] }, (_, i) => (
            <span key={i} className={i < prog[0] ? 'is-done' : i === prog[0] ? 'is-now' : ''} aria-hidden="true">{i < prog[0] ? '⭐' : ''}</span>
          ))}
        </div>
      )}

      <div className={`kgs-board ${shake ? 'kgs-shake' : ''}`}>
        {!result && <Game key={run} level={level} lang={lang} api={api} />}
        {result && (
          <div className="kgs-finish" role="status">
            <div className="kgs-confetti" aria-hidden="true">
              {Array.from({ length: 18 }, (_, i) => (
                <i key={i} style={{ '--i': i } as React.CSSProperties}>{['⭐', '🎉', '🌈', '✨', '🎈', '💖'][i % 6]}</i>
              ))}
            </div>
            <p className="kgs-finish-title">{lang === 'ar' ? 'أحسنت!' : 'Hooray! Well done!'}</p>
            <div className="kgs-finish-stars" aria-label={`${result.stars} of 3 stars`}>
              {[1, 2, 3].map((s) => (
                <span key={s} className={s <= result.stars ? 'is-on' : ''} style={{ animationDelay: `${0.2 + s * 0.25}s` }}>⭐</span>
              ))}
            </div>
            {result.total > 0 && <p className="kgs-finish-score">{result.score} / {result.total} {lang === 'ar' ? 'صحيح من المحاولة الأولى' : 'right the first time'}</p>}
            {result.improved && <p className="kgs-pill">{lang === 'ar' ? 'رقم قياسي جديد!' : 'New best!'}</p>}
            {result.daily && <p className="kgs-pill is-gold">📅 {lang === 'ar' ? 'أنهيت تحدي اليوم!' : 'Daily challenge complete!'}</p>}
            {result.badges.length > 0 && (
              <div className="kgs-new-badges">
                <p className="font-bold">{lang === 'ar' ? 'شارة جديدة!' : 'New badge!'}</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {result.badges.map((b) => (
                    <span key={b.id} className="kgs-badge-new"><span className="text-4xl" aria-hidden="true">{b.emoji}</span>{lang === 'ar' ? b.titleAr : b.title}</span>
                  ))}
                </div>
              </div>
            )}
            <div className="kgs-finish-actions">
              <button type="button" onClick={replay} className="kgs-big-btn is-alt">
                <RotateCcw className="h-6 w-6" aria-hidden="true" /> {lang === 'ar' ? 'العب مرة أخرى' : 'Play again'}
              </button>
              <button type="button" onClick={onBack} className="kgs-big-btn">
                🌈 {lang === 'ar' ? 'عالم الروضة' : 'Back to the World'}
              </button>
            </div>
          </div>
        )}
      </div>

      {burst && (
        <div key={burst.n} className="kgs-burst" aria-live="polite">
          <span className="kgs-burst-text">{burst.text}</span>
          {Array.from({ length: 10 }, (_, i) => (
            <i key={i} style={{ '--i': i } as React.CSSProperties} aria-hidden="true">{i % 2 ? '⭐' : '✨'}</i>
          ))}
        </div>
      )}
    </div>
  );
}
