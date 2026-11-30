import { ShieldCheck, UserCheck, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { api } from '../api';
import type { UserAccount } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  needsAdminSetup: boolean;
  onClose: () => void;
  onAuthenticated: (token: string, user: UserAccount) => void;
  /** 'page' renders the form as the app's full-screen sign-in page (no overlay, no close button). */
  variant?: 'modal' | 'page';
  /** Sign-in page only: hidden while the intro video plays, then revealed step by step. */
  introStage?: 'hidden' | 'reveal' | 'shown';
}

export function AuthModal({
  isOpen,
  needsAdminSetup,
  onClose,
  onAuthenticated,
  variant = 'modal',
  introStage = 'shown',
}: AuthModalProps) {
  const isPage = variant === 'page';
  // Staggered entrance after the intro: logo, heading, description, fields, then the Sign In button.
  const step = (i: number) =>
    isPage ? { 'data-intro-step': '', style: { '--i': i } as React.CSSProperties } : {};
  const [mode, setMode] = useState<'login' | 'setup'>(needsAdminSetup ? 'setup' : 'login');
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode(needsAdminSetup ? 'setup' : 'login');
      setError(null);
    }
  }, [isOpen, needsAdminSetup]);

  if (!isOpen) return null;

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.login({ username, password });
      onAuthenticated(res.token, res.user);
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in');
    } finally {
      setLoading(false);
    }
  }

  async function handleSetupAdmin(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.setupAdmin({ username, fullName, password });
      onAuthenticated(res.token, res.user);
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create admin account');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className={
        isPage
          ? `signin-backdrop flex min-h-screen items-center justify-center px-4 py-10 ${
              introStage === 'hidden' ? 'intro-wait' : introStage === 'reveal' ? 'intro-reveal' : ''
            }`
          : 'fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]'
      }
      role={isPage ? 'main' : 'dialog'}
      aria-modal={isPage ? undefined : true}
      aria-labelledby="auth-modal-title"
    >
      <div className={`relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8 ${isPage ? 'signin-card' : ''}`}>
        {!isPage && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <div className="mb-6 flex flex-col items-center text-center">
          {!logoError ? (
            <img
              {...step(0)}
              src={`${import.meta.env.BASE_URL}assets/aistudio/IMG_1663_18659aff.jpeg`}
              alt="LIC Adam Academy Crest"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="mb-3 h-16 w-16 rounded-full border border-slate-200 object-cover"
            />
          ) : (
            <div {...step(0)} className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[#8B1E24] text-lg font-bold text-white">
              LIC
            </div>
          )}
          <h2 {...step(1)} id="auth-modal-title" className="font-display text-xl font-bold text-slate-900">
            {mode === 'setup' ? 'First-Run Admin Setup' : 'LIC Adam Academy Sign In'}
          </h2>
          <p {...step(2)} className="mt-1 text-sm text-slate-600">
            {mode === 'setup'
              ? 'Create the initial school administrator account to manage students, teachers, and stories.'
              : 'Enter the username and password provided by your school administrator.'}
          </p>
        </div>

        {needsAdminSetup && (
          <div className="mb-5 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('setup');
                setError(null);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'setup'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Claim Admin Setup
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'login'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Existing Account
            </button>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
          >
            {error}
          </div>
        )}

        {mode === 'setup' ? (
          <form onSubmit={handleSetupAdmin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Administrator Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Dr. Nadia Khoury"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#8B1E24] focus:outline-none focus:ring-2 focus:ring-[#8B1E24]/15"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Admin Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. admin"
                autoComplete="username"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#8B1E24] focus:outline-none focus:ring-2 focus:ring-[#8B1E24]/15"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Admin Password (min 6 characters)
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Choose a strong password"
                autoComplete="new-password"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#8B1E24] focus:outline-none focus:ring-2 focus:ring-[#8B1E24]/15"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#8B1E24] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#73171C] disabled:opacity-60 transition-colors"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{loading ? 'Creating Admin...' : 'Claim Admin Account'}</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div {...step(3)}>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your school username"
                autoComplete="username"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#8B1E24] focus:outline-none focus:ring-2 focus:ring-[#8B1E24]/15"
              />
            </div>

            <div {...step(4)}>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#8B1E24] focus:outline-none focus:ring-2 focus:ring-[#8B1E24]/15"
              />
            </div>

            <button
              {...step(5)}
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#8B1E24] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#73171C] disabled:opacity-60 transition-colors"
            >
              <UserCheck className="h-4 w-4" />
              <span>{loading ? 'Signing In...' : 'Sign In'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
