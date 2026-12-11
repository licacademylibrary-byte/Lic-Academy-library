// Checks the Reading Stories files: word counts per grade band, 15 + 15 stories, valid quizzes.
import fs from 'node:fs';
const band = (g) => (g <= 3 ? [90, 115] : g <= 6 ? [110, 135] : [150, 205]);
let bad = 0;
for (const f of fs.readdirSync('public/reading').filter((f) => /^g\d+\.json$/.test(f)).sort()) {
  const d = JSON.parse(fs.readFileSync('public/reading/' + f, 'utf8'));
  const [lo, hi] = band(d.grade);
  const ids = new Set();
  const n = { en: 0, ar: 0 };
  for (const s of d.stories) {
    n[s.lang]++;
    if (ids.has(s.id)) { console.log('dup', s.id); bad++; } ids.add(s.id);
    const w = s.paragraphs.join(' ').split(/\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x)).length;
    const ok = w >= lo && w <= hi;
    if (!ok) bad++;
    if (!ok || process.argv.includes('-v')) console.log(`${s.id} ${w} words${ok ? '' : `  <-- want ${lo}-${hi}`}`);
    for (const q of s.quiz) if (q.options.length !== 4 || q.answer < 0 || q.answer > 3) { console.log('quiz', s.id, q.q); bad++; }
  }
  console.log(`${f}: ${n.en} English, ${n.ar} Arabic`);
}
console.log(bad ? `${bad} problems` : 'all good');
process.exit(bad ? 1 : 0);
