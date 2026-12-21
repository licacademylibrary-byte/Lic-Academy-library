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
    if (d.action && String(d.action).indexOf('retell-') === 0) return reply(retellPost_(d));
    if (d.action === 'progress-save') return reply(progressSave_(d));
    if (d.action === 'photo-upload') return reply(photoUpload_(d));
    if (d.action === 'journey-save') return reply(journeySave_(d));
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
  if (p.action && String(p.action).indexOf('retell-') === 0) return reply(retellGet_(p));
  if (p.action === 'progress-board') return reply(progressBoard_(p));
  if (p.action === 'journey-mine' || p.action === 'journey-board') return reply(journeyGet_(p));
  if (p.action === 'school-board') return reply(schoolBoard_(p));
  if (p.action === 'winner-me' || p.action === 'winners' || p.action === 'winner-photo') return reply(winnersGet_(p));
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


// =====================================================================================================
// Story retelling videos: each grade's students upload a video of themselves retelling a story; classmates
// watch, like and comment. Everything stays private:
//   - videos are files in a PRIVATE Google Drive folder of this account ("LIC Story Retelling Videos"),
//     never shared by link; the website fetches them through this script only;
//   - only signed-in students of that grade (personal key, see below), teachers and admins can see them;
//   - a new video waits for a teacher's approval before classmates can see it; teachers can hide any
//     video or comment.
// Personal key: the website's build gives each student HMAC-SHA256(TEACHER_KEY, "retell:<username>:<grade>"),
// sealed inside their own account, so the script knows who is asking without storing any password.
// Staff use TEACHER_KEY itself (already in their accounts for the Teacher Hub).
// =====================================================================================================
const RETELL_HEADER = ['id', 'date', 'username', 'student name', 'grade', 'story', 'title', 'file id', 'type', 'size', 'status', 'likes', 'poster'];
const COMMENT_HEADER = ['id', 'video id', 'date', 'username', 'name', 'comment', 'status'];
const MAX_VIDEO_BYTES = 25 * 1024 * 1024;

function teacherKey_() { return PropertiesService.getScriptProperties().getProperty('TEACHER_KEY'); }
function studentKey_(username, grade) {
  const sig = Utilities.computeHmacSha256Signature('retell:' + String(username).toLowerCase() + ':' + grade, teacherKey_(), Utilities.Charset.UTF_8);
  return Utilities.base64EncodeWebSafe(sig).replace(/=+$/, '');
}
/** Who is asking: { username, grade, staff } or null. */
function who_(p) {
  const tk = teacherKey_();
  if (!tk || !p.key) return null;
  const grade = Number(p.grade);
  if (!Number.isInteger(grade) || grade < -3 || grade > 9) return null;
  const username = String(p.username || '').toLowerCase().slice(0, 60);
  if (p.key === tk) return { username: username || 'staff', grade: grade, staff: true };
  if (username && studentKey_(username, grade) === p.key) return { username: username, grade: grade, staff: false };
  return null;
}
function tab_(name, header) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) sh.appendRow(header);
  return sh;
}
function rows_(sh) { return sh.getLastRow() > 1 ? sh.getDataRange().getValues().slice(1) : []; }
function findRow_(sh, id) {
  const ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues() : [];
  for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(id)) return i + 2;
  return 0;
}
/**
 * ONE-TIME SETUP: choose "setupRetelling" in the Run menu above and press ▶ Run.
 * Google asks you to allow Google Drive; allow it. It then makes the private video folder (one folder per grade)
 * and the Retells / RetellComments tabs. Afterwards: Deploy → Manage deployments → ✏️ → New version → Deploy.
 */
function setupRetelling() {
  for (let g = -3; g <= 9; g++) if (g !== 0) folder_(g);
  tab_('Retells', RETELL_HEADER);
  tab_('RetellComments', COMMENT_HEADER);
  const id = PropertiesService.getScriptProperties().getProperty('RETELL_FOLDER_ID');
  Logger.log('Ready. Video folder: https://drive.google.com/drive/folders/' + id);
}
function folder_(grade) {
  const props = PropertiesService.getScriptProperties();
  let rootId = props.getProperty('RETELL_FOLDER_ID'), root;
  try { root = rootId ? DriveApp.getFolderById(rootId) : null; } catch (err) { root = null; }
  if (!root) { root = DriveApp.createFolder('LIC Story Retelling Videos'); props.setProperty('RETELL_FOLDER_ID', root.getId()); }
  const name = grade < 0 ? 'KG' + (grade + 4) : 'Grade ' + grade;
  const it = root.getFoldersByName(name);
  return it.hasNext() ? it.next() : root.createFolder(name);
}
const clean_ = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001F]+/g, ' ').trim().slice(0, n);

