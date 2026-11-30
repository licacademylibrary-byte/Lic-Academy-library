// Where uploaded story illustrations live, and which picture URL the app shows for a cover or page.
// Illustrations are only ever added by an administrator uploading a picture; nothing is generated.
import fs from 'node:fs';
import path from 'node:path';
import { FLAGSHIP_GOLDEN_KEY_AR, FLAGSHIP_GOLDEN_KEY_EN } from './storyPageBuilder.ts';

export const MEDIA_ROOT = path.resolve(process.cwd(), 'data/media');
export const IMAGE_MEDIA_DIR = path.resolve(MEDIA_ROOT, 'images');
for (const dir of [MEDIA_ROOT, IMAGE_MEDIA_DIR]) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

export function resolveConfinedPath(baseDir: string, unsafeName: string): string {
  const safeBase = path.resolve(baseDir);
  const resolved = path.resolve(safeBase, unsafeName);
  if (resolved !== safeBase && !resolved.startsWith(safeBase + path.sep)) {
    throw new Error('Invalid media file path');
  }
  return resolved;
}

const FLAGSHIP_TITLES = new Set([FLAGSHIP_GOLDEN_KEY_EN.title, FLAGSHIP_GOLDEN_KEY_AR.title]);
const UPLOADED_PREFIXES = ['/api/media/images/', '/_blob/', 'https://'];
const LEGACY_ON_DEMAND_PREFIX = '/api/stories/';

/** A stored image URL that really points at a picture. */
export function isRealImageUrl(url: string | null | undefined): url is string {
  return Boolean(url) && !(url as string).startsWith(LEGACY_ON_DEMAND_PREFIX);
}

/**
 * True when the story has its own cover picture: an uploaded file or the hand-made Golden Key art.
 * The few shared stock covers that many stories point at are not shown, so those stories keep their drawn cover.
 */
export function hasOwnCover(story: { title: string; cover_image_url: string | null }): boolean {
  const url = isRealImageUrl(story.cover_image_url) ? story.cover_image_url : '';
  if (UPLOADED_PREFIXES.some((p) => url.startsWith(p))) return true;
  return FLAGSHIP_TITLES.has(story.title) && url.length > 0;
}

/** Cover picture URL for a story, or '' when it has none (the app then draws the cover). */
export function coverUrlFor(story: { title: string; cover_image_url: string | null }): string {
  return hasOwnCover(story) ? (story.cover_image_url as string) : '';
}

/** Page picture URL, or '' when the page has none (the app then draws the scene). */
export function pageImageUrlFor(page: { image_url: string | null }): string {
  return isRealImageUrl(page.image_url) ? page.image_url : '';
}
