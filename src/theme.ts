// Light / dark / follow-the-device theme. The choice is a per-device convenience, kept in localStorage.
export type ThemeChoice = 'system' | 'light' | 'dark';
const KEY = 'lic-theme';

export function getThemeChoice(): ThemeChoice {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : 'system';
  } catch {
    return 'system';
  }
}

const media = typeof window !== 'undefined' ? window.matchMedia?.('(prefers-color-scheme: dark)') : undefined;

export function applyTheme(choice = getThemeChoice()) {
  const dark = choice === 'dark' || (choice === 'system' && Boolean(media?.matches));
  const root = document.documentElement;
  root.classList.toggle('dark', dark);
  root.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0b1120' : '#8B1E24');
}

export function setThemeChoice(choice: ThemeChoice) {
  try {
    if (choice === 'system') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
  } catch {
    // not remembered; still applied for now
  }
  applyTheme(choice);
}

media?.addEventListener?.('change', () => applyTheme());