function retellGet_(p) {
  const me = who_(p);
  if (!me) return { ok: false, error: 'not allowed' };
  const videos = tab_('Retells', RETELL_HEADER), comments = tab_('RetellComments', COMMENT_HEADER);
  if (p.action === 'retell-list') {
    const all = rows_(comments);
    const items = rows_(videos).filter(function (r) {
      return Number(r[4]) === me.grade && r[10] !== 'deleted' && (r[10] === 'approved' || me.staff || String(r[2]) === me.username);
    }).map(function (r) {
      const likes = String(r[11] || '').split(',').filter(String);
      return {
        id: String(r[0]), at: r[1] instanceof Date ? r[1].toISOString() : String(r[1]), username: String(r[2]), name: String(r[3]),
        grade: Number(r[4]), story: String(r[5]), title: String(r[6]), type: String(r[8]), size: Number(r[9]), status: String(r[10]),
        likes: likes.length, liked: likes.indexOf(me.username) >= 0, poster: String(r[12] || ''),
        comments: all.filter(function (c) { return String(c[1]) === String(r[0]) && c[6] !== 'deleted' && (c[6] === 'visible' || me.staff); })
          .map(function (c) { return { id: String(c[0]), at: c[2] instanceof Date ? c[2].toISOString() : String(c[2]), username: String(c[3]), name: String(c[4]), text: String(c[5]), status: String(c[6]) }; }),
      };
    }).reverse();
    return { ok: true, items: items };
  }
  if (p.action === 'retell-video') {
    const row = findRow_(videos, p.id);
    if (!row) return { ok: false, error: 'not found' };
    const r = videos.getRange(row, 1, 1, RETELL_HEADER.length).getValues()[0];
    const allowed = Number(r[4]) === me.grade && r[10] !== 'deleted' && (r[10] === 'approved' || me.staff || String(r[2]) === me.username);
    if (!allowed) return { ok: false, error: 'not allowed' };
    const blob = DriveApp.getFileById(String(r[7])).getBlob();
    return { ok: true, type: String(r[8]), data: Utilities.base64Encode(blob.getBytes()) };
  }
  return { ok: false, error: 'unknown action' };
}

