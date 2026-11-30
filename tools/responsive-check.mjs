// Responsive check: opens every screen of the app at the 9 required widths, saves full-page screenshots and
// reports horizontal overflow (page wider than the viewport, and the elements that stick out).
// Usage: node tools/responsive-check.mjs <base-url> <out-dir> [width,width,...]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.argv[2] || 'http://localhost:3000';
const OUT = process.argv[3] || 'responsive-shots';
const WIDTHS = (process.argv[4] || '320,375,390,430,768,1024,1366,1440,1920').split(',').map(Number);
const HEIGHT = { 320: 640, 375: 812, 390: 844, 430: 932, 768: 1024, 1024: 768, 1366: 768, 1440: 900, 1920: 1080 };
const ACCOUNTS = { student: ['teststudent', 'stud123'], teacher: ['testteacher', 'teach123'], admin: ['testadmin', 'admin123'] };
fs.mkdirSync(OUT, { recursive: true });

async function overflow(page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
    const offenders = [];
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      // ignore content inside a scroll container that scrolls on purpose
      let p = el.parentElement, clipped = false;
      while (p && p !== document.body) {
        const cs = getComputedStyle(p);
        if (/(auto|scroll|hidden|clip)/.test(cs.overflowX)) { clipped = true; break; }
        p = p.parentElement;
      }
      if (!clipped && (r.right > vw + 1 || r.left < -1)) {
        offenders.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} [${Math.round(r.left)}..${Math.round(r.right)}]`);
      }
    }
    return { vw, sw, overflow: sw > vw + 1, offenders: offenders.slice(0, 6) };
  });
}

async function nav(page, label) {
  const direct = page.getByRole('button', { name: label, exact: true }).filter({ visible: true });
  if (await direct.count()) { await direct.first().click(); return; }
  const burger = page.getByRole('button', { name: /open menu/i });
  if (await burger.count()) { await burger.first().click(); await page.waitForTimeout(250); }
  await page.getByRole('button', { name: label, exact: true }).filter({ visible: true }).first().click();
}

async function signIn(page, who) {
  const [u, p] = ACCOUNTS[who];
  const btn = page.getByRole('button', { name: /sign in/i }).filter({ visible: true });
  if (!(await btn.count())) { const b = page.getByRole('button', { name: /open menu/i }); if (await b.count()) await b.first().click(); }
  await page.getByRole('button', { name: /sign in/i }).filter({ visible: true }).first().click();
  await page.getByPlaceholder('Enter your school username').fill(u);
  await page.getByPlaceholder('Enter your password').fill(p);
  await page.locator('form button[type="submit"]').filter({ visible: true }).first().click();
  await page.waitForTimeout(900);
}

const results = [];
async function shot(page, w, name) {
  await page.waitForTimeout(500);
  const o = await overflow(page);
  const file = path.join(OUT, `${name}_${w}.png`);
  await page.screenshot({ path: file, fullPage: true });
  results.push({ w, name, ...o });
  console.log(`${String(w).padStart(4)} ${name.padEnd(18)} ${o.overflow ? `OVERFLOW page ${o.sw}px > ${o.vw}px` : 'ok'} ${o.offenders.length ? '\n        ' + o.offenders.join('\n        ') : ''}`);
}

const browser = await chromium.launch();
for (const w of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: HEIGHT[w] || 900 }, deviceScaleFactor: 1, hasTouch: w < 1024 });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForSelector('text=Open Book', { timeout: 30000 });
  await shot(page, w, '01_library');
  const burger = page.getByRole('button', { name: /open menu/i });
  if (await burger.count() && await burger.first().isVisible()) { await burger.first().click(); await shot(page, w, '01b_menu_open'); await page.keyboard.press('Escape'); await page.waitForTimeout(200); }
  // reader + quiz
  await page.getByRole('button', { name: 'Open Book' }).first().click();
  await page.waitForTimeout(1200);
  await shot(page, w, '02_reader_quiz');
  const sq = page.getByRole('button', { name: /start comprehension quiz/i }).filter({ visible: true });
  if (await sq.count()) { await sq.first().click(); await page.waitForTimeout(600); const opt = page.locator('main button').filter({ hasText: /./ }).nth(4); await shot(page, w, '02b_quiz_question'); }
  await page.goto(BASE, { waitUntil: 'networkidle' }); await page.waitForSelector('text=Open Book');
  // auth modal
  const sb = page.getByRole('button', { name: /sign in/i }).filter({ visible: true });
  if (!(await sb.count())) { const b = page.getByRole('button', { name: /open menu/i }); if (await b.count()) await b.first().click(); }
  await page.getByRole('button', { name: /sign in/i }).filter({ visible: true }).first().click();
  await shot(page, w, '03_auth_modal');
  await page.keyboard.press('Escape');
  // student
  await page.goto(BASE, { waitUntil: 'networkidle' }); await page.waitForSelector('text=Open Book');
  await signIn(page, 'student');
  await shot(page, w, '04_student_library');
  await nav(page, 'My Profile'); await shot(page, w, '05_student_profile');
  // teacher
  await page.goto(BASE, { waitUntil: 'networkidle' }); await page.waitForSelector('text=Open Book');
  await signIn(page, 'teacher'); await page.waitForTimeout(800);
  await shot(page, w, '06_teacher_hub');
  const insp = page.getByRole('button', { name: /inspect/i }).filter({ visible: true });
  if (await insp.count()) { await insp.first().click(); await page.waitForTimeout(800); await shot(page, w, '07_teacher_student'); }
  // admin
  await page.goto(BASE, { waitUntil: 'networkidle' }); await page.waitForSelector('text=Open Book');
  await signIn(page, 'admin'); await page.waitForTimeout(800);
  await shot(page, w, '08_admin_users');
  await page.getByRole('button', { name: /^Stories/ }).filter({ visible: true }).first().click(); await shot(page, w, '09_admin_stories');
  await page.getByRole('button', { name: /quiz content/i }).filter({ visible: true }).first().click(); await shot(page, w, '10_admin_quizzes');
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(results, null, 1));
const bad = results.filter((r) => r.overflow);
console.log(`\n${results.length} screens checked, ${bad.length} with horizontal overflow`);
