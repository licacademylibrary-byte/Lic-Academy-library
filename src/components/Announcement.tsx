// An announcement poster floating over the site. It opens at every sign-in and page load while the countdown runs
// (until the end of REVEAL_DAY, Beirut time), showing that day's poster with the days left. It closes with ✕, the
// backdrop or Escape. To announce something new, change ANNOUNCEMENT and publish.
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { UserAccount } from '../types';

const ANNOUNCEMENT = {
  id: 'leaderboard-winners-2026-12',
  /** The day the school's top 3 are revealed (Beirut date). */
  revealDay: '2026-12-22',
  /** One poster per day left: winners-d5.jpg … winners-d1.jpg, and winners-d0.jpg on the day itself. */
  image: (daysLeft: number) => `assets/announcements/winners-d${daysLeft}.jpg`,
  alt: (daysLeft: number) =>
    `Leaderboard winners: the top 3 of the whole school are revealed on Tuesday 22 December (${daysLeft === 0 ? 'today' : `${daysLeft} day${daysLeft === 1 ? '' : 's'} left`}). ` +
    '1st place: cash prize and certificate. 2nd place: gift and certificate. 3rd place: certificate. · ' +
    'الفائزون في لوحة المتصدّرين: يُعلَن أصحاب المراكز الثلاثة الأولى على مستوى المدرسة يوم الثلاثاء ٢٢ كانون الأول. ' +
    'المركز الأول: جائزة مالية وشهادة. المركز الثاني: هدية وشهادة. المركز الثالث: شهادة.',
};

/** Today's date in Beirut as YYYY-MM-DD. */
const beirutToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Beirut' }).format(new Date());
/** Whole days from today (Beirut) to the reveal day; negative once it has passed. */
function daysLeft(): number {
  const ms = Date.parse(`${ANNOUNCEMENT.revealDay}T00:00:00Z`) - Date.parse(`${beirutToday()}T00:00:00Z`);
  return Math.round(ms / 86_400_000);
}

export function Announcement({ user: _user }: { user: UserAccount }) {
  // Worked out once when the site opens for this person (each sign-in or reload).
  const [days] = useState(() => Math.min(5, daysLeft()));
  // On the reveal day itself the winners show (components/Winners.tsx) takes over from the countdown.
  const [open, setOpen] = useState(days >= 1);

  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;
  return (
    <div className="lic-ann" role="dialog" aria-modal="true" aria-label="Announcement · إعلان" onClick={close}>
      <div className="lic-ann-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="lic-ann-x" onClick={close} aria-label="Close · إغلاق" autoFocus>
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <img src={`${import.meta.env.BASE_URL}${ANNOUNCEMENT.image(days)}`} alt={ANNOUNCEMENT.alt(days)} />
      </div>
    </div>
  );
}
