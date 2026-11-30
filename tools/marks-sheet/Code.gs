/**
 * LIC Adam Academy — quiz marks collector (Google Apps Script web app).
 *
 * The library website sends each finished quiz here. This script:
 *   1. adds a row to the "Marks" tab of the Google Sheet it is attached to, and
 *   2. appends the same row to grades.csv in the school's PRIVATE GitHub repository.
 * The GitHub key is stored in Script Properties, never in the website.
 *
 * Script Properties to set (Project Settings → Script Properties):
 *   GITHUB_TOKEN  fine-grained token with "Contents: Read and write" on the marks repository only
 *   GITHUB_REPO   owner/name of the PRIVATE marks repository, e.g. husseinnejmeh001-code/lic-grades
 *   GITHUB_PATH   (optional) file path, default grades.csv
 *   TEACHER_KEY   the teachers' key (given with the website). Teacher and admin accounts on the website unlock it,
 *                 so only they can read the marks back for the Teacher Hub. Without it, marks can only be added.
 */
const HEADER = ['date', 'username', 'student name', 'student grade', 'video id', 'story', 'story grade', 'score', 'total', 'percent', 'answers'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const row = cleanRow(d);
    if (!row) return reply({ ok: false, error: 'invalid' });
    addToSheet(row);
    addToGitHub(row);
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action !== 'marks') return reply({ ok: true, service: 'LIC library marks' });
  const key = PropertiesService.getScriptProperties().getProperty('TEACHER_KEY');
  if (!key || p.key !== key) return reply({ ok: false, error: 'not allowed' });
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Marks');
  const values = sheet && sheet.getLastRow() > 1 ? sheet.getDataRange().getValues().slice(1) : [];
  const rows = values.map(function (r) {
    return {
      at: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
      username: String(r[1]),
      name: String(r[2]),
      studentGrade: Number(r[3]) || null,
      videoId: String(r[4]),
      title: String(r[5]),
      grade: Number(r[6]) || null,
      score: Number(r[7]),
      total: Number(r[8]),
      answers: String(r[10]),
    };
  });
  return reply({ ok: true, rows: rows });
}

function cleanRow(d) {
  const str = (v, n) => String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').slice(0, n);
  const score = Number(d.score), total = Number(d.total);
  if (!d.username || !d.videoId || !(total > 0) || !(score >= 0) || score > total) return null;
  return [
    new Date().toISOString(),
    str(d.username, 60),
    str(d.studentName, 120),
    str(d.studentGrade, 4),
    str(d.videoId, 10),
    str(d.title, 200),
    str(d.grade, 4),
    score,
    total,
    Math.round((score / total) * 100),
    str(Array.isArray(d.answers) ? d.answers.join(' ') : '', 100),
  ];
}

function addToSheet(row) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Marks') || ss.insertSheet('Marks');
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADER);
  sheet.appendRow(row);
}

function addToGitHub(row) {
  const p = PropertiesService.getScriptProperties();
  const token = p.getProperty('GITHUB_TOKEN');
  const repo = p.getProperty('GITHUB_REPO');
  const path = p.getProperty('GITHUB_PATH') || 'grades.csv';
  if (!token || !repo) return; // GitHub copy not set up yet: the Sheet still has every mark
  const url = 'https://api.github.com/repos/' + repo + '/contents/' + encodeURIComponent(path);
  const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
  const csvLine = (cells) => cells.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(',');

  let sha = null, text = csvLine(HEADER) + '\n';
  const got = UrlFetchApp.fetch(url, { headers: headers, muteHttpExceptions: true });
  if (got.getResponseCode() === 200) {
    const file = JSON.parse(got.getContentText());
    sha = file.sha;
    text = Utilities.newBlob(Utilities.base64Decode(file.content.replace(/\n/g, ''))).getDataAsString('UTF-8');
    if (!text.endsWith('\n')) text += '\n';
  }
  text += csvLine(row) + '\n';
  const body = {
    message: 'Quiz mark: ' + row[1] + ' — ' + row[5],
    content: Utilities.base64Encode(text, Utilities.Charset.UTF_8),
  };
  if (sha) body.sha = sha;
  const put = UrlFetchApp.fetch(url, {
    method: 'put', headers: headers, contentType: 'application/json', payload: JSON.stringify(body), muteHttpExceptions: true,
  });
  if (put.getResponseCode() >= 300) throw new Error('GitHub: ' + put.getResponseCode() + ' ' + put.getContentText().slice(0, 200));
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
