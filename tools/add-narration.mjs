// Adds narration recordings to the library.
// Usage: node tools/add-narration.mjs <file-or-folder> [...more]
// Copies every story-XXX-pN-LANG.mp3 it finds into public/narration/ (ignoring any prefix before "story-"),
// then rewrites public/narration/index.json with the full list of recordings.
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../public/narration');
const NAME = /(story-\d{3}-p[1-6]-(?:ar|en)\.mp3)$/i;
fs.mkdirSync(OUT, { recursive: true });

function* walk(p) {
  const st = fs.statSync(p);
  if (st.isDirectory()) for (const f of fs.readdirSync(p)) yield* walk(path.join(p, f));
  else yield p;
}

let added = 0;
for (const arg of process.argv.slice(2)) {
  for (const file of walk(arg)) {
    const m = NAME.exec(path.basename(file));
    if (!m) continue;
    fs.copyFileSync(file, path.join(OUT, m[1].toLowerCase()));
    added++;
  }
}
const files = fs.readdirSync(OUT).filter((f) => NAME.test(f)).sort();
fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify({ files }, null, 0) + '\n');
console.log(`added ${added}, library now has ${files.length} recordings`);
