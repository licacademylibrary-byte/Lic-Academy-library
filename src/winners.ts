// Leaderboard winners reveal: talks to the marks sheet's Apps Script (tools/marks-sheet/Code.gs). The medal list is
// kept in the script only (never in the website's public files) and the script gives it out from the reveal day on;
// staff can preview it earlier. Gold winners are asked to upload a photo first; it is kept in a private Drive folder.
import { loadConfig } from './quizzes';
import type { UserAccount } from './types';

export interface Winner { username: string; name: string; grade: number | null; photo: boolean }
export interface WinnersList { open: boolean; revealDay: string; gold: Winner[]; silver: Winner[]; bronze: Winner[] }

const g = globalThis as { __licRetellKey?: string; __licMarksKey?: string; __licReadOnly?: boolean };
const isStaff = (u: UserAccount) => u.role === 'teacher' || u.role === 'admin';

function auth(user: UserAccount): Record<string, string> | null {
  const key = isStaff(user) ? g.__licMarksKey : g.__licRetellKey;
  if (!key) return null;
  return { username: user.username.toLowerCase(), grade: String(isStaff(user) ? 0 : (user.grade ?? 0)), key };
}

async function get<T>(user: UserAccount, params: Record<string, string>): Promise<T> {
  const a = auth(user);
  const { marksUrl } = await loadConfig();
  if (!a || !marksUrl) throw new Error('not set up');
  const r = await fetch(`${marksUrl}?${new URLSearchParams({ ...params, ...a }).toString()}`);
  const d = await r.json();
  if (!d.ok) throw new Error(d.error || 'failed');
  return d as T;
}

/** Today's date in Beirut, YYYY-MM-DD. */
export const beirutToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Beirut' }).format(new Date());

export const winnerMe = (user: UserAccount) => get<{ gold?: boolean; hasPhoto?: boolean; revealDay?: string }>(user, { action: 'winner-me' });

export async function loadWinners(user: UserAccount): Promise<WinnersList | null> {
  const d = await get<Partial<WinnersList>>(user, { action: 'winners' });
  if (!d.open || !Array.isArray(d.gold)) return null;
  return { open: true, revealDay: String(d.revealDay ?? ''), gold: d.gold ?? [], silver: d.silver ?? [], bronze: d.bronze ?? [] };
}

/** A gold winner's photo as a data URL (null if none). */
export async function winnerPhoto(user: UserAccount, of: string): Promise<string | null> {
  try {
    const d = await get<{ type: string; data: string }>(user, { action: 'winner-photo', of });
    return `data:${d.type};base64,${d.data}`;
  } catch {
    return null;
  }
}

/** Shrinks a picked photo to a square-ish JPEG (longest side 640 px) before upload. */
export async function shrinkPhoto(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((ok, bad) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = () => bad(new Error('not a photo'));
      i.src = url;
    });
    const scale = Math.min(1, 640 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * scale);
    c.height = Math.round(img.naturalHeight * scale);
    c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function uploadPhoto(user: UserAccount, dataUrl: string): Promise<void> {
  if (g.__licReadOnly) throw new Error('This is a view-only account.');
  const a = auth(user);
  const { marksUrl } = await loadConfig();
  if (!a || !marksUrl) throw new Error('not set up');
  const [, type, data] = /^data:([^;]+);base64,(.*)$/.exec(dataUrl) ?? [];
  const r = await fetch(marksUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'photo-upload', type, data, ...a }) });
  const d = await r.json();
  if (!d.ok) throw new Error(d.error || 'failed');
}