function retellPost_(d) {
  const me = who_(d);
  if (!me) return { ok: false, error: 'not allowed' };
  const videos = tab_('Retells', RETELL_HEADER), comments = tab_('RetellComments', COMMENT_HEADER);
  if (d.action === 'retell-upload') {
    const type = clean_(d.type, 40);
    if (!/^video\//.test(type) || !d.data) return { ok: false, error: 'not a video' };
    const bytes = Utilities.base64Decode(String(d.data));
    if (bytes.length > MAX_VIDEO_BYTES) return { ok: false, error: 'too big' };
    const id = Utilities.getUuid().slice(0, 8);
    const ext = type.indexOf('mp4') >= 0 ? 'mp4' : type.indexOf('quicktime') >= 0 ? 'mov' : 'webm';
    const file = folder_(me.grade).createFile(Utilities.newBlob(bytes, type, me.username + '-' + id + '.' + ext));
    const poster = /^data:image\/(jpeg|png|webp);base64,/.test(String(d.poster || '')) && String(d.poster).length < 45000 ? String(d.poster) : '';
    videos.appendRow([id, new Date().toISOString(), me.username, clean_(d.name, 120), me.grade, clean_(d.story, 120), clean_(d.title, 120),
      file.getId(), type, bytes.length, me.staff ? 'approved' : 'pending', '', poster]);
    return { ok: true, id: id, status: me.staff ? 'approved' : 'pending' };
  }
  const row = findRow_(videos, d.id);
  if (!row) return { ok: false, error: 'not found' };
  const r = videos.getRange(row, 1, 1, RETELL_HEADER.length).getValues()[0];
  if (Number(r[4]) !== me.grade || r[10] === 'deleted' || (r[10] !== 'approved' && !me.staff && String(r[2]) !== me.username)) return { ok: false, error: 'not allowed' };
  if (d.action === 'retell-like') {
    const likes = String(r[11] || '').split(',').filter(String);
    const i = likes.indexOf(me.username);
    if (i >= 0) likes.splice(i, 1); else likes.push(me.username);
    videos.getRange(row, 12).setValue(likes.join(','));
    return { ok: true, likes: likes.length, liked: i < 0 };
  }
  if (d.action === 'retell-comment') {
    const text = clean_(d.text, 300);
    if (!text) return { ok: false, error: 'empty' };
    const id = Utilities.getUuid().slice(0, 8);
    comments.appendRow([id, String(r[0]), new Date().toISOString(), me.username, clean_(d.name, 120), text, 'visible']);
    return { ok: true, id: id };
  }
  if (d.action === 'retell-moderate') {
    if (!me.staff) return { ok: false, error: 'not allowed' };
    const status = ['approved', 'hidden', 'deleted', 'visible'].indexOf(d.status) >= 0 ? d.status : null;
    if (!status) return { ok: false, error: 'bad status' };
    if (d.commentId) {
      const crow = findRow_(comments, d.commentId);
      if (!crow) return { ok: false, error: 'not found' };
      comments.getRange(crow, 7).setValue(status === 'approved' ? 'visible' : status);
      return { ok: true };
    }
    videos.getRange(row, 11).setValue(status === 'visible' ? 'approved' : status);
    if (status === 'deleted') { try { DriveApp.getFileById(String(r[7])).setTrashed(true); } catch (err) { /* already gone */ } }
    return { ok: true };
  }
  return { ok: false, error: 'unknown action' };
}


// =====================================================================================================
// Grade leaderboard: each student's device sends a summary of their progress (no answers, just how much of each
// part they have done); this keeps one row per student in the "Progress" tab. Classmates and staff read their
// grade's list back. Retelling is counted here from the Retells tab (approved videos, one per story).
// =====================================================================================================
const PROGRESS_HEADER = ['username', 'name', 'grade', 'updated', 'parts'];
const PART_IDS = ['stories', 'quizzes', 'retell', 'lab', 'worksheets', 'daily', 'kg'];

function cleanParts_(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  raw.slice(0, 8).forEach(function (p) {
    if (!p || PART_IDS.indexOf(p.id) < 0) return;
    const total = Math.round(Number(p.total));
    const done = Number(p.done);
    if (!(total > 0 && total <= 5000) || !(done >= 0)) return;
    if (out.some(function (o) { return o.id === p.id; })) return;
    out.push({ id: p.id, done: Math.min(done, total), total: total });
  });
  return out;
}

function progressSave_(d) {
  const me = who_(d);
  if (!me || me.staff) return { ok: false, error: 'not allowed' };
  const parts = cleanParts_(d.parts);
  const sh = tab_('Progress', PROGRESS_HEADER);
  const users = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues() : [];
  let row = 0;
  for (let i = 0; i < users.length; i++) if (String(users[i][0]) === me.username) { row = i + 2; break; }
  if (row) {
    // A student may use two devices: never let a device that remembers less lower what was already reached.
    let old = [];
    try { old = JSON.parse(String(sh.getRange(row, 5).getValue() || '[]')); } catch (err) { old = []; }
    parts.forEach(function (p) {
      const o = old.filter(function (x) { return x.id === p.id && Number(x.total) === p.total; })[0];
      if (o && Number(o.done) > p.done) p.done = Number(o.done);
    });
    sh.getRange(row, 1, 1, 5).setValues([[me.username, clean_(d.name, 120), me.grade, new Date().toISOString(), JSON.stringify(parts)]]);
  } else {
    sh.appendRow([me.username, clean_(d.name, 120), me.grade, new Date().toISOString(), JSON.stringify(parts)]);
  }
  return { ok: true };
}

function progressBoard_(p) {
  const me = who_(p);
  if (!me) return { ok: false, error: 'not allowed' };
  return { ok: true, rows: boardRows_(me.grade, String(p.since || '')) };
}

// The whole school's list (every grade), for the school leaderboard on each dashboard. Each row has its grade.
function schoolBoard_(p) {
  const me = who_(p);
  if (!me) return { ok: false, error: 'not allowed' };
  return { ok: true, rows: boardRows_(null, String(p.since || '')) };
}

// Progress rows of one grade (or every grade when grade is null), with retelling counted from approved videos.
function boardRows_(grade, since) {
  const retold = {};
  rows_(tab_('Retells', RETELL_HEADER)).forEach(function (r) {
    const at = r[1] instanceof Date ? r[1].toISOString() : String(r[1]);
    if ((grade !== null && Number(r[4]) !== grade) || r[10] !== 'approved' || (since && at < since)) return;
    const u = String(r[2]);
    (retold[u] = retold[u] || {})[String(r[5])] = true;
  });
  return rows_(tab_('Progress', PROGRESS_HEADER)).filter(function (r) {
    const at = r[3] instanceof Date ? r[3].toISOString() : String(r[3]);
    return (grade === null || Number(r[2]) === grade) && (!since || at >= since);
  }).map(function (r) {
    let parts = [];
    try { parts = cleanParts_(JSON.parse(String(r[4] || '[]'))); } catch (err) { parts = []; }
    parts.forEach(function (x) {
      if (x.id === 'retell') { x.total = 1; x.done = Math.min(1, Object.keys(retold[String(r[0])] || {}).length); } // one approved video completes it
    });
    return { username: String(r[0]), name: String(r[1]), grade: Number(r[2]), updated: r[3] instanceof Date ? r[3].toISOString() : String(r[3]), parts: parts };
  });
}


// =====================================================================================================
// Leaderboard winners reveal. The medal list lives ONLY here (this file is pasted into Apps Script, never
// published with the website), and the script gives it out only from REVEAL_DAY (Beirut time) on, so nobody can
// see it early. Staff (teachers' key) can preview it at any time.
// Gold winners are asked on the website to upload a photo; photos are kept in a PRIVATE Google Drive folder of
// this account ("LIC Winner Photos"), never shared by link, and the website fetches them through this script.
// =====================================================================================================
const REVEAL_DAY = '2026-12-22';
const REVEAL_AT = '2026-12-21T18:30:00Z'; // 8:30 PM Beirut, 21 December
// Fill in usernames (lower case), best first. Names and grades are read from the Progress tab.
const WINNERS = { gold: [], silver: [], bronze: [] };
const PHOTO_HEADER = ['username', 'date', 'file id', 'type', 'size'];
const MAX_PHOTO_BYTES = 900 * 1024;

function beirutDay_() { return Utilities.formatDate(new Date(), 'Asia/Beirut', 'yyyy-MM-dd'); }
function tierOf_(username) {
  const u = String(username).toLowerCase();
  return ['gold', 'silver', 'bronze'].filter(function (t) { return WINNERS[t].indexOf(u) >= 0; })[0] || null;
}
function photoFolder_() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('PHOTO_FOLDER_ID'), f = null;
  try { f = id ? DriveApp.getFolderById(id) : null; } catch (err) { f = null; }
  if (!f) { f = DriveApp.createFolder('LIC Winner Photos'); props.setProperty('PHOTO_FOLDER_ID', f.getId()); }
  return f;
}
function photoRow_(sh, username) {
  const list = rows_(sh);
  for (let i = 0; i < list.length; i++) if (String(list[i][0]) === username) return { row: i + 2, r: list[i] };
  return null;
}

