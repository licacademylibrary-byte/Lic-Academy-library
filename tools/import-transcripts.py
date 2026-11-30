"""Imports returned transcripts (.srt / .vtt / .txt named <video id>, e.g. y017.srt) into content/transcripts/<id>.json
and links them to the videos in public/videos/youtube-picks.json (also filling in each video's length).

Usage: python3 tools/import-transcripts.py <folder-with-transcripts>
"""
import json, os, re, sys

src = sys.argv[1]
picks_path = 'public/videos/youtube-picks.json'
picks = json.load(open(picks_path, encoding='utf-8'))
by_id = {p['id']: p for p in picks['videos']}
os.makedirs('content/transcripts', exist_ok=True)

def secs(t):
    t = t.replace(',', '.')
    parts = t.split(':')
    if len(parts) == 2: parts = ['0'] + parts
    h, m, s = parts
    return int(h) * 3600 + int(m) * 60 + float(s)

TIMING = re.compile(r'^\s*((?:\d+:)?\d{1,2}:\d{2}[,.]\d+)\s*-->\s*((?:\d+:)?\d{1,2}:\d{2}[,.]\d+)')

def parse(text):
    """Reads .srt/.vtt line by line, so it copes with missing blank lines and short (mm:ss,ms) times."""
    lines = text.replace('\r', '').split('\n')
    segs, cur = [], None
    for i, raw in enumerate(lines):
        line = raw.strip()
        m = TIMING.match(line)
        if m:
            if cur and cur['text']: segs.append(cur)
            cur = {'start': round(secs(m.group(1)), 2), 'end': round(secs(m.group(2)), 2), 'text': ''}
            continue
        if cur is None or not line or line.upper() == 'WEBVTT':
            continue
        nxt = lines[i + 1].strip() if i + 1 < len(lines) else ''
        if line.isdigit() and TIMING.match(nxt):
            continue  # cue number
        clean = re.sub(r'<[^>]+>', '', line)
        clean = re.sub(r'\[(music|موسيقى|applause|تصفيق)[^\]]*\]', '', clean, flags=re.I).strip()
        if clean: cur['text'] = (cur['text'] + ' ' + clean).strip()
    if cur and cur['text']: segs.append(cur)
    out = []
    for sg in segs:
        if not (out and out[-1]['text'] == sg['text']): out.append(sg)
    if not out:  # plain text: one line per sentence, no timings
        for sn in re.split(r'(?<=[.!?؟])\s+', ' '.join(text.split())):
            if sn.strip(): out.append({'start': -1, 'end': -1, 'text': sn.strip()})
    return out

done, skipped = [], []
for name in sorted(os.listdir(src)):
    m = re.match(r'^([vy]\d{3})\.(srt|vtt|txt)$', name, re.I)
    if not m or m.group(1).lower() not in by_id:
        skipped.append(name); continue
    vid = m.group(1).lower()
    segs = parse(open(os.path.join(src, name), encoding='utf-8-sig', errors='replace').read())
    if not segs:
        skipped.append(name + ' (empty)'); continue
    p = by_id[vid]
    json.dump({'language': p.get('language', 'en'), 'segments': segs},
              open(f'content/transcripts/{vid}.json', 'w', encoding='utf-8'), ensure_ascii=False)
    p['transcriptFile'] = f'{vid}.json'
    if not p.get('durationSec') and segs[-1]['end'] > 0:
        p['durationSec'] = int(segs[-1]['end'])
    done.append(vid)
json.dump(picks, open(picks_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'imported {len(done)}: {" ".join(done)}')
if skipped: print('skipped:', ', '.join(skipped))
