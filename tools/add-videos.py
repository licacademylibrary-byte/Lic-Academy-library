"""Adds page videos to the library.

Usage: python3 tools/add-videos.py <academy.db> <file-or-folder> [...more] [--out public/videos]

For every video named story-XXX-pN.<mp4|mov|m4v|webm|mkv|avi> (any prefix before "story-" is ignored):
  1. re-encodes it for phones: H.264, at most 720p, AAC sound, fast start  -> story-XXX-pN.mp4
  2. transcribes its speech in the story's language (Whisper)            -> story-XXX-pN.json
     {"language": "ar"|"en", "segments": [{"start": s, "end": s, "text": "..."}]}
  3. rewrites index.json with every video in the output folder.
"""
import json, os, re, sqlite3, subprocess, sys

NAME = re.compile(r'(story-(\d{3})-p([1-6]))\.(mp4|mov|m4v|webm|mkv|avi)$', re.I)
WHISPER = os.environ.get('WHISPER_MODEL', '/root/.cache/huggingface/hub/models--Systran--faster-whisper-medium/snapshots/08e178d48790749d25932bbc082711ddcfdfbc4f')

args = sys.argv[1:]
out = 'public/videos'
if '--out' in args:
    i = args.index('--out'); out = args[i + 1]; del args[i:i + 2]
db_path, inputs = args[0], args[1:]
os.makedirs(out, exist_ok=True)
db = sqlite3.connect(db_path)

def files(p):
    if os.path.isdir(p):
        for root, _, names in os.walk(p):
            for n in sorted(names): yield os.path.join(root, n)
    else:
        yield p

model = None
report = []
for path in [f for p in inputs for f in files(p)]:
    m = NAME.search(os.path.basename(path))
    if not m: continue
    key, sid, page = m.group(1).lower(), int(m.group(2)), int(m.group(3))
    row = db.execute('select language from stories where id = ?', (sid,)).fetchone()
    if not row:
        report.append(f'{key}: no story {sid} in the library, skipped'); continue
    lang = row[0]
    mp4 = os.path.join(out, key + '.mp4')
    enc = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path,
                          '-vf', "scale='if(gt(iw,ih),-2,min(720,iw))':'if(gt(iw,ih),min(720,ih),-2)'",
                          '-c:v', 'libx264', '-preset', 'medium', '-crf', '28', '-pix_fmt', 'yuv420p',
                          '-c:a', 'aac', '-b:a', '96k', '-ac', '2', '-movflags', '+faststart', mp4],
                         capture_output=True, text=True)
    if enc.returncode != 0:
        report.append(f'{key}: could not read this video ({enc.stderr.strip()[:120]})'); continue
    if model is None:
        from faster_whisper import WhisperModel
        model = WhisperModel(WHISPER, device='cpu', compute_type='int8')
    import numpy as np
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', mp4, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
    segs, _ = model.transcribe(np.frombuffer(pcm, np.float32), language=lang, beam_size=5, vad_filter=True)
    segments = [{'start': round(s.start, 2), 'end': round(s.end, 2), 'text': s.text.strip()} for s in segs if s.text.strip()]
    json.dump({'language': lang, 'segments': segments}, open(os.path.join(out, key + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    size = os.path.getsize(mp4) / 1e6
    report.append(f'{key}: ok ({lang}, {size:.1f} MB, {len(segments)} transcript lines)')

videos = sorted(n[:-4] for n in os.listdir(out) if n.endswith('.mp4') and os.path.exists(os.path.join(out, n[:-4] + '.json')))
json.dump({'videos': videos}, open(os.path.join(out, 'index.json'), 'w'))
print('\n'.join(report)); print(f'library now has {len(videos)} page videos')