function winnersGet_(p) {
  const me = who_(p);
  if (!me) return { ok: false, error: 'not allowed' };
  const open = me.staff || new Date() >= new Date(REVEAL_AT);
  const photos = tab_('WinnerPhotos', PHOTO_HEADER);
  if (p.action === 'winner-me') {
    // Only tells the asking student about themselves: gold winners are asked for a photo before the reveal.
    const gold = !me.staff && tierOf_(me.username) === 'gold';
    return { ok: true, gold: gold, hasPhoto: gold && Boolean(photoRow_(photos, me.username)), revealDay: REVEAL_DAY };
  }
  if (p.action === 'winner-photo') {
    const who = String(p.of || '').toLowerCase();
    if (tierOf_(who) !== 'gold' || !(open || who === me.username)) return { ok: false, error: 'not allowed' };
    const hit = photoRow_(photos, who);
    if (!hit) return { ok: false, error: 'not found' };
    const blob = DriveApp.getFileById(String(hit.r[2])).getBlob();
    return { ok: true, type: String(hit.r[3]), data: Utilities.base64Encode(blob.getBytes()) };
  }
  if (p.action === 'winners') {
    if (!open) return { ok: true, open: false, revealDay: REVEAL_DAY };
    const info = {};
    rows_(tab_('Progress', PROGRESS_HEADER)).forEach(function (r) { info[String(r[0])] = { name: String(r[1]), grade: Number(r[2]) }; });
    const list = function (t) {
      return WINNERS[t].map(function (u) {
        const x = info[u] || { name: u, grade: null };
        return { username: u, name: x.name, grade: x.grade, photo: t === 'gold' && Boolean(photoRow_(photos, u)) };
      });
    };
    return { ok: true, open: true, revealDay: REVEAL_DAY, gold: list('gold'), silver: list('silver'), bronze: list('bronze') };
  }
  return { ok: false, error: 'unknown action' };
}

