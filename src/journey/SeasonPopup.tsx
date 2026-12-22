// The season's announcement poster, shown once a day when someone opens the site. Close with ✕, the button,
// the dark backdrop or Escape.
import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { UserAccount } from '../types';
import { beirutToday } from '../winners';

export function SeasonPopup({ user }: { user: UserAccount }) {
  const key = `lic-season-popup:${user.username.toLowerCase()}`;
  const [show, setShow] = useState(() => {
    try {
      return localStorage.getItem(key) !== beirutToday();
    } catch {
      return true;
    }
  });
  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(key, beirutToday());
    } catch {
      /* private mode */
    }
    window.dispatchEvent(new Event('lic-season-popup-closed'));
  };
  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  if (!show) return null;
  return (
    <div className="jr-pop" role="dialog" aria-modal="true" aria-label="Christmas Season – The Journey Begins! · موسم الميلاد – الرحلة تبدأ!" onClick={close}>
      <div className="jr-pop-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="jr-pop-x" onClick={close} aria-label="Close · إغلاق">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <img src="journey/season-popup.jpg" alt="Christmas Season – The Journey Begins!" width={1080} height={1080} />
        <button type="button" className="jr-pop-go" onClick={close}>
          🎄 Start the journey · ابدأ الرحلة
        </button>
      </div>
    </div>
  );
}
