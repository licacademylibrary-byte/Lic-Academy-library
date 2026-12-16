// An announcement poster floating over the site. Each person sees it at each sign-in or page load until they have
// seen it TIMES times (counted on each device). It closes with ✕, the backdrop or Escape.
// To announce something new, change ANNOUNCEMENT (a new id shows it to everyone again) and publish.
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { UserAccount } from '../types';

const ANNOUNCEMENT = {
  id: 'retell-one-video-2026-12',
  image: 'assets/announcements/retell-one-video.jpg',
  alt:
    'Story Retelling: just one video! No need to retell every story. Upload one video retelling any one story; once your teacher approves it, your Retelling part on the leaderboard is 100% complete. · ' +
    'إعادة سرد القصة: فيديو واحد فقط! لا حاجة لإعادة سرد كل القصص. ارفع فيديو واحدًا تعيد فيه سرد أي قصة، وبعد موافقة المعلّم يكتمل قسم إعادة السرد في لوحة المتصدرين بنسبة ١٠٠٪.',
};

/** How many times each person sees it: once per sign-in or page load, until this many. */
const TIMES = 3;
const countKey = (u: string) => `lic-ann-count:${ANNOUNCEMENT.id}:${u.toLowerCase()}`;

export function Announcement({ user }: { user: UserAccount }) {
  // Decided once when the site opens for this person (sign-in or reload); that showing is counted straight away.
  const [open, setOpen] = useState(() => {
    try {
      const k = countKey(user.username);
      const n = Number(localStorage.getItem(k) || 0);
      if (n >= TIMES) return false;
      localStorage.setItem(k, String(n + 1));
      return true;
    } catch {
      return true;
    }
  });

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
        <img src={`${import.meta.env.BASE_URL}${ANNOUNCEMENT.image}`} alt={ANNOUNCEMENT.alt} />
      </div>
    </div>
  );
}
