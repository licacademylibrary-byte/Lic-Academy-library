// Leaderboard winners: (1) before the reveal, a pop-up asking each gold winner for a photo, without saying it's gold;
// (2) from the reveal day, a show that opens as soon as the library opens: bronze, then silver, then gold, then platinum (the one top winner) with photos and confetti;
// (3) from then on, a winners banner on the dashboard and library with a button to watch the show again.
// The medal list comes from the marks sheet's script, which gives it out only from REVEAL_DAY (staff: any time,
// by opening the site with #winners-preview).
import { Camera, Check, Play, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { UserAccount } from '../types';
import { beirutToday, loadWinners, shrinkPhoto, uploadPhoto, winnerMe, winnerPhoto, type Winner, type WinnersList } from '../winners';

export const REVEAL_DAY = '2026-12-22';
/** The reveal moment: 8:30 PM Beirut time on 21 December. It replays at every sign-in until the end of REVEAL_DAY. */
const REVEAL_AT = Date.parse('2026-12-21T20:30:00+02:00');
/** How long the winners banner stays up after the reveal day. */
const BANNER_UNTIL = '2027-01-31';
const isStaff = (u: UserAccount) => u.role === 'teacher' || u.role === 'admin';
const gradeName = (g: number | null) => (g === null ? '' : g < 0 ? `KG${g + 4}` : `Grade ${g}`);
const arNum = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
const gradeAr = (g: number | null) => (g === null ? '' : g < 0 ? `الروضة ${arNum(g + 4)}` : `الصف ${arNum(g)}`);
const preview = () => typeof location !== 'undefined' && location.hash === '#winners-preview';

// ---- 1. Photo request for gold winners ------------------------------------------------------------------------

export function WinnerPhotoPrompt({ user }: { user: UserAccount }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');
  const [pic, setPic] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);

  const sentKey = `lic-winner-photo-sent:${user.username}`;
  useEffect(() => {
    if (isStaff(user) || Date.now() >= REVEAL_AT) return;
    try {
      if (localStorage.getItem(sentKey) === '1') return; // already sent from this device
    } catch {
      /* no storage: ask the script */
    }
    let live = true;
    winnerMe(user)
      .then((d) => live && d.gold && !d.hasPhoto && setOpen(true))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [user, sentKey]);

  // After a successful upload, say thanks for a moment and close by itself.
  useEffect(() => {
    if (!done) return;
    const t = window.setTimeout(() => setOpen(false), 2500);
    return () => window.clearTimeout(t);
  }, [done]);

  if (!open) return null;
  const pick = async (f: File | undefined) => {
    if (!f) return;
    setErr('');
    try {
      setPic(await shrinkPhoto(f));
    } catch {
      setErr('That file is not a photo. Please choose a photo. · هذا الملف ليس صورة.');
    }
  };
  const send = async () => {
    if (!pic) return;
    setBusy(true);
    setErr('');
    try {
      await uploadPhoto(user, pic);
      try {
        localStorage.setItem(sentKey, '1');
      } catch {
        /* the script also remembers it */
      }
      setDone(true);
    } catch (e) {
      setErr(`Upload failed (${e instanceof Error ? e.message : 'error'}). Please try again. · تعذّر الرفع، حاول مجددًا.`);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="lic-ann" role="dialog" aria-modal="true" aria-label="A special surprise · مفاجأة خاصة">
      <div className="win-ask">
        <button type="button" className="lic-ann-x" onClick={() => setOpen(false)} aria-label="Close · إغلاق">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="win-ask-star" aria-hidden="true">🌟</div>
        <h2>Congrats, you're a top reader!</h2>
        <p className="win-ask-ar" lang="ar" dir="rtl">مبروك، أنت من أفضل القرّاء!</p>
        {done ? (
          <>
            <p className="win-ask-text">
              <Check className="inline h-5 w-5 text-emerald-600" aria-hidden="true" /> Photo received. Thank you! See you tomorrow for the surprise.
            </p>
            <p className="win-ask-text" lang="ar" dir="rtl">وصلت صورتك، شكرًا! نراك غدًا مع المفاجأة.</p>
            <button type="button" className="win-btn" onClick={() => setOpen(false)}>Close · إغلاق</button>
          </>
        ) : (
          <>
            <p className="win-ask-text">Upload your photo before tonight for a special surprise.</p>
            <p className="win-ask-text" lang="ar" dir="rtl">ارفع صورتك قبل الليلة لمفاجأة خاصة.</p>
            <input ref={input} type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files?.[0])} />
            {pic ? <img className="win-ask-pic" src={pic} alt="Your photo · صورتك" /> : null}
            <div className="win-ask-btns">
              <button type="button" className={pic ? 'win-btn win-btn-ghost' : 'win-btn'} onClick={() => input.current?.click()} disabled={busy}>
                <Camera className="h-5 w-5" aria-hidden="true" /> {pic ? 'Choose another · صورة أخرى' : 'Choose a photo · اختر صورة'}
              </button>
              {pic && (
                <button type="button" className="win-btn" onClick={send} disabled={busy}>
                  {busy ? 'Uploading… · جارٍ الرفع' : 'Send my photo · أرسل صورتي'}
                </button>
              )}
            </div>
            {err && <p className="win-ask-err">{err}</p>}
            <p className="win-ask-note">Only your face, please, with a plain background. · صورة لوجهك فقط وخلفية بسيطة.</p>
          </>
        )}
      </div>
    </div>
  );
}

