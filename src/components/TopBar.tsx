import { getThemeChoice, setThemeChoice, type ThemeChoice } from '../theme';
import { LogIn, LogOut, Menu, X, Monitor, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { UserAccount } from '../types';
import { gradeLabel, isKg, managedGrades, studentGrades } from '../grades';

export type AppView = 'library' | 'kgs' | 'worksheets' | 'profile' | 'teacher' | 'admin';

export interface SectionItem {
  id: AppView;
  label: string;
}

/** The sections a signed-in person can open, in menu order. The top menu and the dashboard buttons both use this list. */
export function visibleSections(user: UserAccount | null): SectionItem[] {
  const items: Array<SectionItem & { visible: boolean }> = [
    { id: 'profile', label: 'My Dashboard', visible: Boolean(user) },
    { id: 'library', label: 'Library', visible: true },
    {
      id: 'kgs',
      label: 'KGS World 🌈',
      // KG children, and admins who look after KG (or every grade).
      // KG teachers still reach KGS World from the KG shelves' banner.
      visible: Boolean(user) && ((user!.role === 'student' && (studentGrades(user) ?? []).some(isKg)) || (user!.role === 'admin' && (managedGrades(user) ?? [-1]).some((g) => g < 0))),
    },
    {
      id: 'worksheets',
      label: 'Worksheets',
      // Grades 6–9 students, and every teacher and admin.
      visible: Boolean(user) && (user!.role !== 'student' || (user!.grade !== null && user!.grade !== undefined && user!.grade >= 6 && user!.grade <= 9)),
    },
    { id: 'teacher', label: 'Teacher Hub', visible: user?.role === 'teacher' || user?.role === 'admin' },
    { id: 'admin', label: 'Admin Panel', visible: user?.role === 'admin' },
  ];
  return items.filter((i) => i.visible).map(({ id, label }) => ({ id, label }));
}

interface TopBarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  user: UserAccount | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export function TopBar({ currentView, onNavigate, user, onOpenAuth, onLogout }: TopBarProps) {
  const [logoError, setLogoError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleItems = visibleSections(user);

  // Close the mobile menu on Escape, and when the viewport grows to the desktop layout
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = () => mq.matches && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [menuOpen]);

  function go(view: AppView) {
    setMenuOpen(false);
    onNavigate(view);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex max-w-7xl 2xl:max-w-[1600px] items-center justify-between gap-3 lg:gap-8 px-4 py-2.5 sm:px-6 lg:px-8 lg:py-3">
        {/* Zone 1: Brand Wordmark with Official School Crest */}
        <button
          type="button"
          onClick={() => go(user ? 'profile' : 'library')}
          aria-label="LIC Adam Academy: go to my dashboard"
          className="flex min-w-0 items-center gap-2.5 sm:gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E24] rounded-lg"
        >
          {!logoError ? (
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/IMG_1663_18659aff.jpeg`}
              alt="LIC Adam Academy Crest"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-9 w-9 rounded-full object-cover border border-slate-200 shrink-0"
            />
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8B1E24] text-xs font-bold text-white shrink-0">
              LIC
            </div>
          )}
          <span className="font-display text-[clamp(1rem,0.85rem+0.8vw,1.125rem)] font-bold tracking-tight text-slate-900 truncate">
            LIC Adam Academy
          </span>
        </button>

        {/* Zone 2: Desktop navigation (laptops and large screens) */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {visibleItems.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E24] rounded ${
                  active ? 'text-[#8B1E24]' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {active && <span className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-[#8B1E24]" />}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action (desktop) + menu toggle (phones and tablets) */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />
          {user ? (
            <button
              type="button"
              onClick={onLogout}
              className="hidden lg:inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E24]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="max-w-[160px] truncate">{user.fullName}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              aria-label="Sign In"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg bg-[#8B1E24] px-3 sm:px-4 py-2 text-xs font-semibold text-white hover:bg-[#73171C] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E24] focus-visible:ring-offset-2"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span className="max-[379px]:sr-only">Sign In</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={`${visibleItems.length > 1 ? 'inline-flex' : 'hidden'} lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E24]`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Phone and tablet menu */}
      {menuOpen && (
        <>
          <div className="fixed inset-0 top-[var(--topbar-h,57px)] z-20 bg-slate-900/20 lg:hidden" aria-hidden="true" onClick={() => setMenuOpen(false)} />
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="relative z-30 lg:hidden border-t border-slate-100 bg-white shadow-lg"
          >
            <div className="mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 py-3 sm:px-6">
              {user && (
                <div className="mb-2 flex items-center gap-3 rounded-lg bg-slate-50 px-3 py-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8B1E24]/10 text-sm font-bold text-[#8B1E24]">
                    {user.fullName.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{user.fullName}</p>
                    <p className="truncate text-xs text-slate-500 capitalize">
                      {user.role}
                      {user.grade !== null && user.grade !== undefined ? ` · ${gradeLabel(user.grade)}` : ''}
                    </p>
                  </div>
                </div>
              )}
              <ul className="grid gap-1 sm:grid-cols-2">
                {visibleItems.map((item) => {
                  const active = currentView === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => go(item.id)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex min-h-12 w-full items-center rounded-lg px-3 text-left text-base font-semibold transition-colors ${
                          active ? 'bg-[#8B1E24]/8 text-[#8B1E24]' : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {item.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-2 border-t border-slate-100 pt-2">
                {user ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onLogout();
                    }}
                    className="flex min-h-12 w-full items-center gap-2 rounded-lg px-3 text-left text-base font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign out</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenAuth();
                    }}
                    className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#8B1E24] px-3 text-base font-semibold text-white hover:bg-[#73171C]"
                  >
                    <LogIn className="h-4 w-4" />
                    <span>Sign In</span>
                  </button>
                )}
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}

const THEME_ORDER: ThemeChoice[] = ['system', 'light', 'dark'];
const THEME_LABEL: Record<ThemeChoice, string> = { system: 'Theme: same as device', light: 'Theme: light', dark: 'Theme: dark' };

/** Cycles the colour theme: same as the device → light → dark. */
function ThemeToggle() {
  const [choice, setChoice] = useState<ThemeChoice>(() => getThemeChoice());
  const Icon = choice === 'dark' ? Moon : choice === 'light' ? Sun : Monitor;
  const next = THEME_ORDER[(THEME_ORDER.indexOf(choice) + 1) % THEME_ORDER.length];
  return (
    <button
      type="button"
      onClick={() => {
        setThemeChoice(next);
        setChoice(next);
      }}
      aria-label={`${THEME_LABEL[choice]}. Change theme`}
      title={THEME_LABEL[choice]}
      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E24]"
    >
      <Icon key={choice} className="h-[18px] w-[18px] theme-icon-in" />
    </button>
  );
}
