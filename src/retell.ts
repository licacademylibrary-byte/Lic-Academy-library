// Story retelling videos: talks to the marks sheet's Google Apps Script (tools/marks-sheet/Code.gs), which keeps the
// videos in a private Google Drive folder and the likes/comments in the sheet. Who you are is proven by a key kept in
// memory after sign-in: students have their own retelling key, staff the teachers' key.
import { loadConfig } from './quizzes';
import { afterReset } from './activityReset';
import type { UserAccount } from './types';

export interface RetellComment { id: string; at: string; username: string; name: string; text: string; status: string }
export interface RetellItem {
  id: string; at: string; username: string; name: string; grade: number; story: string; title: string;
  type: string; size: number; status: 'pending' | 'approved' | 'hidden'; likes: number; liked: boolean; poster: string;
  comments: RetellComment[];
}
/** Largest video the school's storage accepts (the script's limit is 25 MB; base64 adds a third on the way). */
export const MAX_VIDEO_BYTES = 18 * 1024 * 1024;
export const MAX_SECONDS = 180;

const g = globalThis as { __licRetellKey?: string; __licMarksKey?: string };
const isStaff = (u: UserAccount) => u.role === 'teacher' || u.role === 'admin';

export type RetellAuth = { username: string; grade: number; key: string };
export function retellAuth(user: UserAccount | null, grade: number): RetellAuth | null {
  if (!user) return null;
  const key = isStaff(user) ? g.__licMarksKey : user.grade === grade ? g.__licRetellKey : undefined;
  return key ? { username: user.username.toLowerCase(), grade, key } : null;
}

async function endpoint(): Promise<string | null> {
  const { marksUrl } = await loadConfig();
  return marksUrl || null;
}

async function get<T>(params: Record<string, string | number>): Promise<T> {
  const url = await endpoint();
  if (!url) throw new Error('not set up');
  const q = new URLSearchParams(Object.entries(params).map(([k, v]) => [k, String(v)]));
  const r = await fetch(`${url}?${q.toString()}`);
  const d = await r.json();
  if (!d.ok) throw new Error(d.error || 'failed');
  return d as T;
}

/** POST as plain text with fetch, exactly like quiz marks: a "simple" request, so the browser sends it straight to
 *  Google without a permission check first. (An upload-progress listener would force that check, and Apps Script
 *  does not answer it, so phones reported a network error.) Progress is estimated from the size while it sends. */
async function post<T>(body: Record<string, unknown>, onProgress?: (f: number) => void): Promise<T> {
  // View-only accounts can watch retellings but not approve, remove, post, like or comment.
  if ((globalThis as { __licReadOnly?: boolean }).__licReadOnly) throw new Error('This is a view-only account, so changes are not allowed.');
  const url = await endpoint();
  if (!url) throw new Error('not set up');
  const text = JSON.stringify(body);
  let timer: number | undefined;
  if (onProgress) {
    const started = Date.now();
    const expectMs = 4000 + text.length / 60; // about 60 KB per second, plus Google's own time
    timer = window.setInterval(() => onProgress(Math.min(0.95, (Date.now() - started) / expectMs)), 300);
  }
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: text });
    let d: { ok?: boolean; error?: string } & T;
    try {
      d = await r.json();
    } catch {
      throw new Error('bad reply');
    }
    if (!d.ok) throw new Error(d.error || 'failed');
    onProgress?.(1);
    return d;
  } catch (e) {
    if (e instanceof TypeError) throw new Error('network');
    throw e;
  } finally {
    if (timer) window.clearInterval(timer);
  }
}

