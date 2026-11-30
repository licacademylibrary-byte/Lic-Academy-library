import { CheckCircle2, ChevronLeft, ChevronRight, ImagePlus, Loader2, Search, Upload } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../api';
import type { Story, StoryWithQuiz } from '../types';
import { StoryCoverArt } from './StoryCoverArt';
import { StorySceneIllustration } from './StorySceneIllustration';

interface StoryIllustrationsPanelProps {
  token: string;
  stories: Story[];
  onChanged: () => void;
}

type Slot = 'cover' | number;
const PAGE_SIZE = 24;

/**
 * Admin tool for the library's illustrations: pick an existing story, then upload or replace its cover and page
 * pictures. Story text, pages and quizzes are read-only here — this panel only changes pictures.
 */
export function StoryIllustrationsPanel({ token, stories, onChanged }: StoryIllustrationsPanelProps) {
  const [grade, setGrade] = useState<number | 'all'>('all');
  const [search, setSearch] = useState('');
  const [onlyMissing, setOnlyMissing] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [detail, setDetail] = useState<StoryWithQuiz | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [uploading, setUploading] = useState<Slot | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const editorRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return stories.filter((s) => {
      if (grade !== 'all' && s.grade !== grade) return false;
      if (onlyMissing && s.coverImageUrl) return false;
      if (!q) return true;
      return [s.title, s.titleEn, s.titleAr, s.theme].some((t) => (t || '').toLowerCase().includes(q));
    });
  }, [stories, grade, search, onlyMissing]);

  const withCover = useMemo(() => stories.filter((s) => s.coverImageUrl).length, [stories]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const shown = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  useEffect(() => setPage(1), [grade, search, onlyMissing]);

  async function loadDetail(id: number) {
    setDetailLoading(true);
    try {
      const res = await api.getStory(id, token);
      setDetail(res.story);
    } catch (err) {
      setMessage({ ok: false, text: err instanceof Error ? err.message : 'Could not open this story' });
    } finally {
      setDetailLoading(false);
    }
  }

  function openStory(id: number) {
    setSelectedId(id);
    setMessage(null);
    loadDetail(id);
    requestAnimationFrame(() => editorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  async function handleUpload(slot: Slot, file: File | undefined) {
    if (!file || !selectedId) return;
    if (!/^image\/(png|jpe?g|webp)$/i.test(file.type)) {
      setMessage({ ok: false, text: 'Please choose a PNG, JPG or WebP picture.' });
      return;
    }
    setUploading(slot);
    setMessage(null);
    try {
      await api.uploadStoryImage(token, selectedId, slot, file);
      await loadDetail(selectedId);
      onChanged();
      setMessage({ ok: true, text: slot === 'cover' ? 'Cover picture saved.' : `Page ${slot} picture saved.` });
    } catch (err) {
      setMessage({ ok: false, text: err instanceof Error ? err.message : 'Upload failed' });
    } finally {
      setUploading(null);
    }
  }

  const isArabic = detail?.language === 'ar';
  const title = detail ? detail.title : '';

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">Story Illustrations</h2>
            <p className="mt-1 max-w-2xl text-xs text-slate-500">
              Upload or replace the cover and page pictures of the library&apos;s {stories.length} stories. Story
              text, pages and quizzes stay exactly as they are. {withCover} of {stories.length} stories have a
              cover picture.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="relative">
              <span className="sr-only">Search stories</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                id="illustration-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title or theme"
                className="w-full min-w-0 rounded-lg border border-slate-300 py-2 pl-8 pr-3 text-xs focus:border-[#8B1E24] focus:outline-none sm:w-56"
              />
            </label>
            <select
              id="illustration-grade"
              value={grade}
              onChange={(e) => setGrade(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
              aria-label="Filter by grade"
            >
              <option value="all">All Grades</option>
              {Array.from({ length: 9 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  Grade {i + 1}
                </option>
              ))}
            </select>
            <label className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-700">
              <input
                id="illustration-missing"
                type="checkbox"
                checked={onlyMissing}
                onChange={(e) => setOnlyMissing(e.target.checked)}
              />
              Only stories without a cover
            </label>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 p-6 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
          {shown.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => openStory(s.id)}
              className={`group min-w-0 rounded-xl border p-2 text-left transition-colors ${
                selectedId === s.id ? 'border-[#8B1E24] ring-2 ring-[#8B1E24]/20' : 'border-slate-200 hover:border-slate-400'
              }`}
            >
              <StoryCoverArt
                motif={s.coverMotif}
                grade={s.grade}
                language={s.language}
                title={s.title}
                coverImageUrl={s.coverImageUrl}
              />
              <p className="mt-2 text-[11px] font-semibold text-slate-500">
                Grade {s.grade} · {s.language === 'ar' ? 'العربية' : 'English'}
              </p>
              <p
                dir={s.language === 'ar' ? 'rtl' : 'ltr'}
                className="line-clamp-2 text-xs font-semibold text-slate-900"
              >
                {s.title}
              </p>
            </button>
          ))}
          {shown.length === 0 && (
            <p className="col-span-full py-10 text-center text-sm text-slate-500">No stories match these filters.</p>
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-200 px-6 py-3 text-xs">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage(safePage - 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 font-semibold disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Previous
            </button>
            <span className="font-mono text-slate-500">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage(safePage + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 font-semibold disabled:opacity-40"
            >
              Next <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </section>

      <div ref={editorRef}>
        {selectedId !== null && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            {detailLoading && !detail ? (
              <p className="inline-flex items-center gap-2 text-sm text-slate-500">
                <Loader2 className="h-4 w-4 animate-spin" /> Opening story…
              </p>
            ) : detail ? (
              <>
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold text-[#8B1E24]">
                    Grade {detail.grade} · {isArabic ? 'العربية' : 'English'} · Story #{detail.id}
                  </p>
                  <h3 dir={isArabic ? 'rtl' : 'ltr'} className="font-display text-xl font-bold text-slate-900">
                    {title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Choose a PNG, JPG or WebP picture for any slot. A new upload replaces the old picture.
                  </p>
                </div>

                {message && (
                  <p
                    role="status"
                    className={`mt-4 inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${
                      message.ok
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-red-200 bg-red-50 text-red-800'
                    }`}
                  >
                    {message.ok && <CheckCircle2 className="h-4 w-4" />}
                    {message.text}
                  </p>
                )}

                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,220px)_minmax(0,1fr)]">
                  <div className="min-w-0">
                    <p className="mb-2 text-xs font-semibold text-slate-700">Cover (portrait 3:4)</p>
                    <StoryCoverArt
                      motif={detail.coverMotif}
                      grade={detail.grade}
                      language={detail.language}
                      title={detail.title}
                      coverImageUrl={detail.coverImageUrl}
                    />
                    <UploadButton
                      id={`upload-cover-${detail.id}`}
                      label={detail.coverImageUrl ? 'Replace cover' : 'Upload cover'}
                      busy={uploading === 'cover'}
                      disabled={uploading !== null}
                      onFile={(f) => handleUpload('cover', f)}
                    />
                  </div>

                  <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {detail.pages.map((p) => (
                      <div key={p.pageNumber} className="min-w-0 rounded-xl border border-slate-200 p-3">
                        <p className="mb-2 text-xs font-semibold text-slate-700">Page {p.pageNumber} (landscape 4:3)</p>
                        <StorySceneIllustration
                          page={p}
                          storyTitle={detail.title}
                          coverMotif={detail.coverMotif}
                          className="aspect-[4/3] w-full rounded-lg"
                        />
                        <p
                          dir={isArabic ? 'rtl' : 'ltr'}
                          className="mt-2 line-clamp-3 text-[11px] leading-relaxed text-slate-600"
                        >
                          {isArabic ? p.textAr || p.textEn : p.textEn || p.textAr}
                        </p>
                        <UploadButton
                          id={`upload-page-${detail.id}-${p.pageNumber}`}
                          label={p.imageUrl ? 'Replace picture' : 'Upload picture'}
                          busy={uploading === p.pageNumber}
                          disabled={uploading !== null}
                          onFile={(f) => handleUpload(p.pageNumber, f)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
          </section>
        )}
      </div>
    </div>
  );
}

function UploadButton({
  id,
  label,
  busy,
  disabled,
  onFile,
}: {
  id: string;
  label: string;
  busy: boolean;
  disabled: boolean;
  onFile: (file: File | undefined) => void;
}) {
  return (
    <label
      htmlFor={id}
      className={`mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
        disabled ? 'cursor-not-allowed bg-slate-200 text-slate-500' : 'bg-[#8B1E24] text-white hover:bg-[#73171C]'
      }`}
    >
      {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : label.startsWith('Replace') ? <Upload className="h-3.5 w-3.5" /> : <ImagePlus className="h-3.5 w-3.5" />}
      {busy ? 'Uploading…' : label}
      <input
        id={id}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="sr-only"
        disabled={disabled}
        onChange={(e) => {
          onFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
    </label>
  );
}
