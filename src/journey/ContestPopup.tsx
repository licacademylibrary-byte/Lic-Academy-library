// The season's phone competition: the ad, a copy button for the Whish Money number, the "مسامح" checkbox and a
// "شارك" button that opens WhatsApp with a ready message. One person can enter more than one name.
import { useEffect, useState } from 'react';
import { beirutToday } from '../winners';
import { loadConfig } from '../quizzes';
import { X } from 'lucide-react';
import type { UserAccount } from '../types';

export const CONTEST_PHONE = '+961 71 858 327';
const WHATSAPP = '96171858327';
const joinedKey = (u: UserAccount) => `lic-contest-joined:${u.username.toLowerCase()}`;
export function hasJoined(u: UserAccount): boolean {
  try {
    return !!localStorage.getItem(joinedKey(u));
  } catch {
    return false;
  }
}
/** How many have joined so far and the goal, set by staff in site-config.json ("contest"). */
export interface ContestCount { joined: number; goal: number }
export async function contestCount(): Promise<ContestCount> {
  const c = (await loadConfig()) as { contest?: Partial<ContestCount> };
  return { joined: Math.max(0, Number(c.contest?.joined) || 0), goal: Math.max(1, Number(c.contest?.goal) || 50) };
}

function message(names: string[], user: UserAccount): string {
  const list = names.map((n, i) => `${i + 1}. ${n}`).join('\n');
  return [
    'مرحباً، أريد المشاركة في مسابقة الهاتف - موسم الميلاد (أكاديمية فينيكس).',
    "Hello, I'd like to join the phone competition - Christmas Season (Phoenix Academy).",
    '',
    `الأسماء · Names (${names.length}):`,
    list,
    '',
    `Username: ${user.username}`,
    user.grade !== null && user.grade !== undefined ? `Grade · الصف: ${user.grade < 1 ? `KG${user.grade + 4}` : user.grade}` : '',
  ]
    .filter((l, i, a) => l !== '' || a[i - 1] !== '')
    .join('\n');
}

export function ContestPopup({ user, onClose }: { user: UserAccount; onClose: () => void }) {
  const [names, setNames] = useState<string[]>([user.fullName || '']);
  const [agree, setAgree] = useState(false);
  const [copied, setCopied] = useState('');
  const [count, setCount] = useState<ContestCount | null>(null);
  useEffect(() => {
    contestCount().then(setCount).catch(() => {});
  }, []);
  const clean = names.map((n) => n.trim()).filter(Boolean);
  const canShare = agree && clean.length > 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const copy = async () => {
    const num = CONTEST_PHONE.replace(/\s/g, '');
    try {
      await navigator.clipboard.writeText(num);
    } catch {
      const t = document.createElement('textarea');
      t.value = num;
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand('copy');
      } catch {
        /* ignore */
      }
      t.remove();
    }
    setCopied('✅ Copied · تم النسخ');
    window.setTimeout(() => setCopied(''), 2500);
  };

  return (
    <div className="jr-pop jr-contest" role="dialog" aria-modal="true" aria-label="Win a new smartphone · اربح هاتفاً ذكياً جديداً" onClick={onClose}>
      <div className="jr-contest-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="jr-pop-x" onClick={onClose} aria-label="Close · إغلاق">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <img src="journey/phone-contest.jpg" alt="Win a new smartphone! The top scorer of the season wins. Entry 15$ by Whish Money. Fewer than 100 participants: everyone gets their money back." width={1080} height={1716} />
        <div className="jr-contest-body">
          {count && (
            <div className="jr-contest-bar" role="img" aria-label={`${count.joined} of ${count.goal} participants`}>
              <p>
                <b>
                  {Math.min(count.joined, count.goal)} / {count.goal}
                </b>{' '}
                participants · مشترك
              </p>
              <div className="jr-contest-track">
                <span style={{ width: `${Math.min(100, (count.joined / count.goal) * 100)}%` }} />
              </div>
            </div>
          )}
          <div className="jr-contest-num">
            <b dir="ltr">{CONTEST_PHONE}</b>
            <button type="button" className="jr-contest-copy" onClick={copy}>
              📋 Copy number · انسخ الرقم
            </button>
          </div>
          <p className="jr-contest-copied" role="status">{copied}</p>

          <fieldset className="jr-contest-names">
            <legend>Names to enter · الأسماء المشاركة</legend>
            {names.map((n, i) => (
              <div key={i} className="jr-contest-name">
                <input
                  id={`contest-name-${i}`}
                  dir="auto"
                  value={n}
                  placeholder={`Name ${i + 1} · الاسم ${i + 1}`}
                  aria-label={`Name ${i + 1} · الاسم ${i + 1}`}
                  onChange={(e) => setNames(names.map((x, k) => (k === i ? e.target.value : x)))}
                />
                {names.length > 1 && (
                  <button type="button" aria-label={`Remove name ${i + 1} · إزالة`} onClick={() => setNames(names.filter((_, k) => k !== i))}>
                    ✕
                  </button>
                )}
              </div>
            ))}
            {names.length < 10 && (
              <button type="button" className="jr-contest-add" onClick={() => setNames([...names, ''])}>
                ➕ Add another name · أضف اسماً آخر
              </button>
            )}
            <p className="jr-contest-note">Each name is one entry (15$ each). · كل اسم مشاركة واحدة (15$ لكل اسم).</p>
          </fieldset>

          <label className="jr-contest-agree" dir="rtl">
            <input id="contest-agree" type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            <span>مسامح</span>
          </label>

          <a
            className={`jr-contest-share${canShare ? '' : ' is-off'}`}
            href={canShare ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message(clean, user))}` : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!canShare}
            onClick={(e) => {
              if (!canShare) return e.preventDefault();
              try {
                localStorage.setItem(joinedKey(user), new Date().toISOString());
              } catch {
                /* ignore */
              }
            }}
          >
            شارك · Join on WhatsApp
          </a>
          {!agree && <p className="jr-contest-note">Tick «مسامح» first. · اختر «مسامح» أولاً.</p>}
          <p className="jr-contest-note">Optional participation · المشاركة اختيارية</p>
        </div>
      </div>
    </div>
  );
}

/** Once a day after the season poster, and any time from its button. Used on the KG map. */
export function useContest(user: UserAccount) {
  const key = `lic-contest-popup:${user.username.toLowerCase()}`;
  const seen = (k: string) => {
    try {
      return localStorage.getItem(k) === beirutToday();
    } catch {
      return true;
    }
  };
  const [posterDone, setPosterDone] = useState(() => seen(`lic-season-popup:${user.username.toLowerCase()}`));
  const [done, setDone] = useState(() => seen(key));
  const [open, setOpen] = useState(false);
  const [full, setFull] = useState(false);
  useEffect(() => {
    contestCount().then((c) => setFull(c.joined >= c.goal)).catch(() => {});
  }, []);
  useEffect(() => {
    const on = () => setPosterDone(true);
    window.addEventListener('lic-season-popup-closed', on);
    return () => window.removeEventListener('lic-season-popup-closed', on);
  }, []);
  const close = () => {
    setOpen(false);
    setDone(true);
    try {
      localStorage.setItem(key, beirutToday());
    } catch {
      /* private mode */
    }
  };
  return { show: open || (posterDone && !done && !full && !hasJoined(user)), close, open: () => setOpen(true) };
}
