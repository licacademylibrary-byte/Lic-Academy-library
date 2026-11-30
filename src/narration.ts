// Recorded page narration: MP3 files in public/narration/, listed in public/narration/index.json.
// A page plays its recording when one exists; otherwise the reader falls back to the device's own voice.
import type { StoryLanguage } from './types';

let indexPromise: Promise<Set<string>> | null = null;

function base(): string {
  return `${import.meta.env.BASE_URL}narration/`;
}

function loadIndex(): Promise<Set<string>> {
  if (!indexPromise) {
    indexPromise = fetch(`${base()}index.json`, { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : { files: [] }))
      .then((d: { files?: string[] }) => new Set(Array.isArray(d.files) ? d.files : []))
      .catch(() => {
        indexPromise = null; // try again next time
        return new Set<string>();
      });
  }
  return indexPromise;
}

/** File name for a page's recording, e.g. story-049-p1-ar.mp3 */
export function narrationFileName(storyId: number, pageNumber: number, language: StoryLanguage): string {
  return `story-${String(storyId).padStart(3, '0')}-p${pageNumber}-${language}.mp3`;
}

/** URL of the page's recording, or null when this page has none. */
export async function narrationUrlFor(
  storyId: number,
  pageNumber: number,
  language: StoryLanguage
): Promise<string | null> {
  const name = narrationFileName(storyId, pageNumber, language);
  const files = await loadIndex();
  return files.has(name) ? `${base()}${name}` : null;
}
