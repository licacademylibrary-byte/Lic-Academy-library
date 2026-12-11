#!/usr/bin/env bash
# Assembles the public website (for GitHub Pages or any static host) into the folder given as $1.
# Needs: dist-web/ (npm run build:web), and the locked accounts made by tools/build-public-accounts.mjs:
#   $2 = public academy.db (real accounts removed), $3 = accounts.json
set -euo pipefail
OUT="$1"; DB="$2"; ACCOUNTS="$3"
rm -rf "$OUT" && mkdir -p "$OUT"
cp dist-web/app.js dist-web/index.css "$OUT/"
cp -r dist-web/assets dist-web/videos dist-web/reading "$OUT/"
cp dist-web/site-config.json "$OUT/"
# Fonts (bundled, no Google Fonts), app icons, install manifest and the offline service worker.
cp -r dist-web/fonts "$OUT/"
cp -r dist-web/brand-fonts "$OUT/"   # school typefaces (with their licence files)
cp -r dist-web/icons "$OUT/"
cp -r dist-web/vendor "$OUT/"
[ -d dist-web/kgs-voice ] && cp -r dist-web/kgs-voice "$OUT/"   # KGS World narrator clips (one fixed voice)   # Science Lab 3D scene (Three.js), loaded only when that experiment opens
cp dist-web/manifest.webmanifest "$OUT/"
VERSION=$(date +%Y%m%d%H%M%S)
sed "s/__VERSION__/$VERSION/" dist-web/sw.js > "$OUT/sw.js"
gzip -9 -c "$DB" | base64 -w0 > "$OUT/academy.db.gz.txt"
cp "$ACCOUNTS" "$OUT/accounts.json"
cat > "$OUT/index.html" <<'HTML'
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <!-- Before any sound starts: let iPhones play the site's music and effects even on silent (Safari 17+). -->
    <script>try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}</script>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="robots" content="noindex" />
    <meta name="lic-public" content="1" /><!-- school accounts come from accounts.json; never offer first-run admin setup -->
    <title>LIC Adam Academy Library</title>
    <meta name="description" content="LIC Adam Academy story library: animated stories in Arabic and English with transcripts and quizzes for KG to Grade 9." />
    <meta name="theme-color" content="#8B1E24" />
    <meta name="color-scheme" content="light dark" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <meta name="apple-mobile-web-app-title" content="LIC Library" />
    <link rel="manifest" href="./manifest.webmanifest" />
    <link rel="icon" type="image/png" sizes="32x32" href="./icons/favicon-32.png" />
    <link rel="apple-touch-icon" href="./icons/apple-touch-icon.png" />
    <link rel="stylesheet" href="./index.css?v=__VERSION__" />
    <script>
      // Apply the saved light/dark theme before anything paints (no white flash in dark mode).
      try { var t = localStorage.getItem('lic-theme'); if (t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.classList.add('dark'); } catch (e) {}
    </script>
    <style>body{background:#f6f7f9;color:#0f172a;-webkit-font-smoothing:antialiased}html.dark body{background:#0b1120;color:#e7ecf3}</style>
    <script type="module" src="./app.js?v=__VERSION__"></script>
  </head>
  <body>
    <!-- Cinematic intro: plays once per page load, then the sign-in page is revealed (see src/intro.ts). -->
    <div id="lic-intro" role="presentation">
      <div class="lic-intro-frame">
        <video id="lic-intro-video" poster="./videos/lic-intro-poster.jpg"
          muted autoplay playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback
          aria-hidden="true" tabindex="-1">
          <source src="./videos/lic-intro.mp4" type="video/mp4" />
          <source src="./videos/lic-intro.webm" type="video/webm" />
        </video>
      </div>
      <p class="lic-intro-sr">Opening the LIC library…</p>
    </div>
    <script>
      (function () {
        var root = document.getElementById('lic-intro');
        var v = document.getElementById('lic-intro-video');
        var done = false, timers = [];
        function clear() { timers.forEach(clearTimeout); timers = []; }
        function finish(reason) {
          if (done) return;
          done = true; clear();
          window.__licIntro = 'ended';
          document.documentElement.classList.remove('intro-playing');
          root.classList.add('is-leaving');
          window.dispatchEvent(new CustomEvent('lic-intro-end', { detail: reason }));
          setTimeout(function () { try { v.pause(); while (v.firstChild) v.removeChild(v.firstChild); v.load(); } catch (e) {} root.remove(); }, 1300);
        }
        // Reduced motion: no intro at all, the sign-in page shows straight away.
        if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { window.__licIntro = 'skipped'; root.remove(); return; }
        window.__licIntro = 'playing';
        document.documentElement.classList.add('intro-playing');
        // The real trigger: the video's own end. Errors reveal the sign-in page at once.
        v.addEventListener('ended', function () { finish('ended'); }, { once: true });
        v.addEventListener('error', function () { finish('error'); }, { once: true });
        // With <source> elements, a failed load is reported on the last source.
        var sources = v.getElementsByTagName('source');
        if (sources.length) sources[sources.length - 1].addEventListener('error', function () { finish('error'); }, { once: true });
        // Safety nets only (never the normal path): nothing could load, or playback stalled far past the video's length.
        var fallback = false;
        timers.push(setTimeout(function () { if (!fallback) finish('no-load'); }, 4000)); // cleared as soon as it starts playing
        v.addEventListener('playing', function () { clear(); timers.push(setTimeout(function () { finish('stalled'); }, 12000)); }, { once: true });
        v.addEventListener('playing', function () { root.classList.add('is-playing'); });
        // Autoplay blocked (e.g. iPhone Low Power Mode): play the same film as an animated image instead,
        // which browsers always start on their own. No button, no tap.
        function blocked() {
          if (fallback || done) return;
          fallback = true; clear();
          var img = new Image();
          img.alt = ''; img.setAttribute('aria-hidden', 'true'); img.className = 'lic-intro-anim';
          img.onload = function () {
            clear();
            v.replaceWith(img);
            root.classList.add('is-playing');
            timers.push(setTimeout(function () { finish('ended-anim'); }, 5000));
          };
          img.onerror = function () { finish('blocked'); };
          timers.push(setTimeout(function () { finish('no-load'); }, 4000)); // the image never arrived
          img.src = './videos/lic-intro.webp';
        }
        var p = v.play();
        if (p && p.catch) p.catch(function (err) { if (err && err.name === 'NotAllowedError') blocked(); else finish('play-failed'); });
        // Keyboard users can skip with Escape (no visible control during playback).
        document.addEventListener('keydown', function onKey(e) { if (e.key === 'Escape') { document.removeEventListener('keydown', onKey); finish('skipped'); } });
      })();
    </script>
    <div id="boot" style="min-height:60vh;display:flex;align-items:center;justify-content:center;font:16px system-ui,sans-serif;color:#475569;padding:0 16px;text-align:center">
      <span id="boot-status">Opening the library…</span>
    </div>
    <div id="root"></div>
  </body>
</html>
HTML
sed -i "s/__VERSION__/$VERSION/g" "$OUT/index.html"   # new file names each publish, so phones never reuse an old copy
touch "$OUT/.nojekyll"
du -sh "$OUT"
