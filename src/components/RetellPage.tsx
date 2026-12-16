import { ArrowLeft, Check, EyeOff, Heart, Loader2, MessageCircle, Play, Send, Trash2, Upload, Video } from 'lucide-react';
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { gradeLabel } from '../grades';
import {
  MAX_SECONDS, MAX_VIDEO_BYTES, commentRetell, durationOf, likeRetell, listRetells, moderateRetell, posterOf, retellAuth,
  retellVideoUrl, uploadRetell, type RetellAuth, type RetellItem,
} from '../retell';
import type { UserAccount } from '../types';
import { isPlayable, loadCatalog, type LibraryVideo } from '../videoLibrary';

const mb = (n: number) => `${(n / 1024 / 1024).toFixed(1)} MB`;
const when = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
};

/** A grade's story-retelling page: students share a video of themselves retelling a story; classmates watch, like, comment. */
/** Shows a message instead of a blank screen if anything on the page goes wrong. */
export class RetellSafe extends Component<{ children: ReactNode; onBack: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <button type="button" onClick={this.props.onBack} className="quiz-back">← Back to the library · العودة إلى المكتبة</button>
        <p className="retell-note mt-4">Something went wrong on this page. Please go back and try again. · حدث خطأ، ارجع وحاول مرة أخرى.</p>
      </div>
    );
  }
}

