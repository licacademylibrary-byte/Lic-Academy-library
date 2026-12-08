// Prepares sign-in data for a PUBLIC website without publishing anyone's name.
//
// Usage: node tools/build-public-accounts.mjs <academy.db> <passwords.json> <out-db> <out-accounts.json>
//   passwords.json: {"username": "password", ...} for every real account (students from the roster sheet, staff).
//
// - out-db is a copy of the database WITHOUT the real accounts (ids listed in passwords.json are removed).
// - out-accounts.json holds each real account encrypted with a key made from its own password (scrypt + AES-GCM),
//   found by a one-way hash of the username. Nothing in it can be read without that account's password.
// - Teacher/admin accounts also carry the key to an encrypted class list (all real accounts), so staff see the roster,
//   and (if MARKS_KEY is set in the environment) the marks sheet's TEACHER_KEY for reading quiz marks.
import Database from 'better-sqlite3';
import crypto from 'node:crypto';
import fs from 'node:fs';

const [dbPath, pwPath, outDb, outJson] = process.argv.slice(2);
const passwords = JSON.parse(fs.readFileSync(pwPath, 'utf8'));
const KDF = { N: 16384, r: 8, p: 1 };

const userKeyHash = (u) => crypto.createHash('sha256').update('lic-account:' + u.trim().toLowerCase()).digest('hex');
const kdf = (pw, salt) => crypto.scryptSync(pw, salt, 32, { N: KDF.N, r: KDF.r, p: KDF.p, maxmem: 64 * 1024 * 1024 });
function seal(key, obj) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', key, iv);
  const ct = Buffer.concat([c.update(JSON.stringify(obj), 'utf8'), c.final(), c.getAuthTag()]);
  return { iv: iv.toString('base64'), ct: ct.toString('base64') };
}
function verifyAppPassword(pw, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [salt, key] = stored.split(':');
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), crypto.scryptSync(pw, salt, 64));
}

fs.copyFileSync(dbPath, outDb);
const db = new Database(outDb);
const rows = db.prepare('SELECT * FROM users').all();
const rosterKey = crypto.randomBytes(32);
const real = [];
const problems = [];
for (const row of rows) {
  const pw = passwords[row.username];
  if (pw === undefined) continue; // sample accounts with made-up names stay as they are
  if (!verifyAppPassword(pw, row.password_hash)) { problems.push(`${row.username}: password does not match, left out`); continue; }
  real.push({ row, pw });
}
const entries = real.map(({ row, pw }) => {
  const salt = crypto.randomBytes(16);
  const staff = row.role === 'teacher' || row.role === 'admin';
  return {
    h: userKeyHash(row.username),
    s: salt.toString('base64'),
    ...seal(kdf(pw, salt), {
      row,
      ...(staff ? { rosterKey: rosterKey.toString('base64') } : {}),
      // The marks sheet's TEACHER_KEY: lets staff (only) read quiz marks back in the Teacher Hub.
      ...(staff && process.env.MARKS_KEY ? { marksKey: process.env.MARKS_KEY } : {}),
      // Story retelling: a personal key the marks sheet's script can check (HMAC of TEACHER_KEY), so a student
      // can post, like and comment only as themselves and only in their own grade.
      ...(!staff && row.grade !== null && process.env.MARKS_KEY
        ? { retellKey: crypto.createHmac('sha256', process.env.MARKS_KEY).update(`retell:${row.username.toLowerCase()}:${row.grade}`).digest('base64url') }
        : {}),
    }),
  };
}).sort((a, b) => a.h.localeCompare(b.h));
const roster = seal(rosterKey, real.map(({ row }) => row));

// Remove the real accounts (and anything tied to them) from the public database.
const ids = real.map(({ row }) => row.id);
const del = db.transaction(() => {
  for (const id of ids) {
    db.prepare('DELETE FROM reading_progress WHERE user_id = ?').run(id);
    db.prepare('DELETE FROM users WHERE id = ?').run(id);
  }
});
del();
db.exec('VACUUM');
db.close();
// Keep the extra-level grants already published ({ usernameHash: { scope: "-3,-2,-1,1,2" } }); they hold no names or passwords.
let grants = {};
try { grants = JSON.parse(fs.readFileSync(outJson, 'utf8')).grants ?? {}; } catch { /* first build */ }
fs.writeFileSync(outJson, JSON.stringify({ version: 1, kdf: KDF, entries, roster, ...(Object.keys(grants).length ? { grants } : {}) }));
console.log(`locked ${entries.length} accounts (${entries.length - real.filter((x) => x.row.role === 'student').length} staff)`);
if (problems.length) console.log(problems.join('\n'));
