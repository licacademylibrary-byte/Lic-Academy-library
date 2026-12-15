// A grade's leaderboard: every student's overall progress (0–100%), best first, with the parts behind it.
import { ChevronDown, Medal, RefreshCw, School, Trophy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { gradeLabel } from '../grades';
import { PART_LABEL, fmtPct, loadBoard, myParts, onProgressSent, overall, partPct, pushMyProgress, retellAuth, type BoardRow, type Part } from '../leaderboard';
import type { UserAccount } from '../types';
import { loadCatalog } from '../videoLibrary';

interface Props {
  user: UserAccount;
  grade: number;
  /** Staff: the grade's class list, so students who haven't started yet show at 0%. */
  roster?: Array<{ username: string; fullName: string }>;
  /** Show only the top rows until "Show everyone" is pressed. */
  top?: number;
  /** The whole school (every grade) instead of one grade. */
  school?: boolean;
}

type State = { status: 'loading' } | { status: 'ok'; rows: BoardRow[] } | { status: 'not-set-up' | 'no-access' | 'error' };

const MEDAL = ['#E8B10E', '#9AA6B2', '#C27A3A'];

export function GradeLeaderboard({ user, grade, roster, top = 10, school = false }: Props) {
  const [state, setState] = useState<State>({ status: 'loading' });
  const [open, setOpen] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const [tick, setTick] = useState(0);
  // Background refreshes (another student's progress, this student's new quiz) keep the list on screen.
  const [quiet, setQuiet] = useState(0);
  const seenQuiet = useRef(0);
  const me = user.username.toLowerCase();

  // Live: refresh every 15 seconds while the board is on screen, when the page comes back into view,
  // and right after this device sends new progress.
  useEffect(() => {
    const bump = () => { if (document.visibilityState === 'visible') setQuiet((q) => q + 1); };
    const every = window.setInterval(bump, 15000);
    document.addEventListener('visibilitychange', bump);
    window.addEventListener('focus', bump);
    const off = onProgressSent(bump);
    return () => {
      window.clearInterval(every);
      document.removeEventListener('visibilitychange', bump);
      window.removeEventListener('focus', bump);
      off();
    };
  }, []);

  useEffect(() => {
    let live = true;
    const silent = quiet !== seenQuiet.current && state.status === 'ok';
    seenQuiet.current = quiet;
    if (!silent) setState({ status: 'loading' });
    (async () => {
      const auth = retellAuth(user, grade);
      if (!auth) return live && setState({ status: 'no-access' });
      if (user.role === 'student' && !silent) await pushMyProgress(user); // so the student's own line is current
      try {
        let rows = await loadBoard(auth, school);
        // The student's own line comes from this device too, so it moves the moment they finish something,
        // before the marks sheet has it: each part shows the higher of this device and the sheet.
        if (user.role === 'student') {
          const local = await myParts(user, await loadCatalog());
          const sheet = rows.find((r) => r.username.toLowerCase() === me);
          const parts = local.map((p) => {
            const s = sheet?.parts.find((x) => x.id === p.id);
            return s && s.done > p.done ? { ...p, done: Math.min(p.total, s.done) } : p;
          });
          const mine = { username: me, name: user.fullName, parts, percent: overall(parts), updated: new Date().toISOString(), ...(school ? { grade: user.grade as number } : {}) };
          rows = [...rows.filter((r) => r.username.toLowerCase() !== me), mine];
        }
        for (const s of roster ?? []) {
          if (!rows.some((r) => r.username.toLowerCase() === s.username.toLowerCase())) {
            rows.push({ username: s.username, name: s.fullName, parts: [], percent: 0, updated: '' });
          }
        }
        rows.sort((a, b) => b.percent - a.percent || a.name.localeCompare(b.name));
        if (live) setState({ status: 'ok', rows });
      } catch (e) {
        const msg = e instanceof Error ? e.message : '';
        if (live && !silent) setState({ status: msg === 'not set up' ? 'not-set-up' : msg === 'not allowed' ? 'no-access' : 'error' });
      }
    })();
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, grade, roster, tick, quiet, me, school]);

  // Equal percentages share a rank (1, 2, 2, 4 …).
  const rows = state.status === 'ok' ? state.rows : [];
  const ranks = rows.map((r, i) => (i > 0 && rows[i - 1].percent === r.percent ? -1 : i + 1));
  for (let i = 1; i < ranks.length; i++) if (ranks[i] === -1) ranks[i] = ranks[i - 1];
  const myIndex = rows.findIndex((r) => r.username.toLowerCase() === me);
  const shown = all ? rows : rows.filter((_, i) => i < top || i === myIndex);

  return (
    <section aria-labelledby={`board-${school ? 'school' : grade}-h`} className="surface-card mt-5 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id={`board-${school ? 'school' : grade}-h`} className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
          {school ? <School className="h-5 w-5 text-[var(--brand)]" aria-hidden="true" /> : <Trophy className="h-5 w-5 text-[var(--brand)]" aria-hidden="true" />} {school ? 'Whole school leaderboard' : `${gradeLabel(grade)} leaderboard`}
        </h2>
        <button
          type="button"
          onClick={() => setTick((t) => t + 1)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${state.status === 'loading' ? 'animate-spin' : ''}`} aria-hidden="true" /> Refresh
        </button>
      </div>
      <p className="mt-1 text-sm text-slate-600">
        {school ? 'Every student from KG to Grade 9, each measured against everything in their own grade.' : `Progress out of 100% in everything ${gradeLabel(grade)} has.`} Every part counts the same: video and reading story quizzes, retelling, Science Lab, worksheets and the daily word challenge. Tap a name to see each part.
      </p>

      {state.status === 'loading' && <p className="mt-4 text-sm font-semibold text-slate-500">Loading the leaderboard…</p>}
      {state.status === 'not-set-up' && (
        <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">{school ? 'The school leaderboard is coming soon.' : "The leaderboard isn't connected to the school's marks sheet yet."}</p>
      )}
      {state.status === 'no-access' && <p className="mt-4 text-sm text-slate-600">Sign in again to see the leaderboard.</p>}
      {state.status === 'error' && <p className="mt-4 text-sm text-slate-600">The leaderboard couldn't load. Check the connection and press Refresh.</p>}
      {state.status === 'ok' && rows.length === 0 && <p className="mt-4 text-sm text-slate-600">No progress yet. Watch a story to be the first!</p>}

      {state.status === 'ok' && rows.length > 0 && (
        <ol className="mt-4 space-y-2">
          {shown.map((r) => {
            const i = rows.indexOf(r);
            const rank = ranks[i];
            const mine = i === myIndex;
            const isOpen = open === r.username;
            return (
              <li key={r.username} className={`rounded-xl border ${mine ? 'border-[var(--brand)] bg-[var(--surface-2)]' : 'border-slate-200'}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : r.username)}
                  className="flex w-full items-center gap-3 px-3 py-2.5 text-left"
                >
                  <span className="flex w-8 shrink-0 justify-center text-sm font-bold text-slate-700">
                    {rank <= 3 && r.percent > 0 ? <Medal className="h-5 w-5" style={{ color: MEDAL[rank - 1] }} aria-label={`Rank ${rank}`} /> : rank}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex min-w-0 items-center gap-1.5 text-sm font-semibold text-slate-900">
                      <span dir="auto" className="min-w-0 truncate">{r.name || r.username}</span>
                      {mine && <span className="shrink-0 text-xs font-semibold text-[var(--brand)]">(you)</span>}
                      {school && typeof r.grade === 'number' && Number.isFinite(r.grade) && (
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">{gradeLabel(r.grade)}</span>
                      )}
                    </span>
                    <span className="mt-1 block h-2 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
                      <span className="block h-full rounded-full bg-[var(--brand)]" style={{ width: `${r.percent}%` }} />
                    </span>
                  </span>
                  <span className="w-12 shrink-0 text-right text-sm font-bold tabular-nums text-slate-900">{fmtPct(r.percent)}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {isOpen && <Parts parts={r.parts} />}
              </li>
            );
          })}
        </ol>
      )}
      {state.status === 'ok' && rows.length > shown.length && (
        <button type="button" onClick={() => setAll(true)} className="mt-3 text-sm font-semibold text-[var(--brand)] hover:underline">
          Show everyone ({rows.length})
        </button>
      )}
    </section>
  );
}

function Parts({ parts }: { parts: Part[] }) {
  if (!parts.length) return <p className="px-3 pb-3 text-xs text-slate-500">Hasn't started yet.</p>;
  return (
    <ul className="grid gap-x-6 gap-y-1.5 px-3 pb-3 sm:grid-cols-2">
      {parts.map((p) => (
        <li key={p.id} className="flex items-center justify-between gap-3 text-xs text-slate-600">
          <span>
            {PART_LABEL[p.id]} <span className="text-slate-400">· {p.id === 'daily' ? `${Math.round(p.done)} of ${p.total} days right` : p.id === 'retell' ? `${Math.round(p.done)} of ${p.total}` : `${p.total} in all`}</span>
          </span>
          <span className="font-semibold tabular-nums text-slate-800">{Math.round(partPct(p))}%</span>
        </li>
      ))}
    </ul>
  );
}
