// Page videos: public/videos/story-XXX-pN.mp4 with a timed transcript story-XXX-pN.json,
// listed in public/videos/index.json. A page with a video shows it instead of its picture.

export interface TranscriptSegment {
  start: number;
  end: number;
  text: string;
}
export interface PageTranscript {
  language: 'en' | 'ar';
  segments: TranscriptSegment[];
}

let indexPromise: Promise<Set<string>> | null = null;
const transcriptCache = new Map<string, Promise<PageTranscript | null>>();

function base(): string {
  return `${import.meta.env.BASE_URL}videos/`;
}

function loadIndex(): Promise<Set<string>> {
  if (!indexPromise) {
    indexPromise = fetch(`${base()}index.json`, { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : { videos: [] }))
      .then((d: { videos?: string[] }) => new Set(Array.isArray(d.videos) ? d.videos : []))
      .catch(() => {
        indexPromise = null;
        return new Set<string>();
      });
  }
  return indexPromise;
}

export function pageVideoKey(storyId: number, pageNumber: number): string {
  return `story-${String(storyId).padStart(3, '0')}-p${pageNumber}`;
}

/** The page's video and transcript addresses, or null when the page has no video. */
export async function pageVideoFor(
  storyId: number,
  pageNumber: number
): Promise<{ videoUrl: string; transcriptUrl: string } | null> {
  const key = pageVideoKey(storyId, pageNumber);
  const videos = await loadIndex();
  if (!videos.has(key)) return null;
  return { videoUrl: `${base()}${key}.mp4`, transcriptUrl: `${base()}${key}.json` };
}

export function loadTranscript(url: string): Promise<PageTranscript | null> {
  if (!transcriptCache.has(url)) {
    transcriptCache.set(
      url,
      fetch(url)
        .then((r) => (r.ok ? (r.json() as Promise<PageTranscript>) : null))
        .catch(() => null)
    );
  }
  return transcriptCache.get(url)!;
}