// Platinum: the one top winner, taken out of the script's gold list. Only a hash of the username is kept here,
// so no student's name or username is in the public site files.
const PLATINUM = ['d3d9d6d2eb73b53a999f30ab9f0bf1183c895e769e2ca4aa12597563b1b28f66'];
type Show = WinnersList & { platinum: Winner[] };
async function hashOf(u: string) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`lic-platinum:${u.toLowerCase()}`));
  return Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join('');
}
async function withPlatinum(l: WinnersList | null): Promise<Show | null> {
  if (!l) return null;
  const top = await Promise.all(l.gold.map(async (w) => PLATINUM.includes(await hashOf(w.username))));
  return { ...l, platinum: l.gold.filter((_, i) => top[i]), gold: l.gold.filter((_, i) => !top[i]) };
}

// One fetch per page load for the list and for each photo, shared by the show and the banner.
let listJob: { who: string; p: Promise<Show | null> } | null = null;
function winnersFor(user: UserAccount) {
  if (!listJob || listJob.who !== user.username) {
    const p = loadWinners(user).then(withPlatinum).catch(() => null);
    listJob = { who: user.username, p };
    p.then((l) => {
      if (!l && listJob?.p === p) listJob = null; // not out yet (or offline): ask again next time
    });
    // Start fetching the gold photos straight away so they're ready when the gold cards appear.
    p.then((l) => [...(l?.platinum ?? []), ...(l?.gold ?? [])].forEach((w) => w.photo && photoFor(user, w.username)));
  }
  return listJob.p;
}
const photoJobs = new Map<string, Promise<string | null>>();
function photoFor(user: UserAccount, of: string) {
  let p = photoJobs.get(of);
  if (!p) {
    // The script can be busy when the whole school signs in at once: try a few times, and never keep a failure.
    p = (async () => {
      for (let i = 0; i < 5; i++) {
        const src = await winnerPhoto(user, of);
        if (src) return src;
        await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
      }
      return null;
    })();
    photoJobs.set(of, p);
    p.then((src) => {
      if (!src && photoJobs.get(of) === p) photoJobs.delete(of);
    });
  }
  return p;
}

// ---- 2. The reveal show ---------------------------------------------------------------------------------------

type Stage = 'intro' | 'bronze' | 'silver' | 'gold' | 'platinum';
type Tier = Exclude<Stage, 'intro'>;
const STAGES: Stage[] = ['intro', 'bronze', 'silver', 'gold', 'platinum'];
const STAGE_MS: Record<Stage, number> = { intro: 3500, bronze: 7000, silver: 7000, gold: 8000, platinum: 0 };
const withPhoto = (t: Tier) => t === 'gold' || t === 'platinum';
const TIER = {
  bronze: { medal: '🥉', en: 'Bronze', ar: 'البرونزية', prize: 'Certificate', prizeAr: 'شهادة' },
  silver: { medal: '🥈', en: 'Silver', ar: 'الفضية', prize: 'Gift + certificate', prizeAr: 'هدية + شهادة' },
  gold: { medal: '🥇', en: 'Gold', ar: 'الذهبية', prize: 'Write your own story, published on the website under your name + certificate', prizeAr: 'اكتب قصتك الخاصة وتُنشر على الموقع باسمك + شهادة' },
  platinum: { medal: '💎', en: 'Platinum · Top reader of the school', ar: 'البلاتينية · أفضل قارئة في المدرسة', prize: 'Cash prize + certificate', prizeAr: 'جائزة مالية + شهادة' },
} as const;