function photoUpload_(d) {
  const me = who_(d);
  if (!me || me.staff || tierOf_(me.username) !== 'gold') return { ok: false, error: 'not allowed' };
  const type = clean_(d.type, 40);
  if (!/^image\/(jpeg|png|webp)$/.test(type) || !d.data) return { ok: false, error: 'not a photo' };
  const bytes = Utilities.base64Decode(String(d.data));
  if (bytes.length > MAX_PHOTO_BYTES) return { ok: false, error: 'too big' };
  const sh = tab_('WinnerPhotos', PHOTO_HEADER);
  const file = photoFolder_().createFile(Utilities.newBlob(bytes, type, me.username + '.' + type.split('/')[1]));
  const hit = photoRow_(sh, me.username);
  const row = [me.username, new Date().toISOString(), file.getId(), type, bytes.length];
  if (hit) {
    try { DriveApp.getFileById(String(hit.r[2])).setTrashed(true); } catch (err) { /* already gone */ }
    sh.getRange(hit.row, 1, 1, PHOTO_HEADER.length).setValues([row]);
  } else sh.appendRow(row);
  return { ok: true };
}


// =====================================================================================================
// Season journey: 30 levels per grade. This script is the judge, so a level can't be taken twice, can't be
// skipped, and only one level can be finished per day (Beirut time). Results go to the "Journey" tab.
// =====================================================================================================
const JOURNEY_HEADER = ['username', 'name', 'grade', 'level', 'lesson', 'score', 'day', 'at'];
const JOURNEY_LEVELS = 30;

function journeyRows_() {
  return rows_(tab_('Journey', JOURNEY_HEADER)).map(function (r) {
    return { username: String(r[0]), name: String(r[1]), grade: Number(r[2]), level: Number(r[3]), key: String(r[4]), score: Number(r[5]), day: r[6] instanceof Date ? Utilities.formatDate(r[6], 'Asia/Beirut', 'yyyy-MM-dd') : String(r[6]) };
  });
}

function journeySave_(d) {
  const me = who_(d);
  if (!me || me.staff) return { ok: false, error: 'not allowed' };
  const level = Math.round(Number(d.level));
  const score = Number(d.score);
  if (!(level >= 1 && level <= JOURNEY_LEVELS) || !(score >= 0 && score <= 100)) return { ok: false, error: 'invalid' };
  const mine = journeyRows_().filter(function (r) { return r.username === me.username; });
  if (mine.some(function (r) { return r.level === level; })) return { ok: true, kept: true }; // one try only: the first result stays
  if (level > 1 && !mine.some(function (r) { return r.level === level - 1; })) return { ok: false, error: 'previous level not finished' };
  const today = beirutDay_();
  if (mine.some(function (r) { return r.day === today; })) return { ok: false, error: 'one level a day' };
  tab_('Journey', JOURNEY_HEADER).appendRow([me.username, clean_(d.name, 120), me.grade, level, clean_(d.lesson, 120), Math.round(score * 10) / 10, today, new Date().toISOString()]);
  return { ok: true };
}

function journeyGet_(p) {
  const me = who_(p);
  if (!me) return { ok: false, error: 'not allowed' };
  const all = journeyRows_();
  if (p.action === 'journey-mine') {
    return { ok: true, results: all.filter(function (r) { return r.username === me.username; }).map(function (r) { return { level: r.level, key: r.key, score: r.score, day: r.day }; }) };
  }
  // Leaderboard: each student's percent = sum of level scores / 30. Students see their grade; staff every grade.
  const by = {};
  all.forEach(function (r) {
    if (!me.staff && r.grade !== me.grade) return;
    const b = by[r.username] || (by[r.username] = { username: r.username, name: r.name, grade: r.grade, sum: 0, passed: 0, done: 0 });
    b.sum += r.score; b.done += 1; if (r.score >= 50) b.passed += 1; b.name = r.name || b.name;
  });
  return { ok: true, rows: Object.keys(by).map(function (u) { const b = by[u]; return { username: b.username, name: b.name, grade: b.grade, percent: Math.round((b.sum / JOURNEY_LEVELS) * 10) / 10, passed: b.passed, done: b.done }; }) };
}
