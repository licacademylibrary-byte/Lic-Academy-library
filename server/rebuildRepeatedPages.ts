// Fixes stories whose pages repeat (e.g. pages 5 and 6 repeating the ending of page 4).
// Uses only the story's own sentences: each sentence once, in order, spread evenly across the 6 pages.
// Nothing new is written. Runs at startup and only touches stories that still have repeated pages.
import type Database from 'better-sqlite3';

const SENTENCE_END = /(?<=[.!?؟])\s+/;
const CLAUSE_END = /(?<=[؛;:،,])\s+/;

function sentences(text: string): string[] {
  return text.trim().split(SENTENCE_END).map((s) => s.trim()).filter(Boolean);
}

/** Every sentence of the pages, in order, once; a sentence contained in an earlier one is skipped. */
export function uniqueUnits(pages: string[]): string[] {
  const out: string[] = [];
  for (const t of pages) for (const s of sentences(t)) if (!out.includes(s)) out.push(s);
  return out.filter((s) => !out.some((o) => o !== s && o.includes(s)));
}

/** Spreads the units over n pages, balanced by length; splits at a comma/semicolon only if there are too few. */
export function splitIntoPages(input: string[], n = 6): string[] | null {
  const units = [...input];
  while (units.length < n) {
    let i = 0;
    units.forEach((u, k) => { if (u.length > units[i].length) i = k; });
    const m = CLAUSE_END.exec(units[i]);
    if (!m) return null;
    const a = units[i].slice(0, m.index).trim();
    const b = units[i].slice(m.index + m[0].length).trim();
    units.splice(i, 1, a, b);
  }
  const total = units.reduce((s, u) => s + u.length, 0);
  let groups: string[][] = Array.from({ length: n }, () => []);
  let g = 0;
  let acc = 0;
  units.forEach((u, i) => {
    const remainingUnits = units.length - i;
    const remainingGroups = n - g;
    if (groups[g].length && (acc + u.length / 2 > (total * (g + 1)) / n || remainingUnits < remainingGroups) && g < n - 1) g++;
    groups[g].push(u);
    acc += u.length;
  });
  if (groups.some((x) => x.length === 0)) {
    const k = Math.floor(units.length / n);
    const r = units.length % n;
    groups = [];
    let idx = 0;
    for (let j = 0; j < n; j++) {
      const c = k + (j < r ? 1 : 0);
      groups.push(units.slice(idx, idx + c));
      idx += c;
    }
  }
  if (groups.some((x) => x.length === 0)) return null;
  return groups.map((x) => x.join(' '));
}

export function rebuildRepeatedPages(db: Database.Database): number {
  const stories = db.prepare('SELECT id FROM stories ORDER BY id').all() as Array<{ id: number }>;
  const pagesOf = db.prepare('SELECT page_number, text_en, text_ar FROM story_pages WHERE story_id = ? ORDER BY page_number');
  const updEn = db.prepare('UPDATE story_pages SET text_en = ? WHERE story_id = ? AND page_number = ?');
  const updAr = db.prepare('UPDATE story_pages SET text_ar = ? WHERE story_id = ? AND page_number = ?');
  let fixed = 0;
  const run = db.transaction(() => {
    for (const { id } of stories) {
      const rows = pagesOf.all(id) as Array<{ page_number: number; text_en: string; text_ar: string }>;
      if (rows.length !== 6) continue;
      let changed = false;
      for (const [key, upd] of [['text_en', updEn], ['text_ar', updAr]] as const) {
        const texts = rows.map((r) => (r[key] || '').trim());
        if (new Set(texts).size === texts.length || texts.some((t) => !t)) continue;
        const pages = splitIntoPages(uniqueUnits(texts));
        if (!pages) continue;
        rows.forEach((r, i) => upd.run(pages[i], id, r.page_number));
        changed = true;
      }
      if (changed) fixed++;
    }
  });
  run();
  return fixed;
}
