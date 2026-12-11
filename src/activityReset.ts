// School-wide activity reset. Activity from before this moment is wiped from every device the next time the
// site opens (watched videos, favourites, quiz results, Science Lab and KGS progress), and quiz marks and retelling videos dated before it
// are hidden in the Teacher Hub (the marks sheet itself is kept as a record). Settings (theme, sound, language) stay.
// To reset again, set a new time here and publish.
export const ACTIVITY_RESET_AT = '2026-12-09T16:12:51Z';

// Each is a whole key or the start of a per-user key ("lic-lab:<username>"); settings such as lic-kgs-sound never match.
const ACTIVITY_KEYS = ['lic-library-local-ops', 'lic-activity', 'lic-watched', 'lic-quiz-results', 'lic-lab', 'lic-kgs', 'lic-ws', 'lic-daily'];
const DONE_KEY = 'lic-activity-reset';

/** Clears this device's activity once per reset. Safe to call on every start. */
export function applyActivityReset(): void {
  try {
    if (localStorage.getItem(DONE_KEY) === ACTIVITY_RESET_AT) return;
    const doomed: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && ACTIVITY_KEYS.some((p) => k === p || k.startsWith(p + ':'))) doomed.push(k);
    }
    doomed.forEach((k) => localStorage.removeItem(k));
    localStorage.setItem(DONE_KEY, ACTIVITY_RESET_AT);
  } catch {
    /* storage unavailable: nothing saved here anyway */
  }
}

/** True for a mark that belongs to the current (post-reset) activity. */
export const afterReset = (at: string | null | undefined) => !at || at >= ACTIVITY_RESET_AT;
