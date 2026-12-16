// A one-time announcement poster, shown floating over the site the first time each person signs in after it is
// published (on each device). Closing it with ✕, the backdrop or Escape remembers that this person has seen it.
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

const seenKey = (u: string) => `lic-ann:${ANNOUNCEMENT.id}:${u.toLowerCase()}`;

export function Announcement({ user }: { user: UserAccount }) {
  const [open, setOpen] = useState(() => {
    try {
      return !localStorage.getItem(seenKey(user.username));
    } catch {
      return true;
    }
  });

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(seenKey(user.username), new Date().toISOString());
    } catch {
      /* storage unavailable: it may show again next time */
    }
  };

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
