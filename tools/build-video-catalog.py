"""Builds the video library: public/videos/catalog.json and public/videos/transcripts/<id>.json.

Usage: python3 tools/build-video-catalog.py <inventory.json> <transcripts-folder> [links.csv]

inventory.json: [{"grade": 1, "file": ".../Grade_1/<name>.mp4", "yt": "<11-char id or null>", "dur": seconds}, ...]
transcripts-folder: <index>.json per inventory row ({"language", "segments": [{start, end, text}]})
links.csv (optional): video_id,youtube_url  - fills in YouTube links for videos whose file name had none.
PICK_TRANSCRIPTS (env, optional): folder with transcripts named in youtube-picks.json ("transcriptFile"); default content/transcripts.
"""
import csv, json, os, re, sys

inv = json.load(open(sys.argv[1]))
tdir = sys.argv[2]
links = {}
if len(sys.argv) > 3 and os.path.exists(sys.argv[3]):
    for row in csv.DictReader(open(sys.argv[3], encoding='utf-8-sig')):
        m = re.search(r'(?:v=|youtu\.be/|shorts/|embed/)([A-Za-z0-9_-]{11})', row.get('youtube_url', '') or '')
        if m: links[row['video_id'].strip()] = m.group(1)

SMALL = {'a', 'an', 'the', 'and', 'of', 'in', 'on', 'to', 'for', 'with', 'at', 'by'}

def clean_title(name):
    # "Animated story about good manners -- Educational resources … [magic-tree-animated-story-…].mp4"
    # -> "Magic Tree — about good manners"  (the real story name is in the bracketed code)
    m = re.search(r'\[([a-z0-9-]+?)-animated-story', name)
    if m:
        words = m.group(1).split('-')
        story = ' '.join(w if (i and w in SMALL) else w.capitalize() for i, w in enumerate(words))
        topic = re.sub(r'^Animated story\s+', '', name.split(' -- ')[0], flags=re.I).strip()
        return f'{story} — {topic}'
    t = re.sub(r'\.mp4$', '', name, flags=re.I)
    t = re.sub(r'\s*\[[^\]]*\]\s*$', '', t)                        # [youtube id] / [slug]
    t = t.replace('#Uff5c', '|').replace('#U2019', '’')               # encoded ｜ and ’
    t = re.sub(r'\s*#[LU][0-9a-fA-F]{4,6}\s*', ' | ', t)                # encoded emoji -> separator
    t = re.sub(r'(\s*\|\s*)+', ' | ', t)
    t = re.sub(r'\s*--\s*Educational resources for Parents and Teachers.*$', '', t, flags=re.I)
    t = re.sub(r'\s*\(\d+\)\s*$', '', t)
    t = re.sub(r'^\d+\s*-\s*', '', t)                                 # "01 - " numbering
    t = re.sub(r'\s*\|\s*', ' — ', t)
    t = re.sub(r'\s{2,}', ' ', t).strip(' —')
    return t[:1].upper() + t[1:]

out = 'public/videos'
import shutil
shutil.rmtree(os.path.join(out, 'transcripts'), ignore_errors=True)
os.makedirs(os.path.join(out, 'transcripts'), exist_ok=True)
videos = []
# Videos taken off the shelves but kept so they can be restored ("archived" in youtube-picks.json).
_picks_meta = json.load(open(os.path.join(out, 'youtube-picks.json'), encoding='utf-8')) if os.path.exists(os.path.join(out, 'youtube-picks.json')) else {}
archived = set(_picks_meta.get('archivedUploads', []))
for i, r in enumerate(inv):
    if r.get('h', 0) > r.get('w', 0):
        continue  # vertical YouTube Shorts are left out of the library
    if not (links.get(f'v{i + 1:03d}') or r.get('yt')):
        continue  # videos without a YouTube link are left out
    vid = f'v{i + 1:03d}'
    if vid in archived:
        continue
    tfile = os.path.join(tdir, f'{i:03d}.json')
    tr = json.load(open(tfile)) if os.path.exists(tfile) else {'language': 'en', 'segments': []}
    videos.append({
        'id': vid,
        'grade': r['grade'],
        'title': clean_title(os.path.basename(r['file'])),
        'language': tr.get('language', 'en'),
        'youtubeId': links.get(vid) or r.get('yt'),
        'durationSec': r['dur'],
        'vertical': bool(r.get('h', 0) > r.get('w', 0)),
        'sourceFile': os.path.basename(r['file']),
    })
    json.dump(tr, open(os.path.join(out, 'transcripts', vid + '.json'), 'w'), ensure_ascii=False)
# Videos chosen straight from YouTube (no file, so no transcript of our own; the player shows YouTube's subtitles).
picks = os.path.join(out, 'youtube-picks.json')
if os.path.exists(picks):
    for p in json.load(open(picks, encoding='utf-8'))['videos']:
        if p.get('archived'):
            continue  # kept in the file so it can be restored, but not shown
        tf = p.get('transcriptFile') and os.path.join(os.environ.get('PICK_TRANSCRIPTS', 'content/transcripts'), p['transcriptFile'])
        if tf and os.path.exists(tf):
            json.dump(json.load(open(tf, encoding='utf-8')), open(os.path.join(out, 'transcripts', p['id'] + '.json'), 'w'), ensure_ascii=False)
        videos.append({'id': p['id'], 'grade': p['grade'], 'title': p['title'], 'language': p.get('language', 'en'),
                       'youtubeId': p.get('youtubeId'), **({'tiktokId': p['tiktokId']} if p.get('tiktokId') else {}),
                       'durationSec': p.get('durationSec', 0), 'vertical': bool(p.get('vertical', False)), 'channel': p.get('channel', ''),
                       **({'subject': p['subject']} if p.get('subject') else {})})
videos.sort(key=lambda v: (v['grade'], v['id']))
# Story quizzes: content/quizzes/<id>.json -> public/videos/quizzes/<id>.json
qdir = os.path.join(out, 'quizzes')
shutil.rmtree(qdir, ignore_errors=True)
os.makedirs(qdir, exist_ok=True)
for v in videos:
    qf = os.path.join('content', 'quizzes', v['id'] + '.json')
    v['hasQuiz'] = os.path.exists(qf)
    if v['hasQuiz']:
        shutil.copyfile(qf, os.path.join(qdir, v['id'] + '.json'))
json.dump({'videos': videos}, open(os.path.join(out, 'catalog.json'), 'w'), ensure_ascii=False, indent=1)
print(f'{len(videos)} videos, {sum(1 for v in videos if v["youtubeId"])} with a YouTube link, {sum(1 for v in videos if v.get("tiktokId"))} from TikTok, {sum(1 for v in videos if v["hasQuiz"])} with a quiz')
