// Checks worksheet content for mistakes the app cannot catch at run time.
//   npx tsx tools/check-worksheets.ts                       → every unit in the catalog
//   npx tsx tools/check-worksheets.ts a.ts b.ts figs.tsx    → only these unit files (+ diagram files in figures/)
import path from 'path';
import { pathToFileURL } from 'url';
import type { FigureDef } from '../src/worksheets/figures';
import type { Unit } from '../src/worksheets/types';

const args = process.argv.slice(2);
const load = (f: string) => import(pathToFileURL(path.resolve(f)).href);

let errs = 0;
const bad = (m: string) => {
  errs++;
  console.log('ERR', m);
};

const { FIGURES } = (await load('src/worksheets/figures.tsx')) as { FIGURES: Record<string, FigureDef> };
const figures: Record<string, FigureDef> = { ...FIGURES };
let units: Unit[] = [];
const { UNITS } = (await load('src/worksheets/catalog.ts')) as { UNITS: Unit[] };

if (args.length) {
  for (const f of args) {
    const mod = await load(f);
    for (const v of Object.values(mod)) {
      if (v && typeof v === 'object' && 'lessons' in (v as object)) units.push(v as Unit);
      else if (f.includes(`${path.sep}figures${path.sep}`) || f.includes('/figures/')) {
        for (const [id, def] of Object.entries(v as Record<string, FigureDef>)) {
          if (figures[id] && !FIGURES[id]) bad(`figure id used twice: ${id}`);
          figures[id] = def;
        }
      }
    }
  }
  for (const u of units) if (UNITS.some((c) => c.id === u.id && c !== u)) bad(`unit id already in the catalog: ${u.id}`);
} else units = UNITS;

const unitIds = new Set<string>();
let lessons = 0;
let qs = 0;
for (const u of units) {
  if (unitIds.has(u.id)) bad(`duplicate unit id ${u.id}`);
  unitIds.add(u.id);
  if (![6, 7, 8, 9].includes(u.grade)) bad(`${u.id}: grade ${u.grade}`);
  if (u.grade === 6 && ['biology', 'physics', 'chemistry'].includes(u.subject)) bad(`${u.id}: Grade 6 uses 'sciences'`);
  if (u.grade !== 6 && u.subject === 'sciences') bad(`${u.id}: 'sciences' is Grade 6 only`);
  if (u.lessons.length < 3) bad(`${u.id}: only ${u.lessons.length} lessons`);
  const lessonIds = new Set<string>();
  for (const l of u.lessons) {
    lessons++;
    const at = `${u.id}/${l.id}`;
    if (lessonIds.has(l.id)) bad(`${at}: duplicate lesson id`);
    lessonIds.add(l.id);
    if (l.rules.length < 2) bad(`${at}: fewer than 2 rule blocks`);
    for (const r of l.rules) {
      if (!r.points.length) bad(`${at}: rule "${r.title}" has no points`);
      if (r.figure && !figures[r.figure]) bad(`${at}: rule "${r.title}" uses unknown figure "${r.figure}"`);
    }
    if (l.questions.length < 5) bad(`${at}: fewer than 5 questions`);
    if (new Set(l.questions.map((q) => q.prompt)).size !== l.questions.length) bad(`${at}: two questions with the same prompt`);
    const kinds = new Set(l.questions.map((q) => q.type));
    if (kinds.size < 2) bad(`${at}: use at least 2 question types`);
    l.questions.forEach((q, i) => {
      qs++;
      const w = `${at}#${i + 1}`;
      if (q.figure && q.type !== 'label' && !figures[q.figure]) bad(`${w}: unknown figure "${q.figure}"`);
      if (!q.prompt.trim()) bad(`${w}: empty prompt`);
      switch (q.type) {
        case 'mcq':
          if (q.options.length < 2) bad(`${w}: mcq needs 2+ options`);
          if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) bad(`${w}: mcq answer index out of range`);
          if (new Set(q.options).size !== q.options.length) bad(`${w}: duplicate options`);
          break;
        case 'fill':
          if (!q.prompt.includes('___')) bad(`${w}: fill prompt must contain ___`);
          if ((q.prompt.match(/___/g) ?? []).length !== 1) bad(`${w}: fill prompt must contain exactly one ___`);
          if (!q.answers.length || q.answers.some((a) => !a.trim())) bad(`${w}: fill needs answers`);
          break;
        case 'num':
          if (!Number.isFinite(q.answer)) bad(`${w}: num answer is not a number`);
          break;
        case 'match':
          if (q.pairs.length < 2) bad(`${w}: match needs 2+ pairs`);
          if (new Set(q.pairs.map((p) => p[0])).size !== q.pairs.length) bad(`${w}: duplicate left items`);
          if (new Set(q.pairs.map((p) => p[1])).size !== q.pairs.length) bad(`${w}: duplicate right items`);
          break;
        case 'order':
          if (q.items.length < 3) bad(`${w}: order needs 3+ items`);
          if (new Set(q.items).size !== q.items.length) bad(`${w}: duplicate order items`);
          break;
        case 'sort':
          if (q.groups.length < 2) bad(`${w}: sort needs 2+ groups`);
          if (q.items.some(([, g]) => !Number.isInteger(g) || g < 0 || g >= q.groups.length)) bad(`${w}: sort group index out of range`);
          if (new Set(q.items.map((x) => x[0])).size !== q.items.length) bad(`${w}: duplicate sort items`);
          for (let g = 0; g < q.groups.length; g++) if (!q.items.some(([, k]) => k === g)) bad(`${w}: group "${q.groups[g]}" has no items`);
          break;
        case 'label': {
          const def = figures[q.figure];
          if (!def) bad(`${w}: unknown figure "${q.figure}"`);
          else if (def.markers !== q.labels.length) bad(`${w}: figure "${q.figure}" has ${def.markers} markers but ${q.labels.length} labels`);
          const all = [...q.labels, ...(q.extra ?? [])];
          if (new Set(all).size !== all.length) bad(`${w}: duplicate labels`);
          break;
        }
        case 'tf':
          break;
      }
    });
  }
}
console.log({ units: units.length, lessons, questions: qs, errors: errs });
process.exit(errs ? 1 : 0);
