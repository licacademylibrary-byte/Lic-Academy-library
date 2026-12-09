// 🌈 KGS Interactive World: the kindergarten playground hub (activities, daily challenge, trophy room).
import { Mic, MicOff, Trophy, Volume2, VolumeX } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useBackStep } from '../back';
import { isKg, studentGrades } from '../grades';
import type { UserAccount } from '../types';
import { getPrefs, onPrefs, say, setPrefs, sfx, stopSpeaking } from './audio';
import { GAMES } from './games';
import { GameShell, LEVEL_NAME } from './GameShell';
import { badgesFor, bestStars, dailyChallenge, loadBook, onBookChange, setCategories, totalStars, type Level } from './progress';
import { CATEGORIES, progressId, type GameDef, type Lang } from './types';

setCategories(Object.fromEntries(CATEGORIES.map((c) => [c.id, GAMES.filter((g) => g.cat === c.id).map((g) => g.id)])));

// What each level plays, following the school's progression: KG1 = letters only (English A–Z and Arabic أ–ي,
// no words); KG2 = words and numbers; KG3 = every activity. KG1/KG2 cards each fix their language.
interface Slot { id: string; lang?: Lang }
interface LevelSection { id: string; title: string; titleAr: string; emoji: string; games: Slot[] }
const LEVEL_SECTIONS: Partial<Record<Level, LevelSection[]>> = {
  1: [
    { id: 'en-letters', title: 'English Letters (A–Z)', titleAr: 'الحروف الإنجليزية (A–Z)', emoji: '🔤', games: [{ id: 'alphabet', lang: 'en' }] },
    { id: 'ar-letters', title: 'Arabic Letters (أ–ي)', titleAr: 'الحروف العربية (أ–ي)', emoji: '🔤', games: [{ id: 'alphabet', lang: 'ar' }] },
  ],
  2: [
    { id: 'en-words', title: 'English Word Activities', titleAr: 'أنشطة الكلمات الإنجليزية', emoji: '🍎', games: [{ id: 'words', lang: 'en' }, { id: 'listen', lang: 'en' }] },
    { id: 'ar-words', title: 'Arabic Word Activities', titleAr: 'أنشطة الكلمات العربية', emoji: '🐫', games: [{ id: 'words', lang: 'ar' }, { id: 'listen', lang: 'ar' }] },
    { id: 'numbers', title: 'Number Activities', titleAr: 'أنشطة الأرقام', emoji: '🔢', games: [{ id: 'counting' }, { id: 'numbers' }] },
  ],
};
const levelGameIds = (level: Level) => (LEVEL_SECTIONS[level] ? [...new Set(LEVEL_SECTIONS[level]!.flatMap((s) => s.games.map((g) => g.id)))] : GAMES.map((g) => g.id));

const LEVEL_KEY = 'lic-kgs-level';
const LANG_KEY = 'lic-kgs-lang';

