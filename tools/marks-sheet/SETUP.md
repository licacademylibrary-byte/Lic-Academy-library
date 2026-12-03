# Quiz marks sheet — one-time setup (about 10 minutes)

Every quiz a student finishes is sent to a small Google Apps Script in your Google account. It writes the mark
into a Google Sheet **and** into `grades.csv` in a **private** GitHub repository. The website never holds any key.

## 1. Private GitHub repository for the marks
1. Go to <https://github.com/new>, name it `lic-grades`, choose **Private**, tick **Add a README**, create it.

## 2. A GitHub key that can only write to that repository
1. Go to <https://github.com/settings/personal-access-tokens/new> (fine-grained token).
2. Name: `LIC marks`. Expiration: 1 year. **Repository access → Only select repositories → `lic-grades`**.
3. **Permissions → Repository permissions → Contents: Read and write.** Nothing else.
4. Generate, and copy the token (you'll paste it into Google in step 3 — never into a chat or the website).

## 3. The Google Sheet and script
1. Open <https://sheets.new> and name the sheet `LIC Quiz Marks`.
2. **Extensions → Apps Script.** Delete what's there and paste everything from `Code.gs` (in this folder). Save.
3. **Project Settings (⚙) → Script Properties → Add property**, four times:
   - `GITHUB_TOKEN` = the token from step 2
   - `GITHUB_REPO` = `husseinnejmeh001-code/lic-grades`
   - `GITHUB_PATH` = `grades.csv`
   - `TEACHER_KEY` = the teachers' key Claude gave you in the chat (it is not stored in this repository). Teacher and
     admin accounts on the website unlock the same key, so only they can read the marks in the **Teacher Hub**.
4. **Deploy → New deployment → type: Web app.** Execute as: **Me**. Who has access: **Anyone**. Deploy, allow the
   permissions Google asks for, and copy the **Web app URL** (ends in `/exec`).

Already set it up before the Teacher Hub existed? Paste the new `Code.gs` over the old one, add `TEACHER_KEY`, then
**Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy** (the Web app URL stays the same).

## 4. Connect the website
Send the Web app URL to Claude (or put it in `public/site-config.json` as `"marksUrl"`), and republish.
From then on every quiz mark appears in the sheet's **Marks** tab and in `lic-grades/grades.csv`:

`date, username, student name, student grade, video id, story, story grade, score, total, percent, answers`

Note: anyone who knows the Web app URL could send fake rows, so keep it to the website; the sheet shows each row's
date and username so teachers can spot anything odd.

## 5. Story Retelling videos (each grade's "Story Retelling" page)
The same script also keeps the children's retelling videos. After pasting the newest `Code.gs`:
**Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy** (the Web app URL stays the same).
Google will ask once more for permission, this time to use **Google Drive** — allow it.

The first video creates, by itself:
- a private Drive folder **LIC Story Retelling Videos**, with one folder per grade (only you can open it);
- two tabs in the sheet: **Retells** (one row per video, with its status) and **RetellComments**.

How it works:
- A student can only post, watch, like and comment in **their own grade's** page (each student account carries its own
  key for that grade). Videos are up to 3 minutes / about 18 MB.
- A student's video stays **pending** until a teacher presses **Approve**. Teachers can also **Hide** or **Delete** a
  video, and hide a comment. Teachers' own videos are shared straight away.
