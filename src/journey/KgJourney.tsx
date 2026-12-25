// The season journey for KG1–KG3: one interactive game a day on a 30-day path in the same fantasy world.
// Day n plays one activity of the child's KG level (the level's activities in turn; KG3 alternates English and
// Arabic). The next day's game opens once the previous one was played, one new game per day (Beirut time). The
// game of the day can be played again that day; earlier days keep their stars. Progress is kept on the device and
// each play also reaches the teachers' results, as KGS World games always do. Staff see every day open.
import { Lock, LogOut } from 'lucide-react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { GAMES } from '../kgs/games';
import { GameShell } from '../kgs/GameShell';
import { levelSlots } from '../kgs/levels';
import { setCategories, type Level as KgLevel } from '../kgs/progress';
import { CATEGORIES } from '../kgs/types';
import type { GameDef, Lang } from '../kgs/types';
import type { UserAccount } from '../types';
import { beirutToday } from '../winners';
import { FantasyWorld } from './FantasyWorld';
import { LevelIsle, WorldMap, finishStyle, nodeStyle } from './WorldMap';
import { PastWinners } from '../components/Winners';
import { LEVELS } from './levels';
import { ContestPopup, useContest } from './ContestPopup';

// Category lists for the KG game badges.
setCategories(Object.fromEntries(CATEGORIES.map((c) => [c.id, GAMES.filter((g) => g.cat === c.id).map((g) => g.id)])));

interface Day { n: number; game: GameDef; lang: Lang }
interface Played { n: number; stars: number; day: string }

export function kgDays(level: KgLevel): Day[] {
  const slots = levelSlots(level);
  const out: Day[] = [];
  for (let n = 1; n <= LEVELS; n++) {
    const slot = slots[(n - 1) % slots.length];
    const game = GAMES.find((g) => g.id === slot.id) ?? GAMES[0];
    const round = Math.floor((n - 1) / slots.length);
    const lang: Lang = slot.lang ?? (game.skillsAr && round % 2 === 1 ? 'ar' : 'en');
    out.push({ n, game, lang });
  }
  return out;
}

const key = (u: UserAccount) => `lic-kg-journey:${u.username.toLowerCase()}`;
function loadPlayed(u: UserAccount): Played[] {
  try {
    const v = JSON.parse(localStorage.getItem(key(u)) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
function savePlayed(u: UserAccount, list: Played[]) {
  try {
    localStorage.setItem(key(u), JSON.stringify(list));
  } catch {
    /* not kept */
  }
}

export function KgJourney({ user, level, preview, onLogout, extra }: { user: UserAccount; level: KgLevel; preview: boolean; onLogout: () => void; extra?: ReactNode }) {
  const days = useMemo(() => kgDays(level), [level]);
  const contest = useContest(user);
  const [played, setPlayed] = useState<Played[]>(() => (preview ? [] : loadPlayed(user)));
  const [open, setOpen] = useState<Day | null>(null);
  const today = beirutToday();
  const by = new Map(played.map((p) => [p.n, p]));
  const next = days.find((d) => !by.has(d.n));
  const playedToday = played.some((p) => p.day === today);
  const todays = played.find((p) => p.day === today);
  const stars = played.reduce((s, p) => s + p.stars, 0);

  // The map scrolls to today's game on load and when the child comes back from a game.
  useEffect(() => {
    if (preview || open) return;
    const t = window.setTimeout(() => document.querySelector('.jr-node.is-open, .jr-node.is-wait')?.scrollIntoView({ block: 'center', inline: 'center' }), 120);
    return () => window.clearTimeout(t);
  }, [preview, open]);

  const done = (d: Day, s: number) => {
    if (preview) return;
    const prev = by.get(d.n);
    const list = prev ? played.map((p) => (p.n === d.n ? { ...p, stars: Math.max(p.stars, s) } : p)) : [...played, { n: d.n, stars: s, day: today }];
    setPlayed(list);
    savePlayed(user, list);
  };

  if (open) {
    return (
      <div className="jr-root jr-kgj">
        <FantasyWorld />
        <div className="kgs-world mx-auto max-w-6xl px-1 py-4">
          <GameShell game={open.game} level={level} lang={open.lang} user={preview ? null : user} dailyIds={[]} onBack={() => setOpen(null)} onDone={(s) => done(open, s)} />
        </div>
      </div>
    );
  }

  let status: string;
  if (preview) status = 'Staff preview: every day is open. Nothing is saved.';
  else if (!next && !todays) status = '🎉 You played every game of the journey! · لعبتَ كلّ ألعاب الرحلة!';
  else if (playedToday) status = '⭐ Well done! A new game opens tomorrow. · أحسنت! لعبة جديدة تُفتح غدًا.';
  else status = `🎮 Today's game is ready! · لعبة اليوم جاهزة!`;

  return (
    <div className="jr-root jr-kgj">
      <FantasyWorld />
      <PastWinners user={user} />
      <header className="jr-top">
        <div>
          <p className="jr-kicker">🎄 Christmas Season · موسم الميلاد</p>
          <p className="jr-name" dir="auto">{user.fullName}</p>
        </div>
        {extra ?? (
          <div className="jr-stats">
            <span>⭐ {stars}</span>
          </div>
        )}
        <button type="button" className="jr-out" onClick={onLogout} aria-label="Sign out · تسجيل الخروج">
          <LogOut className="h-4 w-4" aria-hidden="true" />
        </button>
      </header>
      <p className="jr-status" role="status">{status}</p>
      <button type="button" className="jr-contest-chip" onClick={contest.open}>
        🎁 Win a new phone! · اربح هاتفاً جديداً!
      </button>
      {contest.show && <ContestPopup user={user} onClose={contest.close} />}
      <WorldMap count={days.length} done={preview ? 0 : played.length} label={`kg-${level}`} demo={preview}>
        {days.map((d, i) => {
          const p = by.get(d.n);
          const isToday = !!p && p.day === today;
          const isNext = next?.n === d.n && !playedToday;
          const canOpen = preview || isToday || isNext;
          const state = preview ? 'open' : p ? (isToday ? 'open' : 'pass') : isNext ? 'open' : next?.n === d.n ? 'wait' : 'locked';
          const title = d.lang === 'ar' ? d.game.titleAr : d.game.title;
          return (
            <li key={d.n} className={`jr-node is-${state}`} style={nodeStyle(i, { '--a': d.game.colors[0], '--b': d.game.colors[1] })}>
              <button type="button" disabled={!canOpen} onClick={() => setOpen(d)} aria-label={`Day ${d.n}: ${title}`}>
                <LevelIsle i={i} badge={state === 'locked' ? <Lock className="h-4 w-4" aria-hidden="true" /> : state === 'pass' ? '⭐' : null} />
                <span className="jr-tag">
                  {!preview && (isNext || isToday) && <span className="jr-here">{isToday ? '📍 Today · اليوم' : '📍 You are here · أنت هنا'}</span>}
                  <b>Day {d.n} · اليوم {d.n}</b>
                  <small dir="auto">{title}</small>
                  {p && <small className="jr-score">{'⭐'.repeat(p.stars)}</small>}
                </span>
              </button>
            </li>
          );
        })}
        <li className="jr-finish" aria-hidden="true" style={finishStyle(days.length)}>🏰</li>
      </WorldMap>
    </div>
  );
}
