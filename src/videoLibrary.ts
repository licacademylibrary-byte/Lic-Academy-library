// The video library: each story is an animated video played from YouTube, with a timed transcript.
// public/videos/catalog.json lists the videos; public/videos/transcripts/<id>.json holds each transcript.

export interface LibraryVideo {
  id: string;
  grade: number;
  /** Optional subject shelf, e.g. 'science'. Unset = the grade's main video shelf. */
  subject?: string;
  title: string;
  language: 'en' | 'ar';
  /** YouTube video id; null while the link is still missing (the video is then not shown to students). */
  youtubeId: string | null;
  /** TikTok video id (the number in a tiktok.com/@user/video/<id> link), for stories played from TikTok instead. */
  tiktokId?: string | null;
  /** Local cover image under public/videos/ (TikTok covers are not hot-linkable). */
  thumb?: string;
  durationSec: number;
  /** Vertical (phone / YouTube Shorts) video. */
  vertical?: boolean;
  /** YouTube channel that made the video (credited on the player page). */
  channel?: string;
  /** Kindergarten category (see src/kgCategories.ts); KG shelves are grouped by it. */
  category?: string;
  /** The video has a quiz. */
  hasQuiz?: boolean;
  /** Language standard check: Arabic must be Modern Standard Arabic, English may be American or British English.
   *  'approved' = confirmed; 'review' = a person still has to listen and confirm. */
  accent?: 'approved' | 'review';
  accentNote?: string;
}

/** The library's two language standards, shown on every card and used by the language filter. */
export const LANGUAGE_LABEL = { ar: 'العربية الفصحى', en: 'English' } as const;
export interface TranscriptLine {
  start: number;
  end: number;
  text: string;
}

const base = () => `${import.meta.env.BASE_URL}videos/`;
let catalogPromise: Promise<LibraryVideo[]> | null = null;

let catalogValue: LibraryVideo[] | null = null;
/** The catalog if it has already loaded (lets a page render it on its first frame). */
export function peekCatalog(): LibraryVideo[] | null {
  return catalogValue;
}

export function loadCatalog(): Promise<LibraryVideo[]> {
  if (!catalogPromise) {
    catalogPromise = fetch(`${base()}catalog.json`, { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : { videos: [] }))
      .then((d: { videos?: LibraryVideo[] }) => (catalogValue = Array.isArray(d.videos) ? d.videos : []))
      .catch(() => {
        catalogPromise = null;
        return [];
      });
  }
  return catalogPromise;
}

const transcriptCache = new Map<string, Promise<TranscriptLine[]>>();

/** Cached, so a transcript preloaded before a story opens is ready at once. */
export function loadVideoTranscript(id: string): Promise<TranscriptLine[]> {
  let p = transcriptCache.get(id);
  if (!p) {
    p = fetchTranscript(id).then((l) => {
      if (l === null) transcriptCache.delete(id); // try again next time
      return l ?? [];
    });
    transcriptCache.set(id, p);
  }
  return p;
}

async function fetchTranscript(id: string): Promise<TranscriptLine[] | null> {
  try {
    const r = await fetch(`${base()}transcripts/${id}.json`);
    if (!r.ok) return [];
    const d = (await r.json()) as { segments?: TranscriptLine[] };
    return Array.isArray(d.segments) ? d.segments : [];
  } catch {
    return null;
  }
}

/** The story can be played (it has a YouTube or a TikTok video). */
export const isPlayable = (v: LibraryVideo) => Boolean(v.youtubeId || v.tiktokId);

export function thumbnailFor(v: LibraryVideo): string | null {
  if (v.thumb) return `${base()}${v.thumb}`;
  return v.youtubeId ? `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg` : null;
}

export function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

/** Each grade is split into language sections, in this order. */
export const SECTION_LANGUAGES: Array<{ lang: 'ar' | 'en'; title: string; subtitle: string }> = [
  { lang: 'ar', title: 'القصص العربية', subtitle: 'Arabic stories' },
  { lang: 'en', title: 'English Stories', subtitle: 'القصص الإنجليزية' },
];

export function sectionLanguage(v: LibraryVideo): 'ar' | 'en' {
  return v.language === 'ar' ? 'ar' : 'en';
}

/** A grade's videos in shelf order: Arabic section first, then English, each keeping catalog order. */
export function inShelfOrder(list: LibraryVideo[]): LibraryVideo[] {
  return SECTION_LANGUAGES.flatMap(({ lang }) => list.filter((v) => sectionLanguage(v) === lang));
}