export function KgsWorld({ user }: { user: UserAccount | null }) {
  const u = user?.username ?? null;
  // A KG student stays on their own level; a student given several levels may switch between them.
  const ownLevel: Level | null = user?.role === 'student' && isKg(user.grade) && (studentGrades(user)?.length ?? 1) === 1 ? ((user.grade! + 4) as Level) : null;
  const [level, setLevel] = useState<Level>(() => {
    if (ownLevel) return ownLevel;
    try {
      const v = Number(localStorage.getItem(LEVEL_KEY));
      return (v === 1 || v === 2 || v === 3 ? v : 1) as Level;
    } catch {
      return 1;
    }
  });
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });
  const [tab, setTab] = useState<'play' | 'trophies'>('play');
  const [open, setOpen] = useState<{ game: GameDef; lang: Lang } | null>(null);
  const closeGame = useCallback(() => {
    stopSpeaking();
    setOpen(null);
  }, []);
  useBackStep(Boolean(open), closeGame); // the site's Back button leaves the game first
  const [book, setBook] = useState(() => loadBook(u));
  const [prefs, setP] = useState(getPrefs());
  useEffect(() => onPrefs(() => setP(getPrefs())), []);
  useEffect(() => onBookChange(() => setBook(loadBook(u))), [u]);
  useEffect(() => {
    try {
      if (!ownLevel) localStorage.setItem(LEVEL_KEY, String(level));
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* not remembered */
    }
  }, [level, lang, ownLevel]);

  const daily = useMemo(() => dailyChallenge(levelGameIds(level), book.daily.date), [book.daily.date, level]);
  const stars = totalStars(book);
  const badges = badgesFor(book);
  const T = (en: string, ar: string) => (lang === 'ar' ? ar : en);

  function start(g: GameDef, gameLang: Lang = lang) {
    sfx.pop();
    setOpen({ game: g, lang: gameLang });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

  if (open) {
    return (
      <div className="kgs-world mx-auto max-w-6xl px-3 py-5 sm:px-6">
        <GameShell game={open.game} level={level} lang={open.lang} user={user} dailyIds={daily} onBack={() => setOpen(null)} />
      </div>
    );
  }

  return (
    <div className="kgs-world mx-auto max-w-6xl px-3 py-5 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <header className="kgs-hero">
        <div className="kgs-hero-friends" aria-hidden="true">
          {['🦁', '🐰', '🦄', '🐻', '🐸', '🐥'].map((e, i) => (
            <span key={e} style={{ '--i': i } as React.CSSProperties}>{e}</span>
          ))}
        </div>
        <p className="kgs-hero-kicker">Phoenix Academy</p>
        <h1 className="kgs-hero-title">🌈 KGS INTERACTIVE WORLD</h1>
        <p lang="ar" dir="rtl" className="kgs-hero-ar font-arabic">عالم الروضة التفاعلي</p>
        <div className="kgs-hero-bar">
          <span className="kgs-hero-stars" aria-label={`${stars} stars`}>⭐ {stars}</span>
          {ownLevel ? (
            <span className="kgs-level-chip">{LEVEL_NAME[level]}</span>
          ) : (
            <div role="group" aria-label="Level" className="kgs-level-pick">
              {([1, 2, 3] as Level[]).map((l) => (
                <button key={l} type="button" aria-pressed={level === l} onClick={() => { setLevel(l); sfx.tap(); }}>{LEVEL_NAME[l]}</button>
              ))}
            </div>
          )}
          <div role="group" aria-label="Instructions language" className="kgs-level-pick">
            <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>English</button>
            <button type="button" aria-pressed={lang === 'ar'} onClick={() => setLang('ar')} className="font-arabic">عربي</button>
          </div>
          <button type="button" className="kgs-round-btn" onClick={() => setPrefs({ sfx: !prefs.sfx })} aria-pressed={!prefs.sfx} aria-label={prefs.sfx ? 'Turn sound effects off' : 'Turn sound effects on'}>
            {prefs.sfx ? <Volume2 className="h-5 w-5" aria-hidden="true" /> : <VolumeX className="h-5 w-5" aria-hidden="true" />}
          </button>
          <button type="button" className="kgs-round-btn" onClick={() => setPrefs({ voice: !prefs.voice })} aria-pressed={!prefs.voice} aria-label={prefs.voice ? 'Turn the voice off' : 'Turn the voice on'}>
            {prefs.voice ? <Mic className="h-5 w-5" aria-hidden="true" /> : <MicOff className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
        <div role="tablist" aria-label="KGS World" className="kgs-tabs">
          <button role="tab" type="button" aria-selected={tab === 'play'} onClick={() => setTab('play')}>🎮 {T('Play', 'العب')}</button>
          <button role="tab" type="button" aria-selected={tab === 'trophies'} onClick={() => setTab('trophies')}>
            <Trophy className="h-5 w-5" aria-hidden="true" /> {T('Trophy Room', 'غرفة الجوائز')}
          </button>
        </div>
      </header>

      {tab === 'play' ? (
        <>
          <section className="kgs-daily" aria-labelledby="kgs-daily-h">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="kgs-daily-h" className="kgs-h2">📅 {T("Today's challenge", 'تحدي اليوم')}</h2>
              <span className="kgs-pill is-gold">{book.daily.done.filter((d) => daily.includes(d)).length} / 3</span>
            </div>
            <div className="kgs-daily-row">
              {daily.map((id) => {
                const g = GAMES.find((x) => x.id === id)!;
                const done = book.daily.done.includes(id);
                return (
                  <button key={id} type="button" className={`kgs-daily-item ${done ? 'is-done' : ''}`} onClick={() => start(g)} style={{ '--kg-a': g.colors[0], '--kg-b': g.colors[1] } as React.CSSProperties}>
                    <span className="text-4xl" aria-hidden="true">{g.emoji}</span>
                    <span className="font-bold">{lang === 'ar' ? g.titleAr : g.title}</span>
                    <span aria-hidden="true">{done ? '✅' : '▶️'}</span>
                    <span className="sr-only">{done ? 'done' : 'not done yet'}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {(LEVEL_SECTIONS[level] ?? CATEGORIES.map((c) => ({ ...c, games: GAMES.filter((g) => g.cat === c.id).map((g): Slot => ({ id: g.id })) }))).map((c) => (
            <section key={c.id} className="kgs-cat" aria-labelledby={`kgs-cat-${c.id}`}>
              <h2 id={`kgs-cat-${c.id}`} className="kgs-h2">
                <span aria-hidden="true">{c.emoji}</span> {lang === 'ar' ? c.titleAr : c.title}
              </h2>
              <div className="kgs-cards">
                {c.games.map((slot, i) => {
                  const g = GAMES.find((x) => x.id === slot.id)!;
                  const gl: Lang = slot.lang ?? lang;
                  const s = bestStars(book, progressId(g, gl), level);
                  const title = gl === 'ar' ? g.titleAr : g.title;
                  const skill = gl === 'ar' && g.skillsAr ? g.skillsAr[level] : g.skills[level];
                  return (
                    <button
                      key={`${g.id}-${gl}`}
                      type="button"
                      onClick={() => start(g, gl)}
                      className="kgs-card"
                      data-game={slot.lang ? `${g.id}-${slot.lang}` : g.id}
                      dir={gl === 'ar' ? 'rtl' : 'ltr'}
                      style={{ '--kg-a': g.colors[0], '--kg-b': g.colors[1], '--i': i } as React.CSSProperties}
                      aria-label={`${title}. ${skill}. ${s} of 3 stars at ${LEVEL_NAME[level]}.`}
                    >
                      <span className="kgs-card-num" aria-hidden="true">{g.n}</span>
                      <span className="kgs-card-emoji" aria-hidden="true">{g.emoji}</span>
                      <span className="kgs-card-title">{title}</span>
                      <span className="kgs-card-skill">{skill}</span>
                      <span className="kgs-card-stars" aria-hidden="true">
                        {[1, 2, 3].map((k) => (
                          <span key={k} className={k <= s ? 'is-on' : ''}>★</span>
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </>
      ) : (
        <section className="kgs-trophies" aria-labelledby="kgs-tr-h">
          <h2 id="kgs-tr-h" className="kgs-h2">🏆 {T('Trophy Room', 'غرفة الجوائز')}</h2>
          <div className="kgs-trophy-head">
            <div className="kgs-trophy-big"><span aria-hidden="true">⭐</span><b>{stars}</b><small>{T('stars', 'نجمة')}</small></div>
            <div className="kgs-trophy-big"><span aria-hidden="true">🏅</span><b>{badges.filter((b) => b.earned).length}</b><small>{T('badges', 'شارة')}</small></div>
            <div className="kgs-trophy-big"><span aria-hidden="true">🎮</span><b>{new Set(Object.keys(book.games).map((k) => k.split(':')[0])).size}</b><small>{T('of 16 activities', 'من 16 نشاطاً')}</small></div>
            <div className="kgs-trophy-big"><span aria-hidden="true">📅</span><b>{book.dailyWins}</b><small>{T('daily challenges', 'تحديات يومية')}</small></div>
          </div>
          <div className="kgs-badges">
            {badges.map((b) => (
              <div key={b.id} className={`kgs-badge ${b.earned ? 'is-earned' : ''}`}>
                <span className="kgs-badge-emoji" aria-hidden="true">{b.emoji}</span>
                <span className="font-bold">{lang === 'ar' ? b.titleAr : b.title}</span>
                <span className="text-xs">{b.detail}</span>
                {!b.earned && (
                  <span className="kgs-badge-bar" aria-label={`${b.have} of ${b.need}`}>
                    <i style={{ width: `${(b.have / b.need) * 100}%` }} />
                  </span>
                )}
              </div>
            ))}
          </div>
          <h3 className="kgs-h3">{T('Completed activities', 'الأنشطة المكتملة')}</h3>
          {Object.keys(book.games).length === 0 ? (
            <p className="kgs-empty">{T('Play an activity to fill your trophy room!', 'العب نشاطاً لتملأ غرفة الجوائز!')}</p>
          ) : (
            <ul className="kgs-done-list">
              {GAMES.filter((g) => ([1, 2, 3] as Level[]).some((l) => book.games[`${g.id}:${l}`])).map((g) => (
                <li key={g.id}>
                  <button type="button" onClick={() => start(g)} className="kgs-done-item">
                    <span className="text-3xl" aria-hidden="true">{g.emoji}</span>
                    <span className="min-w-0 flex-1 text-start">
                      <span className="block font-bold">{lang === 'ar' ? g.titleAr : g.title}</span>
                      <span className="flex flex-wrap gap-x-3 text-sm">
                        {([1, 2, 3] as Level[]).map((l) => {
                          const r = book.games[`${g.id}:${l}`];
                          return r ? <span key={l}>{LEVEL_NAME[l]} {'⭐'.repeat(r.best)}<span className="opacity-60"> ×{r.plays}</span></span> : null;
                        })}
                      </span>
                    </span>
                    <span aria-hidden="true">🔁</span>
                    <span className="sr-only">Play again</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {book.history.length > 0 && (
            <>
              <h3 className="kgs-h3">{T('Recently played', 'لعبت مؤخراً')}</h3>
              <ul className="kgs-history">
                {book.history.slice(0, 8).map((h, i) => {
                  const g = GAMES.find((x) => x.id === h.id);
                  return g ? (
                    <li key={i}>
                      <span aria-hidden="true">{g.emoji}</span> {lang === 'ar' ? g.titleAr : g.title} · {LEVEL_NAME[h.level]} · {'⭐'.repeat(h.stars)}
                      <span className="opacity-60"> · {new Date(h.at).toLocaleDateString()}</span>
                    </li>
                  ) : null;
                })}
              </ul>
            </>
          )}
          <button type="button" className="kgs-big-btn mt-6" onClick={() => { setTab('play'); say(T("Let's play!", 'هيا نلعب!'), lang); }}>
            🎮 {T('Back to play', 'عودة إلى اللعب')}
          </button>
        </section>
      )}
    </div>
  );
}