export function RetellPage({ grade, user, onBack }: { grade: number; user: UserAccount | null; onBack: () => void }) {
  const auth = useMemo(() => retellAuth(user, grade), [user, grade]);
  const staff = user?.role === 'teacher' || user?.role === 'admin';
  const [items, setItems] = useState<RetellItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [stories, setStories] = useState<LibraryVideo[]>([]);

  async function refresh() {
    if (!auth) return;
    try {
      setItems(await listRetells(auth));
      setError(null);
    } catch (e) {
      setError(e instanceof Error && e.message === 'not set up' ? 'setup' : 'load');
      setItems([]);
    }
  }
  useEffect(() => {
    window.scrollTo({ top: 0 });
    void refresh();
    loadCatalog().then((c) => setStories(c.filter((v) => v.grade === grade && isPlayable(v) && v.subject !== 'science')));
  }, [grade, auth]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <button type="button" onClick={onBack} className="quiz-back">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to the library · العودة إلى المكتبة
      </button>
      <header className="retell-hero">
        <span aria-hidden="true" className="retell-hero-emoji">🎤</span>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[#8B1E24]">{gradeLabel(grade)}</p>
          <h1 className="retell-title">Story Retelling <span className="font-arabic" lang="ar">· إعادة سرد القصة</span></h1>
          <p className="retell-sub">Watch a story, then record yourself telling it in your own words. Your classmates can watch, like and comment.</p>
          <p className="retell-one">⭐ You only need <strong>one</strong> video — no need to retell every story. <span className="font-arabic" lang="ar" dir="rtl">يكفي فيديو واحد، لا حاجة لإعادة سرد كل القصص.</span></p>
          <p className="retell-sub font-arabic" dir="rtl" lang="ar">شاهد قصة، ثم سجّل نفسك وأنت ترويها بكلماتك. يستطيع زملاؤك المشاهدة والإعجاب والتعليق.</p>
        </div>
      </header>

      {!auth ? (
        <p className="retell-note">Sign in with a {gradeLabel(grade)} account (or as a teacher) to see this class's videos.</p>
      ) : (
        <>
          {user && !(globalThis as { __licReadOnly?: boolean }).__licReadOnly && <ShareBox auth={auth} user={user} stories={stories} staff={staff} onDone={refresh} />}
          <section aria-labelledby="retell-feed-h" className="mt-6">
            <h2 id="retell-feed-h" className="kgs-h2 retell-h2">📺 {gradeLabel(grade)} videos <span className="font-arabic" lang="ar">· فيديوهات الصف</span></h2>
            {error === 'setup' ? (
              <p className="retell-note">The school's video storage is not connected yet. A teacher needs to update the marks sheet script (see the setup guide).</p>
            ) : error ? (
              <p className="retell-note">Could not load the videos. Check the internet connection and try again.</p>
            ) : items === null ? (
              <p className="retell-note"><Loader2 className="inline h-4 w-4 animate-spin" aria-hidden="true" /> Loading…</p>
            ) : items.length === 0 ? (
              <p className="retell-note">No videos yet. Be the first to retell a story! · لا توجد فيديوهات بعد. كن أول من يروي قصة!</p>
            ) : (
              <div className="retell-grid">
                {items.map((it) => (
                  <RetellCard key={it.id} item={it} auth={auth} user={user!} staff={staff && !(globalThis as { __licReadOnly?: boolean }).__licReadOnly} mine={it.username === auth.username} onChange={refresh} />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

function ShareBox({ auth, user, stories, staff, onDone }: { auth: RetellAuth; user: UserAccount; stories: LibraryVideo[]; staff: boolean; onDone: () => void }) {
  const [story, setStory] = useState('');
  const [clip, setClip] = useState<Blob | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const camRef = useRef<HTMLVideoElement>(null);
  const recRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef(0);

  useEffect(() => () => stopStream(), []);
  useEffect(() => {
    if (!clip) return setPreview(null);
    const u = URL.createObjectURL(clip);
    setPreview(u);
    return () => URL.revokeObjectURL(u);
  }, [clip]);

  function stopStream() {
    window.clearInterval(timerRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }

  async function accept(blob: Blob) {
    setMsg(null);
    if (blob.size > MAX_VIDEO_BYTES) {
      setMsg({ kind: 'err', text: `This video is ${mb(blob.size)}; the limit is ${mb(MAX_VIDEO_BYTES)}. Record it here with "Record now" (smaller), or choose a shorter video. · الفيديو كبير جدًا.` });
      return;
    }
    const d = await durationOf(blob);
    if (d > MAX_SECONDS + 5) {
      setMsg({ kind: 'err', text: `Please keep it under ${MAX_SECONDS / 60} minutes. · يجب ألا يتجاوز ${MAX_SECONDS / 60} دقائق.` });
      return;
    }
    setClip(blob);
  }

  async function startRecording() {
    setMsg(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' }, audio: true });
      streamRef.current = stream;
      if (camRef.current) {
        camRef.current.srcObject = stream;
        void camRef.current.play();
      }
      const type = ['video/mp4', 'video/webm;codecs=vp8,opus', 'video/webm'].find((t) => MediaRecorder.isTypeSupported?.(t)) ?? '';
      const rec = new MediaRecorder(stream, { ...(type ? { mimeType: type } : {}), videoBitsPerSecond: 700_000, audioBitsPerSecond: 64_000 });
      const parts: Blob[] = [];
      rec.ondataavailable = (e) => e.data.size && parts.push(e.data);
      rec.onstop = () => {
        stopStream();
        setRecording(false);
        void accept(new Blob(parts, { type: (rec.mimeType || type || 'video/webm').split(';')[0] }));
      };
      recRef.current = rec;
      rec.start(1000);
      setRecording(true);
      setSeconds(0);
      timerRef.current = window.setInterval(() => {
        setSeconds((s) => {
          if (s + 1 >= MAX_SECONDS) recRef.current?.state === 'recording' && recRef.current.stop();
          return s + 1;
        });
      }, 1000);
    } catch {
      setMsg({ kind: 'err', text: 'The camera could not start. Allow camera and microphone, or choose a video instead. · اسمح باستخدام الكاميرا والميكروفون.' });
    }
  }

  async function send() {
    if (!clip) return;
    if (!story) {
      setMsg({ kind: 'err', text: 'Choose which story you are retelling. · اختر القصة التي ترويها.' });
      return;
    }
    setProgress(0);
    setMsg(null);
    try {
      const poster = await posterOf(clip);
      const r = await uploadRetell(auth, user, clip, story, poster, (f) => setProgress(f));
      setClip(null);
      setStory('');
      setMsg({
        kind: 'ok',
        text: r.status === 'approved' ? 'Shared with the class! · تمت المشاركة!' : 'Sent! Your teacher will check it, then your classmates can watch it. · أُرسل! سيراجعه معلّمك ثم يشاهده زملاؤك.',
      });
      onDone();
    } catch (e) {
      const m = e instanceof Error ? e.message : '';
      setMsg({ kind: 'err', text: m === 'not set up' ? 'The school video storage is not connected yet.' : m === 'too big' ? 'The video is too big.' : `Upload failed. Check the internet connection and try again. · فشل الرفع، حاول مرة أخرى.${m && m !== 'network' ? ` (${m})` : ''}` });
    } finally {
      setProgress(null);
    }
  }

  return (
    <section className="retell-share" aria-labelledby="retell-share-h">
      <h2 id="retell-share-h" className="kgs-h2 retell-h2">🎬 Share your retelling <span className="font-arabic" lang="ar">· شارك روايتك</span></h2>
      <label className="retell-field">
        <span>Which story? · أيّ قصة؟</span>
        <select value={story} onChange={(e) => setStory(e.target.value)}>
          <option value="">Choose a story… · اختر قصة…</option>
          {stories.map((v) => (
            <option key={v.id} value={v.title}>{v.title}</option>
          ))}
          <option value="Another story · قصة أخرى">Another story · قصة أخرى</option>
        </select>
      </label>

      {recording ? (
        <div className="retell-cam">
          <video ref={camRef} muted playsInline className="retell-cam-video" />
          <div className="retell-cam-bar">
            <span className="retell-rec-dot" aria-hidden="true" /> {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')} / {MAX_SECONDS / 60}:00
            <button type="button" className="quiz-gate-go" onClick={() => recRef.current?.stop()}>■ Stop · إيقاف</button>
          </div>
        </div>
      ) : clip && preview ? (
        <div className="retell-cam">
          <video src={preview} controls playsInline className="retell-cam-video" />
          <div className="retell-cam-bar">
            <span className="text-sm font-semibold">{mb(clip.size)}</span>
            <button type="button" className="quiz-gate-again" onClick={() => setClip(null)} disabled={progress !== null}>↻ Again · إعادة</button>
            <button type="button" className="quiz-gate-go" onClick={send} disabled={progress !== null}>
              {progress === null ? <><Send className="inline h-4 w-4" aria-hidden="true" /> Share · مشاركة</> : `${Math.round(progress * 100)}%`}
            </button>
          </div>
          {progress !== null && <div className="retell-progress" aria-label="Uploading"><span style={{ width: `${Math.round(progress * 100)}%` }} /></div>}
        </div>
      ) : (
        <div className="retell-actions">
          {typeof MediaRecorder !== 'undefined' && typeof navigator.mediaDevices?.getUserMedia === 'function' && (
            <button type="button" className="quiz-gate-go" onClick={startRecording}><Video className="inline h-5 w-5" aria-hidden="true" /> Record now · سجّل الآن</button>
          )}
          <label className="quiz-gate-again retell-file">
            <Upload className="inline h-5 w-5" aria-hidden="true" /> Choose a video · اختر فيديو
            <input type="file" accept="video/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) void accept(f); }} />
          </label>
        </div>
      )}
      <p className="retell-hint">Up to {MAX_SECONDS / 60} minutes. {staff ? 'Teacher videos are shared straight away.' : 'Your teacher checks each video before classmates see it.'}</p>
      {msg && <p role="status" className={`retell-msg is-${msg.kind}`}>{msg.text}</p>}
    </section>
  );
}

function RetellCard({ item, auth, user, staff, mine, onChange }: { item: RetellItem; auth: RetellAuth; user: UserAccount; staff: boolean; mine: boolean; onChange: () => void }) {
  const [src, setSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [likes, setLikes] = useState({ n: item.likes, me: item.liked });
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function play() {
    setLoading(true);
    setErr('');
    try {
      setSrc(await retellVideoUrl(auth, item.id));
    } catch {
      setErr('Could not load this video.');
    } finally {
      setLoading(false);
    }
  }
  async function like() {
    setLikes((l) => ({ n: l.n + (l.me ? -1 : 1), me: !l.me }));
    try {
      const r = await likeRetell(auth, item.id);
      setLikes({ n: r.likes, me: r.liked });
    } catch {
      setLikes({ n: item.likes, me: item.liked });
    }
  }
  async function comment() {
    const t = text.trim();
    if (!t) return;
    setBusy(true);
    try {
      await commentRetell(auth, user, item.id, t);
      setText('');
      onChange();
    } catch {
      setErr('Could not send the comment.');
    } finally {
      setBusy(false);
    }
  }
  async function moderate(status: 'approved' | 'hidden' | 'deleted' | 'visible', commentId?: string) {
    if (status === 'deleted' && !window.confirm('Delete this video for everyone?')) return;
    await moderateRetell(auth, item.id, status, commentId).catch(() => setErr('Could not change it.'));
    onChange();
  }

  return (
    <article className={`retell-card is-${item.status}`}>
      <div className="retell-media">
        {src ? (
          <video src={src} controls autoPlay playsInline className="h-full w-full bg-black object-contain" />
        ) : (
          <button type="button" className="retell-poster" onClick={play} aria-label={`Play ${item.name}'s video`}>
            {item.poster ? <img src={item.poster} alt="" /> : <span aria-hidden="true" className="text-5xl">🎬</span>}
            <span className="retell-play">{loading ? <Loader2 className="h-8 w-8 animate-spin" /> : <Play className="h-8 w-8" />}</span>
          </button>
        )}
      </div>
      <div className="retell-body">
        <p className="font-bold text-slate-900" dir="auto">{item.name}{mine && <span className="retell-me"> · you</span>}</p>
        <p className="text-xs text-slate-500" dir="auto">{item.story} · {when(item.at)}</p>
        {item.status === 'pending' && <p className="retell-status is-pending">⏳ Waiting for teacher approval · بانتظار موافقة المعلّم</p>}
        {item.status === 'hidden' && <p className="retell-status is-hidden">🙈 Hidden by a teacher</p>}
        {staff && (
          <div className="retell-mod">
            {item.status !== 'approved' && <button type="button" onClick={() => moderate('approved')}><Check className="h-4 w-4" aria-hidden="true" /> Approve</button>}
            {item.status !== 'hidden' && <button type="button" onClick={() => moderate('hidden')}><EyeOff className="h-4 w-4" aria-hidden="true" /> Hide</button>}
            <button type="button" onClick={() => moderate('deleted')}><Trash2 className="h-4 w-4" aria-hidden="true" /> Delete</button>
          </div>
        )}
        {item.status === 'approved' && (
          <>
            <div className="retell-react">
              <button type="button" aria-pressed={likes.me} onClick={like} className={`retell-like ${likes.me ? 'is-on' : ''}`}>
                <Heart className="h-5 w-5" aria-hidden="true" fill={likes.me ? 'currentColor' : 'none'} /> {likes.n}
              </button>
              <span className="retell-count"><MessageCircle className="h-4 w-4" aria-hidden="true" /> {item.comments.filter((c) => c.status === 'visible').length}</span>
            </div>
            {item.comments.length > 0 && (
              <ul className="retell-comments">
                {item.comments.map((c) => (
                  <li key={c.id} className={c.status === 'hidden' ? 'is-hidden' : ''}>
                    <b dir="auto">{c.name}</b> <span dir="auto">{c.text}</span>
                    {staff && (
                      <button type="button" className="retell-cmod" onClick={() => moderate(c.status === 'hidden' ? 'visible' : 'hidden', c.id)}>
                        {c.status === 'hidden' ? 'Show' : 'Hide'}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <form className="retell-say" onSubmit={(e) => { e.preventDefault(); void comment(); }}>
              <input value={text} onChange={(e) => setText(e.target.value.slice(0, 300))} placeholder="Say something kind… · اكتب تعليقًا لطيفًا…" dir="auto" aria-label="Comment" />
              <button type="submit" disabled={busy || !text.trim()} aria-label="Send comment"><Send className="h-4 w-4" aria-hidden="true" /></button>
            </form>
          </>
        )}
        {err && <p className="retell-msg is-err">{err}</p>}
      </div>
    </article>
  );
}
