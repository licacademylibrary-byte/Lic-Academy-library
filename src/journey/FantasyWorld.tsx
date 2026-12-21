// The journey's background: an animated, interactive fantasy world behind the map and the levels.
// Aurora sky with stars and a moon, snowy floating islands with a castle and waterfalls, drifting magic lights
// and a phoenix that crosses the sky. Tapping the sky makes sparkles; tapping the phoenix or the moon does a trick.
// Layers move a little with scrolling and with the phone's tilt. Only transforms and opacity animate (light on
// phones), and everything stands still for people who ask for reduced motion.
import { useEffect, useMemo, useRef } from 'react';

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

export function FantasyWorld() {
  const root = useRef<HTMLDivElement>(null);
  const stars = useMemo(() => Array.from({ length: 46 }, () => ({ x: rnd(0, 100), y: rnd(0, 58), s: rnd(1, 2.6), d: rnd(0, 5), t: rnd(2.5, 5) })), []);
  const motes = useMemo(() => Array.from({ length: 18 }, () => ({ x: rnd(0, 100), d: rnd(0, 14), t: rnd(10, 18), s: rnd(4, 8), h: Math.random() < 0.5 ? 'a' : 'b' })), []);

  // Parallax: scroll moves the far layers less than the near ones; tilt / pointer adds a small sideways drift.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    const paint = () => {
      raf = 0;
      el.style.setProperty('--scroll', String(Math.min(window.scrollY, 4000)));
      el.style.setProperty('--tx', tx.toFixed(3));
      el.style.setProperty('--ty', ty.toFixed(3));
    };
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      ask();
    };
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      tx = Math.max(-1, Math.min(1, e.gamma / 30)) * 0.5;
      ty = Math.max(-1, Math.min(1, (e.beta - 45) / 30)) * 0.5;
      ask();
    };
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('deviceorientation', onTilt, { passive: true });
    paint();
    return () => {
      window.removeEventListener('scroll', ask);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('deviceorientation', onTilt);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Taps on the world (not on buttons, cards or the quiz) make sparkles. A tap on the phoenix or the moon does a
  // trick even where a card covers them, since the whole world sits behind the page.
  useEffect(() => {
    const host = root.current;
    if (!host) return;
    const inside = (el: Element | null, x: number, y: number) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return x >= r.left - 8 && x <= r.right + 8 && y >= r.top - 8 && y <= r.bottom + 8;
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t || t.closest('button, a, input, select, textarea, label, .ws-sheet, .jr-board')) return;
      const x = e.clientX;
      const y = e.clientY;
      const bird = host.querySelector<HTMLElement>('.fw-phoenix');
      if (bird && inside(bird, x, y)) return phoenixTrick(host, bird, x, y);
      if (inside(host.querySelector('.fw-moon'), x, y)) return moonTrick(host, x, y);
      if (t.closest('.jr-rules, .jr-story, .jr-quiz, .jr-result, .jr-illus, .jr-tag, .jr-status, .jr-top')) return;
      burst(host, x, y, 12);
    };
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onDown);
  }, []);

  return (
    <div className="fw" ref={root} aria-hidden="true">
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="fwRock" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#4b3f8f" />
            <stop offset="1" stopColor="#1c1640" />
          </linearGradient>
          <linearGradient id="fwFall" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#a5f3fc" stopOpacity=".9" />
            <stop offset="1" stopColor="#a5f3fc" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="fw-sky" />
      <div className="fw-aurora fw-aurora-1" />
      <div className="fw-aurora fw-aurora-2" />
      <div className="fw-layer fw-stars" style={{ '--depth': 0.02 } as React.CSSProperties}>
        {stars.map((s, i) => (
          <span key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `-${s.d}s`, animationDuration: `${s.t}s` }} />
        ))}
      </div>
      <span className="fw-moon" />

      <svg className="fw-layer fw-far" style={{ '--depth': 0.04 } as React.CSSProperties} viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice">
        <path d="M0 200 L0 120 L40 80 L70 105 L110 55 L150 100 L190 70 L230 110 L270 60 L310 95 L350 65 L400 110 L400 200 Z" fill="#2a2457" />
        <path d="M110 55 L100 68 L112 64 L120 70 Z M270 60 L260 74 L272 69 L281 75 Z M350 65 L342 76 L352 72 L359 77 Z" fill="#e8ecff" opacity=".8" />
        <path d="M0 200 L0 150 L60 120 L120 145 L180 118 L250 150 L320 125 L400 150 L400 200 Z" fill="#1d1a45" />
      </svg>

      <div className="fw-layer fw-isles" style={{ '--depth': 0.09 } as React.CSSProperties}>
        {[0, 1].map((set) => (
          <div key={set} className={`fw-set fw-set-${set}`}>
            <svg className="fw-isle fw-isle-castle fw-float" viewBox="10 40 120 160">
              <path d="M20 120 Q70 104 120 120 L104 150 Q86 186 70 196 Q56 172 40 150 Z" fill="url(#fwRock)" />
              <path d="M20 120 Q70 104 120 120 Q70 128 20 120 Z" fill="#f1f5ff" />
              <rect x="54" y="78" width="30" height="40" fill="#3b2f7a" />
              <rect x="46" y="66" width="12" height="52" fill="#43358a" />
              <rect x="80" y="70" width="12" height="48" fill="#43358a" />
              <path d="M46 66 L52 50 L58 66 Z M80 70 L86 54 L92 70 Z M54 78 L69 58 L84 78 Z" fill="#c084fc" />
              <rect className="fw-win" x="65" y="92" width="7" height="10" rx="3" fill="#fde68a" />
              <rect className="fw-win fw-win-2" x="50" y="80" width="4" height="6" rx="2" fill="#fde68a" />
              <rect className="fw-win" x="84" y="84" width="4" height="6" rx="2" fill="#fde68a" />
              <rect className="fw-fall" x="108" y="124" width="5" height="70" fill="url(#fwFall)" />
            </svg>
            <svg className="fw-isle fw-isle-forest fw-float fw-float-2" viewBox="262 30 118 112">
              <path d="M270 70 Q320 58 372 72 L356 96 Q336 126 320 134 Q300 112 286 94 Z" fill="url(#fwRock)" />
              <path d="M270 70 Q320 58 372 72 Q320 79 270 70 Z" fill="#f1f5ff" />
              <path d="M292 68 L300 46 L308 68 Z M314 66 L324 38 L334 66 Z M340 68 L347 50 L354 68 Z" fill="#14532d" />
              <path d="M296 52 L300 46 L304 52 Z M318 46 L324 38 L330 46 Z M344 55 L347 50 L350 55 Z" fill="#f1f5ff" />
              <circle className="fw-win" cx="324" cy="44" r="2.2" fill="#fde68a" />
              <rect className="fw-fall" x="278" y="78" width="4" height="58" fill="url(#fwFall)" />
            </svg>
            <svg className="fw-isle fw-isle-crystal fw-float fw-float-3" viewBox="174 184 82 80">
              <path d="M180 210 Q215 200 250 212 L238 232 Q224 252 214 258 Q200 240 192 228 Z" fill="url(#fwRock)" />
              <path d="M180 210 Q215 200 250 212 Q215 217 180 210 Z" fill="#f1f5ff" />
              <circle cx="215" cy="198" r="9" fill="#7dd3fc" opacity=".35" />
              <circle className="fw-crystal" cx="215" cy="198" r="4" fill="#e0f2fe" />
            </svg>
          </div>
        ))}
      </div>

      <div className="fw-layer fw-motes" style={{ '--depth': 0.16 } as React.CSSProperties}>
        {motes.map((m, i) => (
          <span key={i} className={`fw-mote-${m.h}`} style={{ left: `${m.x}%`, width: m.s, height: m.s, animationDelay: `-${m.d}s`, animationDuration: `${m.t}s` }} />
        ))}
      </div>

      <span className="fw-phoenix">
        <svg viewBox="0 0 120 70" width="96" height="56">
          <defs>
            <linearGradient id="fwFire" x1="0" x2="1">
              <stop offset="0" stopColor="#f97316" />
              <stop offset=".6" stopColor="#facc15" />
              <stop offset="1" stopColor="#fff7ad" />
            </linearGradient>
          </defs>
          <path className="fw-tail" d="M8 40 Q24 30 44 38 Q26 44 8 58 Q18 46 8 40 Z" fill="url(#fwFire)" opacity=".85" />
          <path className="fw-wing fw-wing-back" d="M58 34 Q50 8 22 4 Q44 18 46 36 Z" fill="#f59e0b" opacity=".8" />
          <ellipse cx="66" cy="38" rx="22" ry="8" fill="url(#fwFire)" />
          <circle cx="88" cy="33" r="7" fill="#fde047" />
          <path d="M94 32 L104 34 L94 36 Z" fill="#fb923c" />
          <circle cx="90" cy="32" r="1.4" fill="#7c2d12" />
          <path className="fw-wing fw-wing-front" d="M66 36 Q62 6 36 0 Q58 18 56 40 Z" fill="url(#fwFire)" />
        </svg>
      </span>
    </div>
  );
}

function burst(host: HTMLElement, x: number, y: number, n: number, fire = false) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.className = fire ? 'fw-spark is-fire' : 'fw-spark';
    const a = (Math.PI * 2 * i) / n + rnd(-0.3, 0.3);
    const r = rnd(28, 70);
    s.style.left = `${x}px`;
    s.style.top = `${y}px`;
    s.style.setProperty('--dx', `${Math.cos(a) * r}px`);
    s.style.setProperty('--dy', `${Math.sin(a) * r}px`);
    host.appendChild(s);
    window.setTimeout(() => s.remove(), 900);
  }
}

function phoenixTrick(host: HTMLElement, bird: HTMLElement, x: number, y: number) {
  bird.classList.remove('is-trick');
  void bird.offsetWidth; // restart the loop animation
  bird.classList.add('is-trick');
  burst(host, x, y, 18, true);
}

function moonTrick(host: HTMLElement, x: number, y: number) {
  burst(host, x, y, 10);
  const s = document.createElement('span');
  s.className = 'fw-shoot';
  s.style.top = `${rnd(8, 26)}%`;
  s.style.left = `${rnd(30, 70)}%`;
  host.appendChild(s);
  window.setTimeout(() => s.remove(), 1300);
}
