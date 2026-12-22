// The journey's background: an animated, interactive fantasy world behind the map and the levels.
// Aurora sky with stars, a moon, far mountains, drifting magic lights and a phoenix that crosses the sky. The
// scenery along the path (MapScenery: floating islands, castles, snowmen, trees, cabins…) scrolls with the map, so
// every part of the journey has something around it. Tapping the sky makes sparkles; tapping the phoenix or the moon does a trick.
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

// ---- Scenery along the map ------------------------------------------------------------------------------------------

/** One scene per kind; drawn once as SVG symbols and reused, so the whole path stays light. */
export function SceneryDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="fsRock" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#4b3f8f" />
          <stop offset="1" stopColor="#1c1640" />
        </linearGradient>
        <linearGradient id="fsFall" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#a5f3fc" stopOpacity=".9" />
          <stop offset="1" stopColor="#a5f3fc" stopOpacity="0" />
        </linearGradient>
        <symbol id="fs-isle" viewBox="0 0 120 80">
          <path d="M6 22 Q60 6 114 22 L98 46 Q76 74 60 80 Q42 62 22 46 Z" fill="url(#fsRock)" />
          <path d="M6 22 Q60 6 114 22 Q60 30 6 22 Z" fill="#f1f5ff" />
        </symbol>
        <symbol id="fs-castle" viewBox="0 0 120 150">
          <use href="#fs-isle" x="0" y="70" width="120" height="80" />
          <rect x="44" y="44" width="32" height="44" fill="#3b2f7a" />
          <rect x="34" y="30" width="13" height="58" fill="#43358a" />
          <rect x="73" y="34" width="13" height="54" fill="#43358a" />
          <path d="M34 30 L40.5 12 L47 30 Z M73 34 L79.5 16 L86 34 Z M44 44 L60 22 L76 44 Z" fill="#c084fc" />
          <rect className="fw-win" x="56" y="60" width="8" height="11" rx="4" fill="#fde68a" />
          <rect className="fw-win fw-win-2" x="38" y="44" width="5" height="7" rx="2" fill="#fde68a" />
          <rect className="fw-win" x="77" y="50" width="5" height="7" rx="2" fill="#fde68a" />
          <rect className="fw-fall" x="100" y="94" width="5" height="54" fill="url(#fsFall)" />
        </symbol>
        <symbol id="fs-forest" viewBox="0 0 120 120">
          <use href="#fs-isle" x="0" y="40" width="120" height="80" />
          <path d="M24 64 L33 34 L42 64 Z M48 60 L60 22 L72 60 Z M78 64 L87 38 L96 64 Z" fill="#14532d" />
          <path d="M28 46 L33 34 L38 46 Z M54 36 L60 22 L66 36 Z M83 47 L87 38 L91 47 Z" fill="#f1f5ff" />
          <circle className="fw-win" cx="60" cy="40" r="2.4" fill="#fde68a" />
          <circle className="fw-win fw-win-2" cx="36" cy="54" r="2" fill="#f87171" />
          <circle className="fw-win" cx="86" cy="56" r="2" fill="#93c5fd" />
          <rect className="fw-fall" x="14" y="66" width="4" height="50" fill="url(#fsFall)" />
        </symbol>
        <symbol id="fs-tree" viewBox="0 0 120 140">
          <use href="#fs-isle" x="0" y="60" width="120" height="80" />
          <path d="M60 6 L84 46 L72 46 L92 76 L28 76 L48 46 L36 46 Z" fill="#166534" />
          <rect x="54" y="76" width="12" height="10" fill="#7c2d12" />
          <path className="fw-crystal" d="M60 0 L63 7 L70 7 L64 11 L66 18 L60 14 L54 18 L56 11 L50 7 L57 7 Z" fill="#fde047" />
          <circle className="fw-win" cx="52" cy="40" r="3" fill="#f87171" />
          <circle className="fw-win fw-win-2" cx="68" cy="56" r="3" fill="#fde68a" />
          <circle className="fw-win" cx="46" cy="66" r="3" fill="#60a5fa" />
          <circle className="fw-win fw-win-2" cx="74" cy="68" r="3" fill="#f472b6" />
          <rect x="34" y="80" width="14" height="10" fill="#dc2626" /><rect x="40" y="80" width="2" height="10" fill="#fde68a" />
          <rect x="74" y="81" width="12" height="9" fill="#2563eb" /><rect x="79" y="81" width="2" height="9" fill="#fde68a" />
        </symbol>
        <symbol id="fs-snowman" viewBox="0 0 120 130">
          <use href="#fs-isle" x="0" y="50" width="120" height="80" />
          <circle cx="60" cy="56" r="17" fill="#f8fafc" />
          <circle cx="60" cy="30" r="12" fill="#f8fafc" />
          <rect x="49" y="12" width="22" height="5" fill="#1e1b4b" /><rect x="53" y="0" width="14" height="13" fill="#1e1b4b" />
          <circle cx="56" cy="28" r="1.6" fill="#1e1b4b" /><circle cx="64" cy="28" r="1.6" fill="#1e1b4b" />
          <path d="M60 32 L70 34 L60 35 Z" fill="#f97316" />
          <path d="M48 40 Q60 46 72 40 L72 44 Q60 50 48 44 Z" fill="#dc2626" />
          <circle cx="60" cy="52" r="1.8" fill="#1e1b4b" /><circle cx="60" cy="60" r="1.8" fill="#1e1b4b" />
          <path className="fw-wave" d="M43 52 L28 40" stroke="#7c2d12" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M77 52 L92 44" stroke="#7c2d12" strokeWidth="2.5" strokeLinecap="round" />
        </symbol>
        <symbol id="fs-cabin" viewBox="0 0 120 120">
          <use href="#fs-isle" x="0" y="40" width="120" height="80" />
          <rect x="34" y="34" width="52" height="30" fill="#7c3f1d" />
          <path d="M28 36 L60 12 L92 36 Z" fill="#f1f5ff" />
          <rect x="74" y="16" width="8" height="14" fill="#57534e" />
          <rect className="fw-win" x="42" y="42" width="12" height="10" fill="#fde68a" />
          <rect x="62" y="44" width="12" height="20" fill="#451a03" />
          <circle className="fw-smoke" cx="78" cy="10" r="4" fill="#e2e8f0" opacity=".6" />
        </symbol>
        <symbol id="fs-crystal" viewBox="0 0 120 110">
          <use href="#fs-isle" x="0" y="30" width="120" height="80" />
          <circle cx="60" cy="26" r="18" fill="#7dd3fc" opacity=".25" />
          <path className="fw-crystal" d="M60 4 L70 24 L60 44 L50 24 Z" fill="#e0f2fe" />
          <path d="M60 4 L70 24 L60 24 Z" fill="#bae6fd" />
          <path className="fw-crystal" d="M40 22 L45 32 L40 44 L35 32 Z M80 20 L85 30 L80 44 L75 30 Z" fill="#c4b5fd" />
        </symbol>
        <symbol id="fs-rock" viewBox="0 0 60 44">
          <path d="M4 18 L14 10 L30 8 L46 11 L56 19 L48 30 L36 40 L24 41 L12 32 Z" fill="#4c4577" />
          <path d="M12 32 L24 41 L36 40 L48 30 L40 26 L22 27 Z" fill="#332d5a" />
          <path d="M4 18 L14 10 L30 8 L46 11 L56 19 Q50 24 44 21 Q38 26 31 22 Q24 27 17 22 Q10 25 4 18 Z" fill="#f8fafc" />
          <path d="M14 12 L30 9 L42 12" stroke="#ffffff" strokeWidth="2" fill="none" opacity=".8" />
        </symbol>
        <symbol id="fs-santa" viewBox="0 0 230 100">
          <g stroke="#fde68a" strokeWidth="1.6" fill="none">
            <path d="M92 58 Q120 50 150 52 M92 60 Q150 62 196 52" />
          </g>
          <g fill="#8b5a2b">
            <ellipse cx="150" cy="56" rx="18" ry="9" />
            <path d="M138 60 L132 76 M144 62 L142 78 M158 62 L162 78 M164 58 L172 72" stroke="#6b4423" strokeWidth="3" strokeLinecap="round" />
            <path d="M164 52 L172 38 L178 40 L170 54 Z" />
            <ellipse cx="178" cy="37" rx="8" ry="6" />
            <path d="M174 31 L170 20 M170 24 L164 20 M178 31 L182 19 M181 24 L188 20" stroke="#d6b98c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <ellipse cx="196" cy="50" rx="18" ry="9" />
            <path d="M184 54 L178 70 M190 56 L188 72 M204 56 L208 72 M210 52 L218 66" stroke="#6b4423" strokeWidth="3" strokeLinecap="round" />
            <path d="M210 46 L218 32 L224 34 L216 48 Z" />
            <ellipse cx="223" cy="31" rx="8" ry="6" />
            <path d="M219 25 L215 14 M215 18 L209 14 M223 25 L227 13 M226 18 L232 14" stroke="#d6b98c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </g>
          <circle cx="231" cy="32" r="3.4" fill="#ef4444" />
          <circle cx="186" cy="36" r="1.4" fill="#1f1300" /><circle cx="226" cy="30" r="1.4" fill="#1f1300" />
          <circle cx="44" cy="30" r="14" fill="#dc2626" />
          <circle cx="44" cy="22" r="9" fill="#fcd9b8" />
          <path d="M35 24 Q44 40 53 24 Q48 28 44 27 Q40 28 35 24 Z" fill="#ffffff" />
          <path d="M34 19 Q44 4 56 12 L60 18 Q50 14 34 19 Z" fill="#dc2626" />
          <path d="M34 19 L54 17" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <circle cx="61" cy="19" r="3.4" fill="#ffffff" />
          <rect x="18" y="20" width="16" height="18" rx="3" fill="#16a34a" /><rect x="24" y="20" width="3" height="18" fill="#fde68a" />
          <path d="M8 40 L92 40 L100 30 L104 32 L96 54 Q60 64 16 56 Q6 50 8 40 Z" fill="#b91c1c" />
          <path d="M14 44 L92 44" stroke="#fde68a" strokeWidth="2" />
          <path d="M6 66 Q50 74 100 62 Q108 58 106 52" stroke="#fde68a" strokeWidth="3.4" fill="none" strokeLinecap="round" />
          <path d="M30 58 L28 66 M76 58 L76 66" stroke="#fde68a" strokeWidth="2.4" />
        </symbol>
        <symbol id="fs-sleigh" viewBox="0 0 140 70">
          <path d="M10 40 Q40 52 80 40 L92 22 L66 22 L60 34 L20 34 Z" fill="#dc2626" />
          <path d="M6 50 Q50 60 96 46" stroke="#fde68a" strokeWidth="3" fill="none" />
          <rect x="30" y="18" width="20" height="16" fill="#16a34a" /><rect x="38" y="18" width="3" height="16" fill="#fde68a" />
          <path d="M96 34 Q112 24 124 28 L130 20 L128 30 Q132 34 126 38 L104 40 Z" fill="#a16207" />
          <circle cx="128" cy="26" r="2.4" fill="#ef4444" />
          <path d="M92 36 L100 34" stroke="#fde68a" strokeWidth="1.5" />
        </symbol>
      </defs>
    </svg>
  );
}

/** A shower of sparkles and fire across the screen, for a passed level. */
export function celebrate() {
  const host = document.querySelector<HTMLElement>('.fw');
  if (!host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let k = 0; k < 7; k++) {
    window.setTimeout(() => burst(host, rnd(0.12, 0.88) * window.innerWidth, rnd(0.15, 0.6) * window.innerHeight, 16, k % 2 === 0), k * 180);
  }
}