export async function listRetells(a: RetellAuth): Promise<RetellItem[]> {
  const d = await get<{ items?: unknown }>({ action: 'retell-list', ...a });
  // An older copy of the script answers something else: treat it as "not connected yet".
  if (!Array.isArray(d.items)) throw new Error('not set up');
  // Videos sent before the school-wide reset stay in Drive as a record but no longer show.
  return (d.items as Partial<RetellItem>[]).filter((i) => i && typeof i === 'object' && i.id && afterReset(String(i.at ?? ''))).map((i) => ({
    id: String(i.id), at: String(i.at ?? ''), username: String(i.username ?? ''), name: String(i.name ?? ''),
    grade: Number(i.grade), story: String(i.story ?? ''), title: String(i.title ?? i.story ?? ''), type: String(i.type ?? ''),
    size: Number(i.size) || 0, status: i.status === 'pending' || i.status === 'hidden' ? i.status : 'approved',
    likes: Number(i.likes) || 0, liked: !!i.liked, poster: typeof i.poster === 'string' ? i.poster : '',
    comments: (Array.isArray(i.comments) ? i.comments : []).filter((c) => c && c.id).map((c) => ({
      id: String(c.id), at: String(c.at ?? ''), username: String(c.username ?? ''), name: String(c.name ?? ''),
      text: String(c.text ?? ''), status: String(c.status ?? 'visible') })),
  }));
}

const videoCache = new Map<string, Promise<string>>();
/** The video as a local address the player can play (fetched once per visit). */
export function retellVideoUrl(a: RetellAuth, id: string): Promise<string> {
  let p = videoCache.get(id);
  if (!p) {
    p = get<{ type: string; data: string }>({ action: 'retell-video', id, ...a }).then((d) => {
      if (typeof d.data !== 'string') throw new Error('no video');
      const bin = atob(d.data);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([bytes], { type: d.type || 'video/mp4' }));
    });
    p.catch(() => videoCache.delete(id));
    videoCache.set(id, p);
  }
  return p;
}

const toBase64 = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1] ?? '');
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });

export async function uploadRetell(
  a: RetellAuth, user: UserAccount, video: Blob, story: string, poster: string, onProgress: (f: number) => void,
): Promise<{ id: string; status: string }> {
  const data = await toBase64(video);
  return post({ action: 'retell-upload', ...a, name: user.fullName, story, title: story, type: video.type || 'video/mp4', data, poster }, onProgress);
}
export const likeRetell = (a: RetellAuth, id: string) => post<{ likes: number; liked: boolean }>({ action: 'retell-like', ...a, id });
export const commentRetell = (a: RetellAuth, user: UserAccount, id: string, text: string) =>
  post<{ id: string }>({ action: 'retell-comment', ...a, id, name: user.fullName, text });
export const moderateRetell = (a: RetellAuth, id: string, status: 'approved' | 'hidden' | 'deleted' | 'visible', commentId?: string) =>
  post({ action: 'retell-moderate', ...a, id, status, ...(commentId ? { commentId } : {}) });

/** A small picture of the video (a frame near the start), for the list. */
export function posterOf(video: Blob): Promise<string> {
  return new Promise((resolve) => {
    const v = document.createElement('video');
    const url = URL.createObjectURL(video);
    let done = false;
    const finish = (s: string) => {
      if (done) return;
      done = true;
      URL.revokeObjectURL(url);
      resolve(s);
    };
    v.muted = true;
    v.playsInline = true;
    v.preload = 'auto';
    v.src = url;
    v.onloadeddata = () => {
      v.currentTime = Math.min(1, (v.duration || 2) / 2);
    };
    v.onseeked = () => {
      try {
        const w = 320;
        const h = Math.round((w * (v.videoHeight || 180)) / (v.videoWidth || 320));
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        c.getContext('2d')!.drawImage(v, 0, 0, w, h);
        finish(c.toDataURL('image/jpeg', 0.6));
      } catch {
        finish('');
      }
    };
    v.onerror = () => finish('');
    window.setTimeout(() => finish(''), 6000);
  });
}

/** Length of a video file in seconds (0 when it cannot be read). */
export function durationOf(video: Blob): Promise<number> {
  return new Promise((resolve) => {
    const v = document.createElement('video');
    const url = URL.createObjectURL(video);
    v.preload = 'metadata';
    v.onloadedmetadata = () => {
      const d = Number.isFinite(v.duration) ? v.duration : 0;
      URL.revokeObjectURL(url);
      resolve(d);
    };
    v.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(0);
    };
    v.src = url;
  });
}