function Confetti() {
  const bits = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 2.5,
        dur: 3 + Math.random() * 3,
        color: ['#f6c453', '#8B1E24', '#ffffff', '#2f9e6a', '#4f7bd9', '#e2725b'][i % 6],
        rot: Math.random() * 360,
      })),
    [],
  );
  return (
    <div className="win-confetti" aria-hidden="true">
      {bits.map((b, i) => (
        <span key={i} style={{ left: `${b.left}%`, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s`, background: b.color, transform: `rotate(${b.rot}deg)` }} />
      ))}
    </div>
  );
}

function Card({ w, tier, user, i }: { w: Winner; tier: Tier; user: UserAccount; i: number }) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    if (withPhoto(tier) && w.photo) photoFor(user, w.username).then(setSrc);
  }, [tier, w, user]);
  return (
    <li className={`win-card win-${tier}`} style={{ '--i': i } as React.CSSProperties}>
      {withPhoto(tier) && (
        <span className="win-photo">{src ? <img src={src} alt="" /> : <span aria-hidden="true">{w.name.trim().slice(0, 1)}</span>}</span>
      )}
      <span className="win-medal" aria-hidden="true">{TIER[tier].medal}</span>
      <span className="win-name" dir="auto">{w.name}</span>
      <span className="win-grade">
        <span>{gradeName(w.grade)}</span>
        <span lang="ar" dir="rtl">{gradeAr(w.grade)}</span>
      </span>
    </li>
  );
}

export function WinnersReveal({ user, list, onClose, loop = false }: { user: UserAccount; list: Show | null; onClose?: () => void; loop?: boolean }) {
  const [stage, setStage] = useState<Stage>('intro');
  useEffect(() => {
    if (loop && stage === 'platinum' && list) {
      const t = window.setTimeout(() => setStage('intro'), 12000);
      return () => window.clearTimeout(t);
    }
    const ms = STAGE_MS[stage];
    // The intro opens at once and holds until the list has arrived.
    if (!ms || !list) return;
    const t = window.setTimeout(() => setStage(STAGES[STAGES.indexOf(stage) + 1]), ms);
    return () => window.clearTimeout(t);
  }, [stage, list, loop]);
  useEffect(() => {
    if (!onClose) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  const next = () => list && stage !== 'platinum' && setStage(STAGES[STAGES.indexOf(stage) + 1]);
  return (
    <div className={`win-show win-show-${stage}`} role="dialog" aria-modal="true" aria-label="Leaderboard winners · الفائزون" onClick={next}>
      {onClose && (
        <button type="button" className="lic-ann-x" onClick={(e) => { e.stopPropagation(); onClose(); }} aria-label="Close · إغلاق">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
      {(stage === 'gold' || stage === 'platinum') && <Confetti key={stage} />}
      <div className="win-stage" key={stage}>
        {stage === 'intro' ? (
          <div className="win-intro">
            <div className="win-trophy" aria-hidden="true">🏆</div>
            <h2>The leaderboard winners are…</h2>
            <p lang="ar" dir="rtl">الفائزون في لوحة المتصدّرين هم…</p>
          </div>
        ) : (
          <>
            <p className="win-tier-kicker">{TIER[stage].medal} {TIER[stage].en} · <span lang="ar">{TIER[stage].ar}</span></p>
            <p className="win-tier-prize">{TIER[stage].prize}</p>
            <p className="win-tier-prize" lang="ar" dir="rtl">{TIER[stage].prizeAr}</p>
            <ul className="win-cards">
              {list?.[stage].map((w, i) => (
                <Card key={w.username} w={w} tier={stage} user={user} i={i} />
              ))}
            </ul>
            {stage === 'platinum' ? (
              <p className="win-congrats">Congratulations to all our winners! · <span lang="ar">مبروك لجميع الفائزين!</span></p>
            ) : (
              <p className="win-tap">Tap to continue · اضغط للمتابعة</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ---- 3. Show that opens by itself as soon as the library opens ----------------------------------------------
// On the reveal day it opens at every sign-in or reload; after that, once for anyone who hadn't seen it yet.

let autoShown = false; // once per page load, even if the app re-renders this

/** Today's date in Beirut, kept fresh so the show and banner switch on at midnight on an open page too. */
function useClock() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 15000);
    return () => window.clearInterval(t);
  }, []);
  return { now, today: beirutToday() };
}

export function WinnersAutoShow({ user }: { user: UserAccount }) {
  const { now, today } = useClock();
  const revealed = now >= REVEAL_AT;
  const seenKey = `lic-winners-seen:${user.username}`;
  const seen = () => {
    try {
      return localStorage.getItem(seenKey) === '1';
    } catch {
      return false;
    }
  };
  const staffPreview = isStaff(user) && preview();
  const due = staffPreview || (revealed && today <= REVEAL_DAY) || (revealed && today > REVEAL_DAY && today <= BANNER_UNTIL && !seen());
  const [showing, setShowing] = useState(() => due && !autoShown);
  const [list, setList] = useState<Show | null>(null);
  useEffect(() => {
    if (due && !autoShown) setShowing(true); // page was already open at midnight
  }, [due]);

  useEffect(() => {
    if (!showing) return;
    autoShown = true;
    let on = true;
    winnersFor(user).then((l) => {
      if (!on) return;
      if (!l) {
        autoShown = false; // try again on the next check
        return setShowing(false); // list not out yet (or no connection): close quietly
      }
      setList(l);
      try {
        localStorage.setItem(seenKey, '1');
      } catch {
        /* private mode: fine */
      }
    });
    return () => {
      on = false;
    };
  }, [showing, user, seenKey]);

  return showing ? <WinnersReveal user={user} list={list} onClose={() => setShowing(false)} /> : null;
}

// ---- 4. Countdown on top of the dashboard until the reveal (midnight Beirut time) ---------------------------

const two = (n: number) => String(n).padStart(2, '0');

export function WinnersCountdown() {
  const [now, setNow] = useState(() => Date.now());
  const left = REVEAL_AT - now;
  useEffect(() => {
    if (left <= 0) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [left <= 0]); // eslint-disable-line react-hooks/exhaustive-deps
  if (left <= 0) return null;
  const s = Math.floor(left / 1000);
  const parts: [number, string, string][] = [
    [Math.floor(s / 86400), 'days', 'يوم'],
    [Math.floor(s / 3600) % 24, 'hours', 'ساعة'],
    [Math.floor(s / 60) % 60, 'min', 'دقيقة'],
    [s % 60, 'sec', 'ثانية'],
  ];
  return (
    <div className="mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 pt-3 sm:px-6 lg:px-8">
      <section className="win-count" aria-label="Countdown to the winners reveal · العدّ التنازلي لإعلان الفائزين">
        <div className="win-count-title">
          <span aria-hidden="true">🏆</span>
          <span>
            Leaderboard winners revealed in
            <span className="win-count-ar" lang="ar" dir="rtl">إعلان الفائزين في لوحة المتصدّرين بعد</span>
          </span>
        </div>
        <div className="win-count-clock" role="timer" aria-live="off">
          {parts.map(([v, en, ar], i) =>
            i === 0 && v === 0 ? null : (
              <span key={en} className="win-count-cell">
                <b>{two(v)}</b>
                <small>
                  {en} · <span lang="ar">{ar}</span>
                </small>
              </span>
            ),
          )}
        </div>
        <p className="win-count-prize">💎 Platinum · 🥇 Gold · 🥈 Silver · 🥉 Bronze</p>
      </section>
    </div>
  );
}

function Face({ w, tier, user }: { w: Winner; tier: 'platinum' | 'gold'; user: UserAccount }) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    if (w.photo) photoFor(user, w.username).then(setSrc);
  }, [w, user]);
  return (
    <li className={`win-face win-face-${tier}`}>
      <span className="win-face-pic">{src ? <img src={src} alt="" /> : <span aria-hidden="true">{w.name.trim().slice(0, 1)}</span>}</span>
      <span className="win-face-medal" aria-hidden="true">{tier === 'platinum' ? '💎' : '🥇'}</span>
      <span className="win-face-name" dir="auto">{w.name}</span>
      <span className="win-face-grade">{gradeName(w.grade)}</span>
    </li>
  );
}

// ---- 5. Banner with a button to watch the show again ---------------------------------------------------------------

export function WinnersBanner({ user }: { user: UserAccount }) {
  const [list, setList] = useState<Show | null>(null);
  const [showing, setShowing] = useState(false);
  const { now, today } = useClock();
  const live = now >= REVEAL_AT && today <= BANNER_UNTIL;
  const staffPreview = isStaff(user) && preview();

  useEffect(() => {
    if (!live && !staffPreview) return;
    let on = true;
    winnersFor(user).then((l) => {
      if (on && l) setList(l);
    });
    return () => {
      on = false;
    };
  }, [user, live, staffPreview]);

  if (!list) return null;
  return (
    <>
      <div className="mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 pt-3 sm:px-6 lg:px-8">
        <section className="win-banner" aria-label="Leaderboard winners · الفائزون">
          <span className="win-banner-cup" aria-hidden="true">🏆</span>
          <div className="win-banner-body">
            <p className="win-banner-title">Leaderboard winners · <span lang="ar">الفائزون في لوحة المتصدّرين</span></p>
            <ul className="win-banner-faces">
              {list.platinum.map((w) => (
                <Face key={w.username} w={w} tier="platinum" user={user} />
              ))}
              {list.gold.map((w) => (
                <Face key={w.username} w={w} tier="gold" user={user} />
              ))}
            </ul>
            <p className="win-banner-names">
              {list.silver.map((w) => (
                <span key={w.username} className="win-chip" dir="auto">🥈 {w.name} · {gradeName(w.grade)}</span>
              ))}
              {list.bronze.map((w) => (
                <span key={w.username} className="win-chip" dir="auto">🥉 {w.name} · {gradeName(w.grade)}</span>
              ))}
            </p>
          </div>
          <button type="button" className="win-btn" onClick={() => setShowing(true)}>
            <Play className="h-4 w-4" aria-hidden="true" /> Watch the reveal · شاهد الإعلان
          </button>
        </section>
      </div>
      {showing && <WinnersReveal user={user} list={list} onClose={() => setShowing(false)} />}
    </>
  );
}

// ---- 5b. On the journey page: the past season's winners, always shown ------------------------------------------

export function PastWinners({ user }: { user: UserAccount }) {
  const [list, setList] = useState<Show | null>(null);
  const [showing, setShowing] = useState(false);
  useEffect(() => {
    let on = true;
    winnersFor(user).then((l) => {
      if (on && l) setList(l);
    });
    return () => {
      on = false;
    };
  }, [user]);
  if (!list) return null;
  const items = [
    ...list.platinum.map((w) => ({ key: w.username, medal: '💎', name: w.name, grade: gradeName(w.grade) })),
    ...list.gold.map((w) => ({ key: w.username, medal: '🥇', name: w.name, grade: gradeName(w.grade) })),
    ...list.silver.map((w) => ({ key: w.username, medal: '🥈', name: w.name, grade: gradeName(w.grade) })),
    ...list.bronze.map((w) => ({ key: w.username, medal: '🥉', name: w.name, grade: gradeName(w.grade) })),
  ];
  return (
    <>
      <div className="jr-ticker" role="region" aria-label="Past season winners · فائزو الموسم الماضي">
        <span className="jr-ticker-label">🏆 <span>Past season winners · <span lang="ar">فائزو الموسم الماضي</span></span></span>
        <div className="jr-ticker-track">
          <div className="jr-ticker-run" style={{ animationDuration: `${Math.max(18, items.length * 5)}s` }}>
            {[0, 1].map((copy) => (
              <span key={copy} className="jr-ticker-items" aria-hidden={copy === 1}>
                {items.map((it) => (
                  <span key={it.key} className="jr-ticker-item" dir="auto">
                    {it.medal} <b>{it.name}</b> · {it.grade}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
        <button type="button" className="jr-ticker-play" onClick={() => setShowing(true)} aria-label="Watch the reveal · شاهد الإعلان">
          <Play className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {showing && <WinnersReveal user={user} list={list} onClose={() => setShowing(false)} />}
    </>
  );
}

// ---- 6. Between seasons: the library is closed and students see only the reveal, on a loop -----------------------

/** While true, students (not staff) see only the winners reveal until the next season opens. */
export const SEASON_CLOSED = true;
export const seasonClosedFor = (u: UserAccount | null) => SEASON_CLOSED && !!u && !isStaff(u);

export function WinnersLoop({ user, onLogout }: { user: UserAccount; onLogout: () => void }) {
  const [list, setList] = useState<Show | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let on = true;
    let t = 0;
    const load = () =>
      winnersFor(user).then((l) => {
        if (!on) return;
        if (l) {
          setList(l);
          setFailed(false);
        } else {
          setFailed(true);
          t = window.setTimeout(load, 20000);
        }
      });
    load();
    return () => {
      on = false;
      window.clearTimeout(t);
    };
  }, [user]);
  return (
    <div className="win-closed">
      <WinnersReveal user={user} list={list} loop />
      <div className="win-closed-bar">
        <p>
          The library is closed until the next season. See you soon!
          <span lang="ar" dir="rtl">المكتبة مغلقة حتى الموسم القادم. إلى اللقاء قريبًا!</span>
          {failed && <span className="win-closed-err">Can't load the winners right now, trying again… · جارٍ المحاولة مجددًا…</span>}
        </p>
        <button type="button" onClick={onLogout}>Sign out · تسجيل الخروج</button>
      </div>
    </div>
  );
}
